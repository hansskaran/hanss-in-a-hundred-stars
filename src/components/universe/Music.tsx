import { useEffect, useRef, type ReactNode } from "react";
import { music } from "@/content/media";

/** One hidden audio element for the whole site, so the song continues between pages. */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.preload = "auto";

    // Audible autoplay is restricted by many browsers. If blocked, retry on
    // the visitor's first tap or key press, without showing any music UI.
    const startOnInteraction = () => {
      window.removeEventListener("pointerdown", startOnInteraction, true);
      window.removeEventListener("keydown", startOnInteraction, true);
      void audio.play().catch(() => undefined);
    };

    window.addEventListener("pointerdown", startOnInteraction, { once: true, capture: true });
    window.addEventListener("keydown", startOnInteraction, { once: true, capture: true });

    void audio.play().then(
      () => {
        window.removeEventListener("pointerdown", startOnInteraction, true);
        window.removeEventListener("keydown", startOnInteraction, true);
      },
      () => undefined,
    );

    return () => {
      window.removeEventListener("pointerdown", startOnInteraction, true);
      window.removeEventListener("keydown", startOnInteraction, true);
    };
  }, []);

  return (
    <>
      {children}
      <audio ref={audioRef} src={music.src} loop autoPlay preload="auto" />
    </>
  );
}
