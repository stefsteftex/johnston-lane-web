export const PILLARS = [
  ["Revenue-driven management", "Smart pricing that maximizes your income. Real-time market data and pricing tools set your rates, maximizing both occupancy and nightly revenue year-round.", "var(--teal)"],
  ["Hands-on property care", "Proactive maintenance and quality control. Our local team is involved in the day-to-day care of your home: routine inspections, coordinated maintenance and cleaning, issues caught early.", "var(--gold)"],
  ["Seamless guest experience", "Better reviews and stronger performance. We manage every step from booking to check-out. Prompt communication and fast problem resolution lead to better reviews, repeat bookings and stronger long-term results.", "var(--sage)"],
] as const;

export type Case = { name: string; place: string; before?: number; after: number; plus?: boolean; note: string; text: string };
export const CASES: Case[] = [
  { name: "Breezy Days", place: "Crystal Beach", before: 45, after: 157, note: "", text: "Previously underperforming with another management company. We led a full design and amenity upgrade, optimized it for Airbnb, and implemented dynamic pricing and listing optimization." },
  { name: "Beachfront Elegance", place: "Crystal Beach", before: 100, after: 188, note: "", text: "Strong potential but underused. We added a custom putt-putt course and turf backyard, a swim spa and fire-pit lounge, a statement mural and swing, and an outdoor entertainment space with TV." },
  { name: "Pelican's Island", place: "Crystal Beach", before: 125, after: 205, note: "", text: "After the switch from previous management: a hot tub and fire-pit gathering space, a modern coastal interior, and high-performing Airbnb amenities." },
  { name: "Emerald Isle", place: "Crystal Beach", after: 300, plus: true, note: "New build · year one", text: "Built from the ground up with our guidance on layout, bedroom count, guest capacity, luxury amenities and design that commands premium rates." },
];

export const OWNER_QUOTES = [
  ["C. Webb", "As an owner of a beach house that Southern Sands manages, I'm impressed with the revenue they are able to generate and the upkeep of the house. I've been with 3 management companies over the years and they are producing 27% more in revenue than previous years!"],
  ["Danny T.", "I didn't realize how much revenue we were leaving on the table until we made the switch. Within five months, our property has already surpassed the full-year performance we saw with our previous manager."],
  ["Robert V.", "Their team is professional, proactive, and handles every detail, from bookings to maintenance, with ease. My home stays in great condition, and they've significantly improved my rental performance."],
  ["Olivia A.", "We saw an immediate difference after switching. Their approach to pricing, marketing, and overall strategy completely changed the performance of our property. Revenue is up, bookings are stronger."],
  ["Kayla T.", "They understand what drives bookings, what guests want, and how to position a property to stand out. We trust them completely with our home, and the results have backed that up."],
  ["John S.", "It's completely hands-off for us, yet performing better than ever. We couldn't ask for a better management partner."],
] as const;

export const OWNER_FAQ = [
  ["How much can my vacation rental make?", "It depends on location, size, amenities and demand. In Galveston, Crystal Beach and the Smoky Mountains, professionally managed homes can earn significantly more. We offer free revenue projections built from real market data."],
  ["How do you increase revenue on Airbnb and Vrbo?", "PriceLabs revenue management, SEO-optimized titles, professional photography, high-converting descriptions and daily market data, plus free, data-based advice on which amenities to add."],
  ["Why do owners earn less without a professional manager?", "Pricing without live data, unoptimized listings, slower replies and an inconsistent guest experience. Our 4.95+ rating matters because platforms rank high-rated listings higher; a drop of just 0.2 in rating can cost $10,000+ a year."],
  ["What does management cost?", "Full-service management is typically around 20% in the Galveston market, covering revenue management, marketing, guest communication and operations."],
  ["Can you help me buy, design or scale a portfolio?", "Yes, through our in-house real estate team and partners: acquisition strategy, design and furnishing guidance, contractors, loan officers, cost segregation and bonus depreciation specialists, and insurance partners."],
  ["How do you market my home?", "On Airbnb, Vrbo and direct booking, with SEO-driven listings and pricing strategy."],
  ["Which amenities earn the most?", "Private pools and hot tubs; game rooms (pool tables, air hockey, arcade); bowling, putt-putt and mega chess; outdoor entertaining; pet-friendly setups; and distinctive high-end design. We recommend upgrades for free."],
  ["Who handles cleaning, maintenance and guest issues?", "Professional cleaning teams, inspections and trusted vendors. Guests are answered fast."],
  ["Can I still use my home?", "Yes. The Owner Portal shows bookings and statements and lets you block personal dates."],
  ["How do I get started?", "Ask for a free property analysis and revenue estimate."],
] as const;

export const REFERRAL = {
  Realtors: "$750 – $2,000 for every signed property referral ($750 for smaller condos, up to $2,000 for premium homes), plus revenue projections to help close deals, buyer leads from our network, and preferred partner status.",
  Vendors: "Cash bonus for every referral that signs; more work as the book grows; preferred vendor status; featured on our site and social.",
  Homeowners: "Cash bonus toward management fees or services, or cash out; priority service and owner-only offers.",
} as Record<string, string>;
