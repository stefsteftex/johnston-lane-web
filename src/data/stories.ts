import type { Home } from "./homes";

/**
 * How a stay at each residence feels, told as a day there. Every detail must be true of the house or the place:
 * nothing here is decoration.
 *
 * - WRITTEN: hand-written stories, from the home's own listing on the old Southern Sands site and the team's notes
 *   (checked Dec 19, 2026). Add more here as listings are reviewed.
 * - Every other residence gets a story assembled from what is known for certain: its destination, town, size and
 *   highlights (beachfront, pool, hot tub and so on), plus places from the site's own local guide. It never claims a
 *   feature the home is not tagged with.
 */
export type Moment = { when: string; text: string };
export type Story = { lead: string; moments: Moment[]; written: boolean };

const WRITTEN: Record<string, Omit<Story, "written">> = {
  "beachfront-elegance": {
    lead: "The Gulf fills the windows before the bags are down. Beachfront Elegance sits right on the sand at Crystal Beach, with a heated SwimSpa, a fenced yard and room for sixteen.",
    moments: [
      { when: "Morning", text: "Coffee on the covered balcony while the beach is still empty. The sand starts at the back gate, so the first walk of the day takes no planning at all." },
      { when: "Midday", text: "The SwimSpa is heated year-round, so at noon it is simply a pool. The yard around it is fenced, which is rare on the beachfront." },
      { when: "Evening", text: "Someone takes the charcoal grill, someone lights the propane fire pit, and the long island in the kitchen becomes the place everyone ends up." },
      { when: "Night", text: "After sunset the same SwimSpa runs hot. Upstairs, two primary suites each have their own bath, and the bunk room with two full-over-full bunks is where the cousins will want to be." },
    ],
  },
  "the-elissa-house": {
    lead: "A private boardwalk runs from the deck to the sand. The Elissa House is on Galveston's quiet West End, with seven bedrooms, room for fifteen and a heated indoor pool that looks out over the Gulf.",
    moments: [
      { when: "Morning", text: "Down the boardwalk to the water before breakfast. Back inside, the waterfall island seats four for coffee while the rest of the house wakes up." },
      { when: "Afternoon", text: "When the wind picks up, the indoor pool is still warm and still has the view. Outside, there is room for a volleyball game on the sand." },
      { when: "Evening", text: "Dinner off the grill on the ocean-view deck, then the swings and loungers as the light goes over the water." },
      { when: "Night", text: "The fire pit outside or the fireplace in. Tomorrow, the 1877 tall ship Elissa is docked downtown, about 25 minutes east. Go early, before the Strand fills up." },
    ],
  },
  "clouds-and-mountains-lodge": {
    lead: "Mornings here often start inside the clouds. Clouds and Mountains Lodge sits in Starr Crest Resort above Sevierville, with four bedrooms, four baths, a private hot tub and the Smokies laid out below the decks.",
    moments: [
      { when: "Morning", text: "Coffee in a rocker on the deck while the fog lifts off the ridgelines. Give it an hour before heading down to the Parkway." },
      { when: "Day", text: "Dollywood, Pigeon Forge, Gatlinburg and the national park are all a short drive down the mountain." },
      { when: "Evening", text: "Back up the hill, the game room takes over: a pool table, arcade games and foosball, while someone fires up the grill." },
      { when: "Night", text: "The hot tub faces the mountains. Later the fire is lit under the vaulted ceiling, and nobody is in a hurry to go to bed." },
    ],
  },
};

const has = (h: Home, tag: string) => h.tags.includes(tag);
const kind = (h: Home) => (h.bedrooms <= 1 ? "residence" : has(h, "Beachfront") ? "beachfront home" : has(h, "Bayfront") ? "bayfront home" : h.destination === "Gulf Coast" ? "beach house" : h.destination === "Smoky Mountains" ? "mountain lodge" : "cabin");
const size = (h: Home) => [h.bedrooms ? `${h.bedrooms}-bedroom` : "", kind(h)].filter(Boolean).join(" ");
const sleeps = (h: Home) => (h.sleeps ? `, with room for ${h.sleeps}` : "");
const article = (w: string) => (/^[aeiou8]|^11-/i.test(w) ? "an" : "a");

function gulf(h: Home): Omit<Story, "written"> {
  const island = h.town === "Galveston" || h.town === "Jamaica Beach";
  const water = has(h, "Beachfront") ? "the Gulf right outside" : has(h, "Bayfront") ? "the bay right outside" : null;
  const lead = `${h.name} is ${article(size(h))} ${size(h)} in ${h.town}${sleeps(h)}.${water ? ` Days here start and end with ${water}.` : ""}`;
  const morning = has(h, "Beachfront")
    ? "Walk out to the sand with your coffee before the beach fills up. The first swim of the day needs no plan and no car."
    : has(h, "Bayfront")
      ? "On the bay side, mornings are calm water and long, low light. Take the coffee outside."
      : island
        ? "Head for the beach early, while the sand is still cool and the island is quiet."
        : "The Bolivar Peninsula's wide beaches are made for early walks, before anyone else is out.";
  const midday = has(h, "Private pool")
    ? "The afternoon belongs to the private pool. Nobody has to book a lounger."
    : island
      ? "The Strand, Moody Gardens and the Pleasure Pier are all on the island when you want a change from the sand."
      : "Point Bolivar Light, built in 1852, and the Bolivar Flats bird reserve are close by, and the free ferry to Galveston runs across the bay.";
  const evening = island
    ? "Seafood on the Seawall at Gaido's, or oysters downtown at Shucks, then back home with the windows open."
    : "Dinner at Tia Juanita's Fish Camp or the Stingaree, then the short drive home with the windows down.";
  const night = has(h, "Hot tub")
    ? "Then the hot tub, with the night air coming in off the water."
    : "Then the breeze off the water, and nowhere you have to be in the morning.";
  const moments: Moment[] = [{ when: "Morning", text: morning }, { when: "Afternoon", text: midday }, { when: "Evening", text: evening }, { when: "Night", text: night }];
  if (has(h, "Pet friendly")) moments[1] = { ...moments[1]!, text: `${moments[1]!.text} The dog comes too: this one is pet friendly.` };
  return { lead, moments };
}

function smokies(h: Home): Omit<Story, "written"> {
  return {
    lead: `${h.name} is ${article(size(h))} ${size(h)} in the Smoky Mountains${sleeps(h)}, close to Pigeon Forge, Gatlinburg and the national park.`,
    moments: [
      { when: "Morning", text: "Mornings in the Smokies often start in fog. It usually lifts within the hour, so take the first coffee slowly." },
      { when: "Day", text: "Great Smoky Mountains National Park and the Parkway are close by, for a trail in the morning and Pigeon Forge in the afternoon." },
      { when: "Evening", text: has(h, "Private pool") ? "Back at the lodge, the private pool is waiting for everyone who still has energy left." : "Back at the lodge, the roads are steep and winding, so this is the moment the car keys go in a drawer." },
      { when: "Night", text: has(h, "Hot tub") ? "The hot tub, the cold mountain air, and the stars." : "Mountain air through the open windows, and an early night if you want one." },
    ],
  };
}

function bow(h: Home): Omit<Story, "written"> {
  return {
    lead: `${h.name} is ${article(size(h))} ${size(h)} near Hochatown and Broken Bow Lake${sleeps(h)}, under the pines.`,
    moments: [
      { when: "Morning", text: "The pines and the lake, with the day wide open. Download your directions before you set out: the signal comes and goes under the trees." },
      { when: "Day", text: "Broken Bow Lake and Beavers Bend State Park are close by, for the water, the trails or both." },
      { when: "Evening", text: has(h, "Private pool") ? "Back at the cabin, the private pool, while the light turns gold through the trees." : "Back at the cabin, while the light turns gold through the trees." },
      { when: "Night", text: has(h, "Hot tub") ? "The hot tub, and the sound of the woods." : "The sound of the woods, and a sky full of stars." },
    ],
  };
}

export function storyFor(h: Home): Story {
  const written = WRITTEN[h.slug];
  if (written) return { ...written, written: true };
  const made = h.destination === "Smoky Mountains" ? smokies(h) : h.destination === "Broken Bow" ? bow(h) : gulf(h);
  return { ...made, written: false };
}
