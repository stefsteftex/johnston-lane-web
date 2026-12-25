// TODO(owner): confirm d/b/a registration and legal wording before launch
/**
 * Guest Rental Agreement, verbatim. Compact markup parsed by src/routes/terms.tsx:
 * "# N. TITLE" section · "## " subhead · "- " bullet · "|! a | b" table header · "| a | b" row
 * "> " welcome callout line · ">! " orange callout · "@init" initials tag · else paragraph.
 * Inline: **bold**, *italic*, [text](href), value = to be confirmed.
 */
export const AGREEMENT_TITLE = "Guest Rental Agreement: Short-Term Rental Agreement & Guest Terms";

export const SHORT_VERSION: [string, string][] = [
  ["4 PM / 10 AM", "Check-in / check-out"],
  ["Lead renter 25+", "Present for the whole stay"],
  ["$500 security hold", "Up to 2 days before arrival"],
  ["Cancel 31+ days out: full refund", "0–30 days: none, after a 24-hour grace on bookings made 15–30 days out"],
  ["Mandatory evacuation", "Refund or credit"],
  ["Report issues within 24 hrs", "Of check-in, ideally with photos"],
  ["Quiet hours 10 PM–8 AM", "Local and HOA rules apply"],
  ["Pets: 2 dogs, $25/night", "With written approval"],
];

export const ACKNOWLEDGMENT = "Guest Acknowledgment and Electronic Signature. By signing below, I confirm that: (1) I am the Lead Renter and meet the minimum age in Section 2; (2) I have read and understand this entire agreement, including the cancellation and refund terms (Section 5), the authorization to charge my card after my stay (Section 7), the Fee Schedule (Section 8), and the release and limit of liability (Section 14); (3) the information I have provided is true and complete; and (4) I agree, for myself and my group, to follow this agreement. I understand my check-in details are sent only after this agreement is signed and the steps on page 1 are complete.";

export const AGREEMENT = `
> Welcome to Southern Sands. Thank you for booking with us. This agreement explains what you can expect from us and what we ask of you. Most of it is common sense: treat the home with care, respect the neighbors, and tell us right away if anything isn't right so we can fix it while you're here. Please read it all and initial each section marked for initials.
> Your door codes and arrival instructions are sent as soon as these four steps are done:
> - this agreement is signed, with each marked section initialed;
> - a valid government photo ID is uploaded, and the name matches the reservation and the payment card;
> - your reservation is paid in full; and
> - your card has been approved for the security hold in Section 4.
# 1. ABOUT THIS AGREEMENT
This agreement is between **Southern Sands Property Management Group, LLC** ("Southern Sands," "we," "us"), acting as manager and agent for the home's owner (the "Owner"), and the Lead Renter named above ("you"). It takes effect when you sign it electronically. The House Rules we send in your welcome guide, guest app, or pre-arrival message are part of this agreement. "Your group" means everyone who stays at or visits the home during your reservation.
**This is vacation lodging, not a lease.** You receive a short-term license to stay in the home for your reserved dates only (never more than 29 nights in a row). It does not create a tenancy or give you any rights in the property. If anyone in your group stays past check-out, or after a stay has been ended under Section 12, we may remove people and belongings, change access codes, and ask law enforcement for help, to the extent the law allows.
# 2. BEFORE YOU ARRIVE
The Lead Renter must be at least 25 years old and must stay at the home for the whole reservation. You are responsible for the conduct of everyone in your group, for their following this agreement, and for any charges, damage, or fines they cause.
If the four steps on page 1 aren't complete by your arrival time, we may hold your access, and the reservation will be treated as a cancellation by you under Section 5. Giving false information (about who you are, your age, the size of your group, pets, or the purpose of your stay) or paying with a card that isn't yours is a serious breach, and the reservation may be cancelled or ended without refund.
# 3. YOUR STAY
- **Check-in is 4:00 PM and check-out is 10:00 AM** unless we approve a different time in writing. Early check-in and late check-out depend on availability and may carry a fee; please ask for late check-out at least 24–48 hours ahead. Staying past 10:00 AM without written approval is charged one night's rate, plus any costs it causes (for example, for arriving guests).
- **Occupancy.** The number of people in your group, including children and infants, may not exceed the Maximum Occupancy, which is set by us and by local ordinances, HOA rules, and life-safety requirements. Daytime visitors need our written approval in advance and may never bring the total above the Maximum Occupancy.
- **Before you leave,** please bag all trash and put it in the designated bin or compactor, run the dishwasher, put furniture back where you found it, close and lock all windows and doors, turn off the lights, set the thermostat as the House Rules say, and return any keys, fobs, remotes, or parking passes as instructed.
# 4. PAYMENT AND SECURITY HOLD
All rent, fees, and state and local hotel occupancy taxes must be paid in full as shown on your reservation, using a valid credit or debit card in your own name (the "Card on File").
Up to 2 days before arrival we may place a **hold of up to $500** on the Card on File. We release it after the post-stay inspection, less anything charged under this agreement. **The hold is not a limit on what you may owe;** you remain responsible for all amounts due under this agreement, even if they are more than the hold or the hold has already been released. We keep the Card on File on record for up to 30 days after departure for this purpose.
# 5. CANCELLATIONS, REFUNDS AND TRIP INSURANCE
To cancel, email **[guests@southernsandspmg.com](mailto:guests@southernsandspmg.com)** or call **[(409) 255-0360](tel:+14092550360)**. The cancellation date is the day we receive your email or call.
|! When you cancel | Refund
| 31 or more days before arrival | 100% refund
| Within 24 hours of booking, if you booked 15 to 30 days before arrival | 100% refund
| 0–30 days before arrival, after any 24-hour grace period | No refund
| Any time, if you booked fewer than 15 days before arrival | No refund
| No-show, leaving early, or stay ended for a violation | No refund
The 24-hour grace period runs from the time your booking is recorded in our reservation system. This policy applies to reservations booked directly with us, on our website or with our team.
If you booked through a platform such as Airbnb or Vrbo and its cancellation policy differs from this one, the platform's policy decides the refund of the money you paid through that platform.
## When we do refund or credit your stay
- **Mandatory evacuation.** If a state, county, or city authority issues a mandatory evacuation order covering the home's location that is in effect on your arrival date or during your stay, we will give you, at our choice, a pro-rated refund or a credit toward a future stay for the nights affected. Please leave promptly when an order is issued. Voluntary evacuations, storm watches or warnings, and forecasts do not qualify.
- **If the home becomes unavailable.** If the home becomes unavailable or unlivable before or during your stay for reasons outside your control (for example, a major system failure, damage, a previous guest who doesn't leave, or the sale of the home), we may move you to a comparable home. If none is available or you decline it, your only remedy is a refund for the unused nights; we and the Owner are not responsible for other costs such as travel, meals, or higher-priced lodging.
## What we can't refund, and how trip insurance helps
Your dates are reserved just for you and usually can't be rebooked on short notice, so we can't refund for life events or things outside our control. That is exactly what trip insurance is for. **We strongly recommend it.** You can add it during checkout on our website, or compare plans at InsureMyTrip (insuremytrip.com) or Faye (withfaye.com). Here are common examples:
|! If this happens… | Southern Sands refund? | Trip insurance may cover it*
| You or a family member get sick or injured before or during the trip | No | Often, yes
| A death or serious emergency in your family | No | Often, yes
| Your flight is cancelled or badly delayed, or your car breaks down on the way | No | Often, yes
| You need to leave early because of an illness or an emergency back home | No | Often, yes
| A hurricane or tropical storm is forecast, or a voluntary evacuation is issued (but no mandatory order) | No | Often, if bought before the storm was named
| You are called in to work, called for jury or military duty, or lose your job | No | Often, depending on the plan
| Your belongings are lost, stolen, or damaged | No (see Section 13) | Often, yes
| You simply change your plans | No | Only with "Cancel For Any Reason" coverage, usually a partial refund
*Coverage depends on the policy you buy. Read the plan details, and buy early: many benefits apply only if the policy is purchased soon after your first payment.*
**We also don't refund or give credit for:**
- outages or malfunctions of Wi-Fi, TV and streaming, gaming systems, phones, appliances, or similar conveniences, many of which come from outside providers (we'll contact the provider or a technician promptly once you tell us);
- closures of community pools, spas, clubhouses, gyms, gates, or pool heaters controlled by an HOA or other third party;
- weather, apart from a mandatory evacuation as described above;
- being locked out, being unable to find the home, or not having the address or door code with you (door-opening fees are in Section 8); or
- problems first reported after you check out, which we had no chance to fix (see Section 6).
Except as this section states, we and the Owner are not liable for, and don't refund, interruptions caused by events beyond our reasonable control, including hurricanes and severe weather, flooding, fire, war or terrorism, civil unrest, epidemics, government orders, utility or infrastructure failures, labor disputes, and transportation disruptions.
@init
# 6. ARRIVAL CHECK AND HELP DURING YOUR STAY
- **Take a quick look around when you arrive.** Report any existing damage, missing items, cleanliness concerns, or maintenance issues **within 24 hours of check-in**, ideally with photos. We aim to address reported issues within 24–48 hours.
- If nothing is reported in that window, the home is presumed to have been in good condition at check-in, and damage or missing items found after your stay are presumed to have happened during it, unless you show clear evidence otherwise, such as time-stamped photos.
- Every home is professionally inspected for bed bugs before arrival. If bed bugs are reported more than 24 hours after check-in, they are presumed to have arrived during your stay, and you are responsible for the documented cost of inspection and treatment and any lost bookings, unless you show they were there before you arrived.
- **If anything isn't right, call (409) 255-0360 or email guests@southernsandspmg.com right away.** Our emergency line is available 24/7. Complaints first raised after departure, which we had no chance to resolve during the stay, are not eligible for a refund or credit.
# 7. DAMAGE AND POST-STAY CHARGES
You are responsible for damage, loss, theft, excessive cleaning, and rule violations caused by you, your group, visitors, or pets during your stay, beyond normal wear and tear.
>! Your authorization to charge the Card on File. **By signing this agreement, you authorize us to charge the Card on File, during your stay and for up to 30 days after departure, for any amount you owe under this agreement,** including damage, missing items, excessive cleaning, unauthorized guests or pets, smoking cleanup, late check-out, HOA or city fines, and the fees in Section 8, **without asking for your signature again at the time of the charge.** You agree these are authorized charges, not unauthorized or fraudulent transactions.
## How post-stay charges work
- We photograph or video the home before you arrive and after you leave.
- If there is a charge, we email you an itemized list with photos and receipts, invoices, or written estimates **within 7 days of departure**.
- You have **5 days** to send us anything you'd like us to consider. We review it in good faith before finalizing and processing the charge.
- If a repair cost isn't known within 7 days, we may charge a reasonable written estimate and adjust it to the actual cost later, refunding any difference.
- If the card is declined or can't cover the full amount, you agree to pay the balance within 10 days of our written request.
## Payment disputes and collections
**You agree not to dispute or charge back any charge that this agreement authorizes and that is documented as described above.** We may send this agreement and our documentation to your card issuer as proof the charge was authorized. If a dispute is decided in our favor, or you don't pay an amount when due, you will owe that amount plus a **$100** administrative fee and reasonable collection costs, including collection agency fees, court costs, and attorneys' fees. Unpaid balances accrue interest at the lesser of **1.5% per month** or the highest rate the law allows. In any legal action about this agreement, the winning party may recover reasonable attorneys' fees and costs.
@init
# 8. FEE SCHEDULE
We hope you never see any of these. They are agreed, reasonable estimates of our costs for issues that are hard to price exactly. They are charged in addition to the actual cost of any repair, replacement, or cleanup, and they don't limit what we can recover when documented costs are higher. Taxes may apply.
|! Issue | Charge
| Approved pet | $25 per night, per pet (maximum 2)
| Undisclosed pet | $500 per pet, plus stain, odor, and damage costs
| Smoking or vaping of any substance indoors | $400 + tax, plus actual damage and cleanup costs
| Party or event (Section 9) | $1,000, plus damage, cleaning, and any fines
| Unregistered overnight guest | $100 per person, per night
| Late check-out without written approval | One night's rental rate
| Excessive cleaning beyond a normal turnover | $75 per hour ($150 minimum)
| Trash left inside or not disposed of properly | $75
| Unauthorized pool or spa heating | $50 per day, plus energy costs
| Lockout / door opening | $75 business hours; $150 after hours
| Lost key, fob, remote, or parking pass | Replacement or re-key cost + $50 administrative fee
| Missing or damaged items, linens, or furnishings | Replacement cost + 15% administrative fee
| HOA, city, or code-enforcement fines | Full fine + $50 administrative fee
| Towing or parking violations | Actual cost + $50 administrative fee
| Bed bug treatment (Section 6) | Actual documented cost, plus lost bookings
# 9. HOUSE RULES
- **Smoke-free home.** No smoking or vaping of any substance (tobacco, cannabis, CBD, or e-cigarettes) anywhere inside, including garages, or on balconies or other areas unless the House Rules allow it. Outdoors, smoke only in designated smoking areas, if any, and fully put out and dispose of all butts and ash. Illegal drugs are not allowed at the home and are grounds for ending the stay immediately without refund.
- **Pets** are welcome only with our written approval in advance, up to two dogs; please tell us each dog's breed and weight before arrival. Pets must be supervised, never left alone for more than 4 hours, kept off beds and furniture, and leashed outdoors, and all waste must be picked up right away. You're responsible for any damage, stains, odors, fleas, or extra cleaning. Service animals as defined by the Americans with Disabilities Act are welcome, are not pets, and have no pet fees or limits, though you remain responsible for any damage. Emotional support animals generally are not service animals for lodging and are subject to pet fees.
- **No parties or events.** Parties, events, and gatherings (including weddings, receptions, bachelor or bachelorette parties, reunions, and any gathering above the Maximum Occupancy) are not allowed unless we approve them in writing in advance. **Quiet hours are 10:00 PM to 8:00 AM,** and local noise ordinances and HOA rules apply at all times.
- **Air conditioning.** Please don't set the thermostat below **70°F**, and keep windows and outside doors closed while the A/C is running to prevent humidity and mold. You're responsible for damage caused by running the A/C with doors or windows open.
- **Trash.** Empty full bins into the designated bin or community compactor during your stay; the location is in the House Rules.
- **Parking.** Park only in designated spaces, with no more vehicles than your reservation allows. RVs, boats, trailers, and commercial vehicles need our written approval. Vehicles parked against HOA or local rules may be towed at the vehicle owner's expense.
- **Furnishings.** Please don't remove furniture, linens, towels, or equipment from the home. Linen stains from tanning oils, makeup remover, hair dye, and similar products are charged to you.
- **Not allowed:** fireworks, open flames indoors (including candles unless permitted), firearms, and any illegal activity.
- **HOA and community rules.** You and your group must follow all HOA, condo, community, and local rules. Any fine or penalty charged to us or the Owner because of your group or pets is charged to you, plus the administrative fee in Section 8.
# 10. POOL, SPA AND WATER SAFETY
**THERE IS NO LIFEGUARD ON DUTY. USE OF ANY POOL, SPA, OR HOT TUB, PRIVATE OR COMMUNITY, IS AT YOUR OWN RISK AND THE RISK OF YOUR GROUP.**
- An adult must actively watch children at all times in or near the pool, spa, or water, and on balconies and decks. Never leave children alone in these areas.
- No diving, running, or horseplay, and no glass in the pool or on the deck. Follow all posted pool and community rules.
- People who are pregnant, have health conditions, or are under the influence of alcohol or medication should not use a spa or hot tub.
- Pool or spa heat is available only if included in your reservation or purchased in advance (unauthorized heating is charged under Section 8). Don't change chemicals or equipment settings, and report any safety concern or equipment problem to us right away.
@init
# 11. MONITORING DEVICES AND OUR ACCESS TO THE HOME
- The home **may have noise and occupancy monitors** that measure sound levels (and may count connected devices or detect smoke). **They do not record or transmit audio or conversations.**
- The home **may have exterior security cameras or video doorbells** covering entrances, driveways, and outdoor common areas. **There are no cameras or recording devices inside the home** or anywhere you would expect privacy.
- Please don't tamper with, cover, unplug, or disable any monitor, camera, or smoke or carbon monoxide detector. Doing so is a serious breach, and you'll be charged for replacement.
- We, the Owner, and our contractors may enter at reasonable times for inspections, maintenance, repairs, pest control, or to check that this agreement is being followed, with reasonable advance notice when practical. In an emergency (such as suspected fire, flooding, leaks, gas, a safety or security concern, an alarm or monitoring alert, or a suspected occupancy or party violation), we may enter without notice and will let you know as soon as practical.
# 12. ENDING A STAY FOR SERIOUS VIOLATIONS
We may end your stay immediately and require everyone to leave, **without refund**, if you or your group exceed the Maximum Occupancy; host a party or event; cause repeated noise or nuisance complaints, or one that isn't resolved right away; smoke or vape indoors; bring an undisclosed pet; engage in illegal activity; damage the home on purpose or through gross negligence; threaten or harass our team, neighbors, or others; give false information about the reservation; or otherwise seriously breach this agreement. You remain responsible for all fees and damages owed.
# 13. PERSONAL BELONGINGS
We and the Owner are not responsible for loss, theft, or damage to personal property, vehicles, or valuables belonging to you or your group, during or after the stay; keeping valuables at the home is at your own risk. Items left behind are held for 30 days from your check-out date and can be shipped at your expense on request. After that, they may be donated or discarded.
# 14. ASSUMPTION OF RISK, RELEASE AND LIMIT OF LIABILITY
In plain terms: a beach vacation home comes with some everyday risks, and you accept those risks for yourself and your group. The legal wording below is in capital letters because Texas law requires it to stand out.
**YOU ACKNOWLEDGE THAT USE OF THE PROPERTY AND ITS AMENITIES, INCLUDING POOLS, SPAS, HOT TUBS, STAIRS, BALCONIES, DECKS, GRILLS, BEACH OR WATER ACCESS, AND RECREATIONAL EQUIPMENT, INVOLVES INHERENT RISKS OF INJURY, ILLNESS, OR DEATH, AND YOU VOLUNTARILY ASSUME THOSE RISKS FOR YOURSELF AND YOUR GROUP.**
**TO THE FULLEST EXTENT PERMITTED BY LAW, YOU, ON BEHALF OF YOURSELF AND YOUR GROUP, RELEASE AND AGREE TO INDEMNIFY, DEFEND, AND HOLD HARMLESS SOUTHERN SANDS PROPERTY MANAGEMENT GROUP, LLC, THE OWNER, AND THEIR OWNERS, EMPLOYEES, AGENTS, AND CONTRACTORS (THE "RELEASED PARTIES") FROM ANY AND ALL CLAIMS, DAMAGES, LOSSES, INJURIES, AND EXPENSES (INCLUDING REASONABLE ATTORNEYS' FEES) ARISING FROM OR RELATED TO THE STAY, THE USE OF THE PROPERTY OR ITS AMENITIES, OR THE ACTS OR OMISSIONS OF YOU, YOUR GROUP, VISITORS, OR PETS, INCLUDING CLAIMS ARISING FROM THE ORDINARY NEGLIGENCE OF THE RELEASED PARTIES. THIS RELEASE DOES NOT APPLY TO CLAIMS ARISING FROM THE GROSS NEGLIGENCE OR WILLFUL MISCONDUCT OF A RELEASED PARTY.**
**TO THE FULLEST EXTENT PERMITTED BY LAW, THE TOTAL LIABILITY OF THE RELEASED PARTIES FOR ANY CLAIM ARISING FROM THIS AGREEMENT OR THE STAY WILL NOT EXCEED THE TOTAL RENT PAID FOR THE RESERVATION, AND THE RELEASED PARTIES ARE NOT LIABLE FOR ANY INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES.**
@init
# 15. GENERAL TERMS
- **Governing law.** Texas law governs this agreement. Any legal action must be brought only in the state courts of the county where the home is located.
- **Electronic signature.** Your electronic signature and initials have the same legal effect as handwritten ones, and we may keep an electronic record of the signature, date, time, and IP address.
- **Entire agreement.** This agreement, your reservation confirmation, and the House Rules are the entire agreement and replace any earlier statements. Changes must be in writing and approved by us. If this agreement conflicts with a listing description, this agreement controls.
- **Other terms.** If any part is found unenforceable, it is enforced as far as the law allows and the rest stays in effect. Not enforcing a term once doesn't waive it. You may not transfer, sublet, or assign the reservation. The terms on payment, charges, fees, disputes, HOA fines, personal belongings, and the release continue after your stay ends. You and your group will follow all applicable laws while at the home.
`;

export type Block =
  | { k: "p" | "h3" | "callout" | "warn"; text: string }
  | { k: "ul"; items: string[] }
  | { k: "welcome"; lines: string[]; items: string[] }
  | { k: "table"; head: string[]; rows: string[][] }
  | { k: "init" };
export type Section = { n: number; title: string; id: string; blocks: Block[] };

/** Parses AGREEMENT into the welcome box plus numbered sections. */
export function parseAgreement(src = AGREEMENT) {
  const welcome: Block = { k: "welcome", lines: [], items: [] };
  const sections: Section[] = [];
  const push = (b: Block) => sections.at(-1)?.blocks.push(b);
  for (const raw of src.trim().split("\n")) {
    const l = raw.trim();
    if (!l) continue;
    const last = sections.at(-1)?.blocks.at(-1);
    if (l.startsWith(">!")) push({ k: "warn", text: l.slice(2).trim() });
    else if (l.startsWith("> - ")) (welcome as { items: string[] }).items.push(l.slice(4));
    else if (l.startsWith("> ")) (welcome as { lines: string[] }).lines.push(l.slice(2));
    else if (l.startsWith("# ")) {
      const m = /^#\s+(\d+)\.\s+(.*)$/.exec(l)!;
      sections.push({ n: Number(m[1]), title: m[2]!, id: `section-${m[1]}`, blocks: [] });
    } else if (l.startsWith("## ")) push({ k: "h3", text: l.slice(3) });
    else if (l.startsWith("- ")) { if (last?.k === "ul") last.items.push(l.slice(2)); else push({ k: "ul", items: [l.slice(2)] }); }
    else if (l.startsWith("|!")) push({ k: "table", head: l.slice(2).split("|").map((c) => c.trim()), rows: [] });
    else if (l.startsWith("| ") && last?.k === "table") last.rows.push(l.slice(1).split("|").map((c) => c.trim()));
    else if (l === "@init") push({ k: "init" });
    else push({ k: "p", text: l });
  }
  return { welcome: welcome as Extract<Block, { k: "welcome" }>, sections };
}
