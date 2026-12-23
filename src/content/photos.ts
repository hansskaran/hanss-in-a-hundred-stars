/**
 * Site photographs served from the repository's public root.
 * All eight supplied photographs are kept as original image files.
 */
export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  position: string;
  ratio: number;
  fit?: "contain";
};

export const photos = {
  nightSparkle: {
    id: "night-sparkle",
    src: "/36665.webp",
    alt: "Hanss in a burgundy outfit with city lights behind her",
    caption: "A little night-time sparkle ✨",
    position: "50% 38%",
    ratio: 864 / 1536,
  },
  nightLights: {
    id: "night-lights",
    src: "/36666.webp",
    alt: "Hanss in a burgundy outfit with the night skyline behind her",
    caption: "City lights and an easy smile 🌙",
    position: "35% 28%",
    ratio: 864 / 1536,
  },
  glasses: {
    id: "glasses",
    src: "/36667.webp",
    alt: "Hanss wearing glasses",
    caption: "A quiet, thoughtful pause 🦋",
    position: "50% 36%",
    ratio: 864 / 1536,
  },
  lockets: {
    id: "lockets",
    src: "/36693.webp",
    alt: "Two keepsake necklaces on dark fabric",
    caption: "The lockets and the memories they hold ❤️",
    position: "50% 50%",
    ratio: 1210 / 1536,
  },
  class8Letter: {
    id: "class8-letter",
    src: "/36696.webp",
    alt: "A colourful handwritten keepsake letter",
    caption: "A little note filled with memories 💌",
    position: "50% 50%",
    ratio: 1104 / 1536,
    fit: "contain",
  },
  oldMemory: {
    id: "old-memory",
    src: "/index-photo-6.webp",
    alt: "A softly toned childhood memory portrait",
    caption: "A memory to keep close 🤍",
    position: "50% 42%",
    ratio: 864 / 1536,
  },
  happyMoment: {
    id: "happy-moment",
    src: "/index-photo-7.webp",
    alt: "Hanss enjoying a meal",
    caption: "The happiest moments are often the simplest ✨",
    position: "50% 45%",
    ratio: 692 / 1536,
  },
  peachPortrait: {
    id: "peach-portrait",
    src: "/index-photo-8.jpg",
    alt: "Hanss in a peach outfit",
    caption: "A lovely moment, just as you are 🌸",
    position: "50% 35%",
    ratio: 918 / 1536,
  },
} satisfies Record<string, Photo>;

/** Gallery order includes all eight distinct supplied photographs. */
export const galleryPhotos: Photo[] = [
  photos.nightSparkle,
  photos.nightLights,
  photos.glasses,
  photos.lockets,
  photos.class8Letter,
  photos.oldMemory,
  photos.happyMoment,
  photos.peachPortrait,
];
