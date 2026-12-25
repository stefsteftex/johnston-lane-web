// Pure rules for guest accounts, kept free of framework imports so they can be tested on their own.
import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

export const CODE_MINUTES = 10;
export const CODE_TRIES = 5;
export const CODES_PER_EMAIL_PER_HOUR = 5;
export const CODES_PER_ADDRESS_PER_HOUR = 20;
export const SESSION_DAYS = 30;
export const MAX_SAVED = 100;

const sha = (text: string) => createHash("sha256").update(text).digest("hex");

export const normalEmail = (email: string) => email.trim().toLowerCase();
/** Store keys use this, so an email address never appears in a key. */
export const accountId = (email: string) => sha(`account:${normalEmail(email)}`);
export const newCode = () => String(randomInt(0, 1_000_000)).padStart(6, "0");
export const newSecret = () => randomBytes(32).toString("hex");
/** Session tokens are stored hashed, so a copy of the store cannot be used to sign in. */
export const sessionKey = (token: string) => sha(`session:${token}`);
export const codeHash = (code: string, salt: string) => sha(`code:${salt}:${code}`);

export function codeMatches(code: string, salt: string, hash: string) {
  const a = Buffer.from(codeHash(code, salt)), b = Buffer.from(hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Changes are accepted only from our own pages. A browser always sends Origin with these requests. */
export function sameOrigin(origin: string | null, host: string | null) {
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch { return false; }
}

export function signInEmail(code: string) {
  return {
    subject: `${code} is your Johnston Lane sign-in code`,
    text: `Your Johnston Lane sign-in code is ${code}. It works for ${CODE_MINUTES} minutes.\n\nIf you did not ask for it, you can ignore this email.`,
    html: `<!doctype html><html><body style="margin:0;background:#e4dccd;padding:24px 0"><table role="presentation" width="520" align="center" cellpadding="0" cellspacing="0" style="width:520px;max-width:100%;background:#ffffff"><tr><td style="background:#121210;padding:22px 32px;font-family:Georgia,serif;font-size:20px;letter-spacing:4px;color:#f4efe6">JOHNSTON LANE</td></tr><tr><td style="padding:32px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#1c1b18">Your sign-in code is<div style="font-family:Georgia,serif;font-size:42px;letter-spacing:8px;padding:12px 0">${code}</div>It works for ${CODE_MINUTES} minutes. If you did not ask for it, you can ignore this email.</td></tr></table></body></html>`,
  };
}
