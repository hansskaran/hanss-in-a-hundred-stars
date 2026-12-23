/**
 * Every photograph on the site lives here.
 * To replace a picture: upload the new one, point `src` at it, and adjust
 * `caption`, `alt`, `position` (which part stays visible when a frame crops it)
 * and `ratio` (width / height of the original file).
 */
import nightSparkle from "@/assets/photos/night-sparkle.jpg.asset.json";
import nightLights from "@/assets/photos/night-lights.jpg.asset.json";
import glasses from "@/assets/photos/glasses.jpg.asset.json";
import timeless from "@/assets/photos/timeless.webp.asset.json";
import sweetJoys from "@/assets/photos/sweet-joys.webp.asset.json";
import pink from "@/assets/photos/pink.webp.asset.json";
import class8Letter from "@/assets/photos/class8-letter.jpg.asset.json";
import lockets from "@/assets/photos/lockets.jpg.asset.json";

export type Photo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position used when a frame crops the picture. */
  position: string;
  /** width / height of the original. */
  ratio: number;
  /** Documents and keepsakes are never cropped. */
  fit?: "contain";
};

export const photos = {
  nightSparkle: {
    id: "night-sparkle",
    src: nightSparkle.url,
    alt: "Hanss at night with city lights behind her",
    caption: "A little night-time sparkle ✨",
    position: "50% 38%",
    ratio: 720 / 1280,
  },
  nightLights: {
    id: "night-lights",
    src: nightLights.url,
    alt: "Hanss smiling at night, fairy lights in the background",
    caption: "City lights and an easy smile 🌙",
    position: "35% 28%",
    ratio: 720 / 1280,
  },
  timeless: {
    id: "timeless",
    src: timeless.url,
    alt: "A soft monochrome picture of Hanss with a flower in her hair",
    caption: "A timeless little moment 🤍",
    position: "55% 36%",
    ratio: 864 / 1536,
  },
  sweetJoys: {
    id: "sweet-joys",
    src: sweetJoys.url,
    alt: "Hanss enjoying a meal at a restaurant",
    caption: "Sweet memories and little joys 🍰",
    position: "60% 30%",
    ratio: 692 / 1536,
  },
  pink: {
    id: "pink",
    src: pink.url,
    alt: "Hanss in a pink outfit",
    caption: "Pink looks like a happy memory 💗",
    position: "50% 8%",
    ratio: 918 / 1536,
  },
  glasses: {
    id: "glasses",
    src: glasses.url,
    alt: "Hanss in glasses, resting her cheek on her hand",
    caption: "A quiet, thoughtful pause 🦋",
    position: "50% 36%",
    ratio: 899 / 1599,
  },
  class8Letter: {
    id: "class8-letter",
    src: class8Letter.url,
    alt: "The handwritten birthday letter from Class 8",
    caption: "Your Class 8 birthday letter 💌",
    position: "50% 50%",
    ratio: 1150 / 1600,
    fit: "contain",
  },
  lockets: {
    id: "lockets",
    src: lockets.url,
    alt: "Two keepsake lockets on dark fabric",
    caption: "The lockets and the memories they hold ❤️",
    position: "50% 62%",
    ratio: 1113 / 1413,
  },
} satisfies Record<string, Photo>;

/** Order used by the memory gallery and its lightbox. */
export const galleryPhotos: Photo[] = [
  photos.nightSparkle,
  photos.timeless,
  photos.sweetJoys,
  photos.pink,
  photos.nightLights,
  photos.glasses,
  photos.class8Letter,
  photos.lockets,
];
