// Edit this file to change links, videos and photos. No other code needed.

/** Paste your Google Form link here. */
export const FORM_URL = "";

/** Put clips in public/videos and write e.g. "/videos/hook.mp4". */
export const VIDEOS = { hook: "", future: "", rewind: "" };

/** Put approved photos in public/gallery and list them here. */
export const PHOTOS: { src: string; caption: string }[] = [
  // { src: "/gallery/first-tree.jpg", caption: "Jamun, Pune" },
];

export const MOVES = [
  {
    id: "home", icon: "🪴", title: "Home / Flat", line: "No land? No excuse.",
    steps: ["Start curry leaf, lemon or guava in a big pot", "Save seeds from fruit and grow saplings", "Gift a sapling once it is strong"],
  },
  {
    id: "campus", icon: "🎒", title: "School / College", line: "Squad goals, but make it green.",
    steps: ["Ask your principal for a planting spot", "One class adopts one tree", "Make a watering roster for holidays too"],
  },
  {
    id: "street", icon: "🏘️", title: "Street / Society", line: "Your gali needs a glow-up.",
    steps: ["Get permission from the society or ward office", "Pick native trees like neem, jamun or amla", "Keep clear of wires, drains and walls"],
  },
  {
    id: "city", icon: "🏙️", title: "Around the city", line: "Go outside. Touch soil.",
    steps: ["Join a local plantation drive", "Ask the forest department or a nursery about saplings", "Revisit your tree. Don't ghost it."],
  },
];
