// The registry behind /tools. Add a game here and it appears in the grid; its page lives at src/pages/tools/<slug>.astro.
import type { ImageMetadata } from "astro";
import automotive from "../assets/photos/automotive-header.jpg";
import wall from "../assets/photos/wall-header.jpg";
import mountains from "../assets/photos/mountains.jpg";
import village from "../assets/photos/travel-header.jpg";

export interface Game {
  slug: string; // page is /tools/<slug>
  title: string;
  tagline: string; // one line on the card
  description: string; // longer, for structured data and llms.txt
  kind: "Game" | "App" | "Toy";
  tags: string[];
  image: ImageMetadata;
  imageAlt: string;
  status: "live" | "soon";
  platforms: string; // "Desktop and phone"
  added: string; // ISO date, newest first in the grid
}

export const GAMES: Game[] = [
  {
    slug: "photography-simulator",
    title: "Photography Simulator",
    tagline: "Drive a car into position at a mountain pass, pick a lens and take real photos.",
    description:
      "A free 3D photography simulator in the browser: seven prime lenses, shutter, aperture, ISO and flash, with physically based exposure, depth of field and motion blur, from morning to night.",
    kind: "Game",
    tags: ["3D", "Photography", "Driving"],
    image: automotive,
    imageAlt: "A car at a mountain-pass lay-by at night",
    status: "live",
    platforms: "Desktop and phone",
    added: "2025-01-01",
  },
  {
    slug: "through-the-wall",
    title: "Through the Wall",
    tagline: "A wall with a person-shaped hole rushes at you. Strike the pose to fit through.",
    description:
      "A free webcam game for one or two players: a wall with a person-shaped hole rushes at you and you strike the pose to fit through. Body tracking runs in the browser and the video never leaves the device.",
    kind: "Game",
    tags: ["Webcam", "Body tracking", "1–2 players"],
    image: wall,
    imageAlt: "A brick wall with a person-shaped hole cut out of it",
    status: "live",
    platforms: "Desktop and phone",
    added: "2026-11-17",
  },
  {
    slug: "crop-factor",
    title: "Crop Factor Converter",
    tagline: "Turn any lens into its full frame, medium format or 35mm equivalent focal length.",
    description:
      "A free crop factor converter in the browser. Pick a camera from Canon, Sony, Nikon, Fujifilm and other brands, or a sensor size, enter a focal length or a zoom range, and convert it to 35mm full frame by default or to medium format and other sensors.",
    kind: "App",
    tags: ["Photography", "Lenses", "Calculator"],
    image: mountains,
    imageAlt: "A lone figure with a camera on a misty rock ridge",
    status: "live",
    platforms: "Desktop and phone",
    added: "2026-12-16",
  },
  {
    slug: "focal-length-comparer",
    title: "Focal Length Comparer",
    tagline: "Put up to four focal lengths on one photo and see what each lens would frame.",
    description:
      "A free focal length comparison tool in the browser. Up to four focal lengths from 24mm to 300mm appear as coloured boxes on one photo, with the framing each lens would give shown next to it.",
    kind: "App",
    tags: ["Photography", "Lenses", "Field of view"],
    image: village,
    imageAlt: "A lakeside village with a church spire, below snowy mountains",
    status: "live",
    platforms: "Desktop and phone",
    added: "2026-12-25",
  },
];

export const liveGames = () => GAMES.filter((g) => g.status === "live").sort((a, b) => b.added.localeCompare(a.added));
export const gameUrl = (g: Game) => `/tools/${g.slug}`;
