export const BE = {
  baths: "3.5 BA",
  description: [
    "Welcome to Beachfront Elegance, a beachfront home in Crystal Beach, right on the Gulf of Mexico on the Bolivar Peninsula. It sleeps 16 and is built for big family vacations, multi-family trips and group beach getaways.",
    "Soaring ceilings, an open layout and wide windows frame the Gulf, so the light fills the house from sunrise to sunset. The living area runs straight into a full kitchen with an oversized island, which is where everyone ends up after a long beach day.",
    "Outside is what sets it apart: direct beach access, a private heated SwimSpa that works as both pool and hot tub, a fenced yard (rare on the beach), a propane fire pit, a charcoal grill, and covered patios and balconies looking out at the water.",
  ],
  rooms: [["Primary suite 1", "Queen · en-suite · upstairs"], ["Primary suite 2", "Queen · en-suite · upstairs"], ["Bedroom 3", "Queen"], ["Bunk room", "Two full-over-full bunks"]],
  highlights: ["Direct beach access", "Heated SwimSpa", "Fenced yard", "Propane fire pit", "Charcoal grill", "Gulf views"],
  amenities: {
    Outdoor: ["Beach access", "Private heated pool", "Hot tub / SwimSpa", "Fire pit", "Grill", "Balcony & covered patios", "Fenced yard", "Outdoor seating", "Mini golf", "Backyard"],
    Kitchen: ["Full kitchen", "Oversized island", "Dining table", "Fridge & freezer", "Ice maker", "Dishwasher", "Oven & stove", "Microwave", "Coffee maker & coffee", "Toaster & blender", "Cooking basics", "Wine glasses"],
    Comfort: ["Free Wi-Fi", "Smart TV", "Sound system", "A/C", "Central heat", "Ceiling fans", "Washer & dryer", "Linens & towels", "Extra pillows & blankets", "Shampoo, conditioner & body soap", "Hair dryer & iron", "Laptop friendly"],
    Family: ["Children welcome", "High chair", "Travel crib", "Stair gates", "Changing table", "Children's books & toys", "Children's dinnerware", "Room-darkening shades", "Board games", "Babysitter recommendations"],
    Safety: ["24-hour self check-in", "Smart lock", "First aid kit", "Fire extinguisher", "Smoke detector", "Outdoor lighting", "No smoking", "Minimum age 25", "Free parking"],
  } as Record<string, string[]>,
};
