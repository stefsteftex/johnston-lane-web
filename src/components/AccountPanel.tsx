"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { accountRequest } from "@/lib/account/client";

const ERROR = "mt-5 text-[#8a2f1d]";

/** Sign-in with a code sent by email. There is no password to keep or lose. */
export function SignIn({ save }: { save?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run(event: FormEvent, step: "code" | "verify") {
    event.preventDefault();
    setBusy(true); setError("");
    const result = await accountRequest(step === "code" ? { action: "code", email } : { action: "verify", email, code });
    if (result.error) setError(result.error);
    else if (step === "code") setSent(true);
    else {
      // A guest who pressed Save before signing in gets that home saved now.
      if (save) await accountRequest({ action: "save", slug: save });
      router.replace("/account"); router.refresh();
    }
    setBusy(false);
  }
  return (
    <div className="max-w-md">
      {!sent ? (
        <form onSubmit={(e) => run(e, "code")}>
          <p className="text-lg text-olive">Enter your email and we will send you a six-digit code. If you are new here, that opens your account.</p>
          <label className="mt-8 block"><span className="smallcaps text-olive">Email</span><input type="email" required maxLength={200} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></label>
          <button type="submit" disabled={busy} className="btn btn-ink mt-8">{busy ? "Sending" : "Email me a code"}</button>
        </form>
      ) : (
        <form onSubmit={(e) => run(e, "verify")}>
          <p role="status" className="text-lg text-olive">We sent a code to <span className="break-all font-medium text-ink">{email}</span>. It works for 10 minutes.</p>
          <label className="mt-8 block"><span className="smallcaps text-olive">Six-digit code</span><input required autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} className="field text-2xl tracking-[0.3em]" /></label>
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="submit" disabled={busy} className="btn btn-ink">{busy ? "Checking" : "Sign in"}</button>
            <button type="button" className="btn btn-line" onClick={() => { setSent(false); setCode(""); setError(""); }}>Start again</button>
          </div>
        </form>
      )}
      {error && <p role="alert" className={ERROR}>{error}</p>}
    </div>
  );
}

export function AccountPanel({ email, name: savedName, homes }: { email: string; name: string; homes: { slug: string; name: string; place: string }[] }) {
  const router = useRouter();
  const [name, setName] = useState(savedName);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  async function run(body: Record<string, string> | null, done: string) {
    setBusy(true); setError(""); setNote("");
    const result = await accountRequest(body);
    if (result.error) setError(result.error); else { setNote(done); router.refresh(); }
    setBusy(false);
  }
  return (
    <div className="max-w-2xl">
      <p className="break-all text-lg text-olive">Signed in as {email}</p>
      <form className="mt-8 max-w-md" onSubmit={(e) => { e.preventDefault(); void run({ action: "name", name }, "Name saved."); }}>
        <label className="block"><span className="smallcaps text-olive">Your name</span><input required maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field" /></label>
        <div className="mt-6 flex flex-wrap gap-4">
          <button type="submit" disabled={busy} className="btn btn-ink">Save name</button>
          <button type="button" disabled={busy} className="btn btn-line" onClick={() => run({ action: "signout" }, "")}>Sign out</button>
        </div>
      </form>
      <p role="status" className="mt-5 min-h-6 text-brass-deep">{note}</p>
      {error && <p role="alert" className={ERROR}>{error}</p>}

      <section aria-labelledby="saved-h" className="mt-12 border-t border-brass/60 pt-8">
        <h2 id="saved-h" className="display text-4xl">Saved homes</h2>
        {homes.length ? (
          <ul className="mt-6">
            {homes.map((h) => (
              <li key={h.slug} className="flex items-center justify-between gap-4 border-b border-ink/10 py-4">
                <span className="min-w-0"><Link href={`/stays/${h.slug}`} className="link text-lg">{h.name}</Link><span className="block text-[0.95rem] text-olive">{h.place}</span></span>
                <button type="button" disabled={busy} className="link min-h-11 shrink-0 text-[0.95rem]" onClick={() => run({ action: "unsave", slug: h.slug }, `${h.name} removed.`)}>Remove<span className="sr-only"> {h.name}</span></button>
              </li>
            ))}
          </ul>
        ) : <p className="mt-4 text-olive">Nothing saved yet. Press Save this home on any <Link href="/stays" className="link">residence</Link> to keep it here.</p>}
      </section>

      <section aria-labelledby="delete-h" className="mt-14 border-t border-brass/60 pt-8">
        <h2 id="delete-h" className="display text-4xl">Delete my account</h2>
        <p className="mt-4 text-olive">This permanently removes your name, email and saved homes from your guest account. It cannot be undone. It does not cancel a reservation or remove booking records.</p>
        {!confirm
          ? <button type="button" className="btn btn-line mt-6" onClick={() => setConfirm(true)}>Delete my account</button>
          : <div className="mt-6 flex flex-wrap gap-4"><button type="button" disabled={busy} className="btn btn-ink" onClick={() => run(null, "")}>Permanently delete my account</button><button type="button" disabled={busy} className="btn btn-line" onClick={() => setConfirm(false)}>Keep my account</button></div>}
      </section>
    </div>
  );
}
