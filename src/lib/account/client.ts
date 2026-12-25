/** Sends one account request. Returns an error message, or null when it worked. */
export async function accountRequest(body: Record<string, string> | null): Promise<{ error: string | null; status: number }> {
  try {
    const res = await fetch("/api/account", body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : { method: "DELETE" });
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    return { error: res.ok ? null : data?.error ?? "Something went wrong. Please try again.", status: res.status };
  } catch { return { error: "We could not reach the site. Please check your connection and try again.", status: 0 }; }
}
