import garden from "@/assets/garden.jpg.asset.json";
import hands from "@/assets/hands.jpg.asset.json";
import handyman from "@/assets/handyman.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import heroLoop from "@/assets/courtyard-loop.mp4.asset.json";
import meal from "@/assets/meal.jpg.asset.json";
import park from "@/assets/park.jpg.asset.json";
import reading from "@/assets/reading.jpg.asset.json";
import room from "@/assets/room.jpg.asset.json";
import walk from "@/assets/walk.jpg.asset.json";

const unsplash = (id: string, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=72`;

export const img = {
  hero: hero.url,
  heroLoop: heroLoop.url,
  meal: meal.url,
  hands: hands.url,
  garden: garden.url,
  room: room.url,
  reading: reading.url,
  walk: walk.url,
  handyman: handyman.url,
  park: park.url,
  food: unsplash("1490645935967-10de6ba17061"),
  cooking: unsplash("1551218808-94e220e084d2"),
  board: unsplash("1466637574441-749b8f19452f"),
  amtsgarten: unsplash("1585320806297-9794b3e4eeae"),
  cafe: unsplash("1495474472287-4d71bcdd2085"),
  papers: unsplash("1450101499163-c8848c66ca85"),
  calc: hands.url,
  seedlings: unsplash("1466692476868-aef1dfb1e735"),
  phone: unsplash("1520923642038-b4259acecbd7"),
  living: unsplash("1502672260266-1c1ef2d93688"),
  together: unsplash("1582213782179-e0d53f98f2ca"),
};
