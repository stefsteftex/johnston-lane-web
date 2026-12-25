"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { accountRequest } from "@/lib/account/client";

/** Saves a home to the guest's account. A guest who is not signed in goes to the account page first. */
export function SaveHome({ slug, name }: { slug: string; name: string }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!document.cookie.includes("jl_signed_in=1")) return;
    let active = true;
    fetch("/api/account").then((r) => r.json()).then((d: { account?: { saved: string[] } | null }) => { if (active) setSaved(Boolean(d.account?.saved.includes(slug))); }).catch(() => {});
    return () => { active = false; };
  }, [slug]);
  async function press() {
    setBusy(true); setError("");
    const result = await accountRequest({ action: saved ? "unsave" : "save", slug });
    if (result.status === 401) { router.push(`/account?save=${slug}`); return; }
    if (result.error) setError(result.error); else setSaved(!saved);
    setBusy(false);
  }
  return (
    <div className="mt-6">
      <button type="button" className="btn btn-line" disabled={busy} aria-pressed={saved} onClick={press}>{saved ? "Saved" : "Save this home"}<span className="sr-only">: {name}</span></button>
      {error && <p role="alert" className="mt-3 text-[0.95rem] text-[#8a2f1d]">{error}</p>}
    </div>
  );
}
