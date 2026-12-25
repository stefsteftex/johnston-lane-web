import "server-only";
import { cookies } from "next/headers";
import { redis } from "../redis";
import { accountId, CODE_MINUTES, CODE_TRIES, codeHash, codeMatches, CODES_PER_ADDRESS_PER_HOUR, CODES_PER_EMAIL_PER_HOUR, MAX_SAVED, newCode, newSecret, normalEmail, SESSION_DAYS, sessionKey, signInEmail } from "./rules";

/** A message that is safe to show the guest. */
export class AccountError extends Error {
  constructor(message: string, readonly status = 400) { super(message); }
}

export type Account = { email: string; name: string; saved: string[] };
type Profile = { uid: string; email: string; name: string; createdAt: string };
type Session = { id: string; uid: string };

const COOKIE = "jl_session";
/** Readable by the page and holds no secret. It only tells the save button that asking for the account is worthwhile. */
const HINT = "jl_signed_in";
const MAX_AGE = SESSION_DAYS * 86_400;
const secure = process.env.NODE_ENV === "production";
const K = {
  profile: (id: string) => `acct:profile:${id}`, saved: (id: string) => `acct:saved:${id}`,
  code: (id: string) => `acct:code:${id}`, tries: (id: string) => `acct:tries:${id}`,
  session: (token: string) => `acct:session:${sessionKey(token)}`,
};

/** Accounts need the shared store to remember guests and Resend to email the codes. */
export const accountsReady = () => Boolean(redis && process.env.RESEND_API_KEY);
/**
 * Switched off on 25 December 2026 because the live site could not reach its Upstash store, so no guest could sign in.
 * Hides the sign-in form, the save buttons and the footer link. /api/account still answers, so sign-in can be tested
 * on the live site first. Set to true once a live sign-in works.
 */
const SIGN_IN_OPEN: boolean = false;
export const signInOpen = () => SIGN_IN_OPEN && accountsReady();
function db() {
  if (!redis || !accountsReady()) throw new AccountError("Guest accounts are not open yet.", 503);
  return redis;
}

async function limit(key: string, max: number) {
  const count = await db().incr(key);
  if (count === 1) await db().expire(key, 3600);
  if (count > max) throw new AccountError("Too many codes were requested. Please try again in an hour.", 429);
}

export async function sendCode(rawEmail: string, address: string) {
  const email = normalEmail(rawEmail), id = accountId(email);
  await limit(`acct:sent:${id}`, CODES_PER_EMAIL_PER_HOUR);
  await limit(`acct:sent-from:${sessionKey(address)}`, CODES_PER_ADDRESS_PER_HOUR);
  const code = newCode(), salt = newSecret();
  await db().set(K.code(id), { salt, hash: codeHash(code, salt) }, { ex: CODE_MINUTES * 60 });
  await db().del(K.tries(id));
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" }, signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({ from: process.env.RESEND_FROM || "Johnston Lane <projections@johnstonlane.com>", to: [email], ...signInEmail(code) }),
  }).catch(() => null);
  if (!res?.ok) {
    console.warn("Sign-in email failed", { status: res?.status });
    throw new AccountError("We could not send the code. Please try again, or call us.", 502);
  }
}

export async function verifyCode(rawEmail: string, code: string) {
  const email = normalEmail(rawEmail), id = accountId(email);
  const wrong = new AccountError("That code is not right, or it has expired. Ask for a new one.");
  // Counted before the code is read, so guesses sent at the same moment cannot slip past the limit.
  const tries = await db().incr(K.tries(id));
  if (tries === 1) await db().expire(K.tries(id), CODE_MINUTES * 60);
  if (tries > CODE_TRIES) { await db().del(K.code(id)); throw wrong; }
  const saved = await db().get<{ salt: string; hash: string }>(K.code(id));
  if (!saved || !codeMatches(code, saved.salt, saved.hash)) throw wrong;
  // Only the request that removes the code may use it.
  if ((await db().del(K.code(id))) !== 1) throw wrong;
  await db().set(K.profile(id), { uid: newSecret(), email, name: "", createdAt: new Date().toISOString() } satisfies Profile, { nx: true });
  const profile = await db().get<Profile>(K.profile(id));
  if (!profile) throw wrong;
  const token = newSecret();
  await db().set(K.session(token), { id, uid: profile.uid } satisfies Session, { ex: MAX_AGE });
  const jar = await cookies();
  jar.set(COOKIE, token, { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge: MAX_AGE });
  jar.set(HINT, "1", { secure, sameSite: "lax", path: "/", maxAge: MAX_AGE });
}

async function current() {
  if (!accountsReady()) return null;
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const session = await db().get<Session>(K.session(token));
  if (!session) return null;
  const profile = await db().get<Profile>(K.profile(session.id));
  // A deleted account has no profile, and one opened again has a new uid, so old sessions stop working either way.
  return profile && profile.uid === session.uid ? { id: session.id, token, profile } : null;
}
async function required() {
  const me = await current();
  if (!me) throw new AccountError("Please sign in first.", 401);
  return me;
}

export async function getAccount(): Promise<Account | null> {
  const me = await current();
  if (!me) return null;
  const saved = (await db().smembers(K.saved(me.id))).map(String).sort();
  return { email: me.profile.email, name: me.profile.name, saved };
}

export async function setName(name: string) {
  const me = await required();
  // xx: a name sent while the account is being deleted must not bring it back.
  await db().set(K.profile(me.id), { ...me.profile, name }, { xx: true });
}

export async function setSaved(slug: string, on: boolean) {
  const me = await required();
  if (!on) { await db().srem(K.saved(me.id), slug); return; }
  if ((await db().scard(K.saved(me.id))) >= MAX_SAVED) throw new AccountError(`You can save up to ${MAX_SAVED} homes.`);
  await db().sadd(K.saved(me.id), slug);
}

async function clearCookies() {
  const jar = await cookies();
  jar.delete(COOKIE); jar.delete(HINT);
}

export async function signOut() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (token) await db().del(K.session(token));
  await clearCookies();
}

/** Removes everything kept about the guest account. Reservation records live in Guesty and are not touched. */
export async function deleteAccount() {
  const me = await required();
  await db().del(K.profile(me.id), K.saved(me.id), K.code(me.id), K.tries(me.id), K.session(me.token));
  await clearCookies();
}
