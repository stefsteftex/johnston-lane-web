import { CASES } from "../data/owners.ts";
import type { Projection } from "./projection.ts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type EmailHome = { name: string; address: string; marketName: string; bedrooms: number; bathrooms: number; tips: { name: string; tip: string }[]; source: string; salesPhone: string; siteUrl: string };

/** The owner's projection as an email. Tables and inline styles only, because that is what mail apps display reliably. */
export function projectionEmail(home: EmailHome, p: Projection): { subject: string; html: string } {
  const max = Math.max(...p.monthly);
  const cell = "padding:14px 16px;background:#f4efe6;font-family:Arial,sans-serif;font-size:13px;color:#5d5f4a;vertical-align:top";
  const big = "display:block;font-family:Georgia,serif;font-size:21px;color:#1c1b18;margin:2px 0";
  const bars = p.monthly.map((v, i) => {
    const h = Math.max(4, Math.round((v / max) * 110)), hi = p.highMonths.includes(i);
    return `<td align="center" valign="bottom" style="padding:0 2px;font-family:Arial,sans-serif;font-size:10px;color:#1c1b18">$${(v / 1000).toFixed(1)}K<div style="height:${h}px;background:${hi ? "#9c7a45" : "#d8cdb8"};margin-top:3px;font-size:0;line-height:0">&nbsp;</div><div style="color:#5d5f4a;padding-top:4px">${MONTHS[i]}</div></td>`;
  }).join("");
  const tips = home.tips.slice(0, 3).map((t) => `<tr><td style="padding:10px 0;border-top:1px solid #e4dccd;font-family:Arial,sans-serif;font-size:14px;color:#5d5f4a"><strong style="color:#1c1b18">${esc(t.name)}.</strong> ${esc(t.tip)}</td></tr>`).join("");
  const cases = CASES.filter((c) => c.before !== undefined).slice(0, 3).map((c) => `<tr><td style="padding:8px 0;border-top:1px solid #e4dccd;font-family:Arial,sans-serif;font-size:14px;color:#1c1b18">${esc(c.name)}<br><span style="font-size:12px;color:#5d5f4a">${esc(c.place)}</span></td><td align="right" style="padding:8px 0;border-top:1px solid #e4dccd;font-family:Arial,sans-serif;font-size:14px;color:#5d5f4a">$${c.before}K</td><td align="right" style="padding:8px 0;border-top:1px solid #e4dccd;font-family:Georgia,serif;font-size:18px;color:#1c1b18">$${c.after}K${c.plus ? "+" : ""}</td></tr>`).join("");
  const html = `<!doctype html><html><body style="margin:0;background:#e4dccd;padding:24px 0">
<table role="presentation" width="640" align="center" cellpadding="0" cellspacing="0" style="width:640px;max-width:100%;background:#ffffff">
<tr><td style="background:#121210;padding:22px 32px;font-family:Georgia,serif;font-size:20px;letter-spacing:4px;color:#f4efe6">J <span style="color:#cdb07a">|</span> L &nbsp; JOHNSTON LANE</td></tr>
<tr><td style="background:#1c1b18;padding:28px 32px">
  <div style="font-family:Arial,sans-serif;font-size:13px;color:#cdb07a">Instant Property Rental Projection, prepared for ${esc(home.name)}</div>
  <div style="font-family:Georgia,serif;font-size:28px;line-height:1.2;color:#f4efe6;margin-top:6px">${esc(home.address)}</div>
  <div style="font-family:Arial,sans-serif;font-size:14px;color:#cfc6b6;margin-top:6px">${home.bedrooms} bedroom, ${home.bathrooms} bath, ${esc(home.marketName)}</div>
</td></tr>
<tr><td style="padding:28px 32px 8px">
  <div style="font-family:Arial,sans-serif;font-size:13px;color:#7a5c2e">Projected yearly rent, established year</div>
  <div style="font-family:Georgia,serif;font-size:52px;line-height:1.1;color:#1c1b18">${usd(p.base.rent)}</div>
  <div style="font-family:Arial,sans-serif;font-size:15px;color:#5d5f4a;margin-top:4px">Realistic range ${usd(p.conservative.rent)} to ${usd(p.strong.rent)}</div>
</td></tr>
<tr><td style="padding:16px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="2"><tr>
  <td width="50%" style="${cell}">Nights booked<span style="${big}">about ${p.base.nights}</span>${p.base.occupancy}% occupancy</td>
  <td width="50%" style="${cell}">Average night<span style="${big}">about ${usd(p.base.rate)}</span>${usd(p.rateLow.rate)} in ${MONTHS[p.rateLow.month]} to ${usd(p.rateHigh.rate)} in ${MONTHS[p.rateHigh.month]}</td></tr><tr>
  <td style="${cell}">First year<span style="${big}">${usd(p.firstYear[0])} to ${usd(p.firstYear[1])}</span>while a new listing builds reviews</td>
  <td style="${cell}">High season<span style="${big}">${Math.round(p.highShare * 100)}% of the year</span>${p.highMonths.map((i) => MONTHS[i]).join(", ")}</td></tr></table></td></tr>
<tr><td style="padding:26px 32px 0"><div style="font-family:Arial,sans-serif;font-size:13px;color:#7a5c2e;padding-bottom:10px">When it earns: projected rent by month, high season in gold</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${bars}</tr></table></td></tr>
${tips ? `<tr><td style="padding:26px 32px 0"><div style="font-family:Georgia,serif;font-size:22px;color:#1c1b18;padding-bottom:8px">What would move you higher</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${tips}</table></td></tr>` : ""}
<tr><td style="padding:26px 32px 0"><div style="font-family:Georgia,serif;font-size:22px;color:#1c1b18;padding-bottom:8px">Results for other owners</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="font-family:Arial,sans-serif;font-size:12px;color:#5d5f4a;padding-bottom:6px">Home</td><td align="right" style="font-family:Arial,sans-serif;font-size:12px;color:#5d5f4a">Before</td><td align="right" style="font-family:Arial,sans-serif;font-size:12px;color:#5d5f4a">With us</td></tr>${cases}</table>
  <div style="font-family:Arial,sans-serif;font-size:12px;color:#5d5f4a;padding-top:6px">Annual gross revenue, before and after Johnston Lane management.</div></td></tr>
<tr><td style="padding:26px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:#1c1b18;padding:22px 24px">
  <div style="font-family:Georgia,serif;font-size:21px;line-height:1.3;color:#f4efe6">Next step: a walkthrough of your home and our full pricing plan.</div>
  <div style="font-family:Arial,sans-serif;font-size:15px;color:#cdb07a;margin-top:8px">Call Sales at ${esc(home.salesPhone)}, or reply to this email.</div></td></tr></table></td></tr>
<tr><td style="padding:18px 32px 30px;font-family:Arial,sans-serif;font-size:11px;line-height:1.6;color:#5d5f4a">This is a projection, not a guarantee. It is yearly nightly rent before management and channel fees, cleaning fees, taxes and owner costs. It is built from ${esc(home.source)}, for a home of this size in ${esc(home.marketName)}, adjusted for the amenities you listed. You asked for this projection at ${esc(home.siteUrl.replace(/^https?:\/\//, ""))}.</td></tr>
</table></body></html>`;
  return { subject: `Your rental projection for ${home.address}`, html };
}
