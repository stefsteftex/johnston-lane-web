import { NextResponse } from "next/server";
import { z } from "zod";
import { sameOrigin } from "@/lib/account/rules";
import { AccountError, deleteAccount, getAccount, sendCode, setName, setSaved, signOut, verifyCode } from "@/lib/account/server";
import { getHome } from "@/lib/guesty/listings";

export const dynamic = "force-dynamic";

const email = z.string().trim().email("Please enter a valid email address.").max(200);
const slug = z.string().regex(/^[a-z0-9-]{1,120}$/);
const actions = z.discriminatedUnion("action", [
  z.object({ action: z.literal("code"), email }),
  z.object({ action: z.literal("verify"), email, code: z.string().trim().regex(/^\d{6}$/, "Enter the six numbers from the email.") }),
  z.object({ action: z.literal("name"), name: z.string().trim().min(1, "Please enter your name.").max(100) }),
  z.object({ action: z.literal("save"), slug }),
  z.object({ action: z.literal("unsave"), slug }),
  z.object({ action: z.literal("signout") }),
]);

const reply = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
async function answer(work: () => Promise<unknown>) {
  try { return reply((await work()) ?? { ok: true }); }
  catch (error) {
    if (error instanceof AccountError) return reply({ error: error.message }, error.status);
    console.warn("Account request failed", error instanceof Error ? error.message : error);
    return reply({ error: "Something went wrong. Please try again." }, 502);
  }
}
const ours = (request: Request) => sameOrigin(request.headers.get("origin"), request.headers.get("x-forwarded-host") ?? request.headers.get("host"));

export const GET = () => answer(async () => ({ account: await getAccount() }));

export async function POST(request: Request) {
  if (!ours(request)) return reply({ error: "Please use the account page." }, 403);
  const parsed = actions.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return reply({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, 400);
  const d = parsed.data;
  return answer(async () => {
    switch (d.action) {
      case "code": return sendCode(d.email, request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown");
      case "verify": return verifyCode(d.email, d.code);
      case "name": return setName(d.name);
      case "save": {
        if (!(await getHome(d.slug)).home) throw new AccountError("We could not find that home.", 404);
        return setSaved(d.slug, true);
      }
      case "unsave": return setSaved(d.slug, false);
      case "signout": return signOut();
    }
  });
}

export async function DELETE(request: Request) {
  if (!ours(request)) return reply({ error: "Please use the account page." }, 403);
  return answer(deleteAccount);
}
