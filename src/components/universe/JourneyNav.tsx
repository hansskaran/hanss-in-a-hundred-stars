import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Home, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { journey, journeyIndex } from "@/content/site";
import { MusicControl } from "./Music";

const roundButton =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-violet/60 text-ivory transition-colors hover:bg-accent";

/** Top page indicator with the journey drawer, and the bottom travel bar. */
export function JourneyNav() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [open, setOpen] = useState(false);
  const index = Math.max(0, journeyIndex(pathname));
  const current = journey[index] ?? journey[0];
  const prev = journey[index - 1];
  const next = journey[index + 1];
  const progress = ((index + 1) / journey.length) * 100;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.6rem,env(safe-area-inset-top))]">
        <div className="glass mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-full px-2 py-1.5">
          <Link to="/" aria-label="Home" className="flex h-9 w-9 items-center justify-center rounded-full text-gold hover:bg-accent">
            <Home className="h-4 w-4" />
          </Link>
          <p className="min-w-0 truncate text-center text-[11px] uppercase tracking-[0.22em] text-muted-foreground" aria-live="polite">
            <span className="text-gold">{current.number}</span>
            <span className="mx-1.5 opacity-50">/</span>
            {journey.length}
            <span className="mx-2 opacity-40">·</span>
            <span className="text-ivory">{current.short}</span>
          </p>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open the journey menu" className="flex h-9 w-9 items-center justify-center rounded-full text-gold hover:bg-accent">
              <Menu className="h-4 w-4" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm overflow-y-auto border-gold/20 bg-background/95 backdrop-blur-xl">
              <SheetHeader className="text-left">
                <SheetTitle className="font-script text-4xl font-normal text-gold">For Hanss</SheetTitle>
                <SheetDescription>Ten little pages, in order — or wander as you like.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Journey pages" className="mt-6 flex flex-col gap-1">
                {journey.map((page, i) => (
                  <Link
                    key={page.path}
                    to={page.path}
                    onClick={() => setOpen(false)}
                    aria-current={i === index ? "page" : undefined}
                    className={`grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-2 rounded-xl px-3 py-3 transition-colors hover:bg-accent ${i === index ? "bg-accent text-gold" : "text-ivory"}`}
                  >
                    <span className="font-serif text-sm text-gold/80">{page.number}</span>
                    <span className="font-display text-lg leading-snug">{page.title}</span>
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <nav aria-label="Journey" className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
        <div className="glass mx-auto flex max-w-3xl items-center gap-2 rounded-full p-1.5">
          {prev ? (
            <Link to={prev.path} aria-label={`Previous page: ${prev.title}`} className={roundButton}>
              <ChevronLeft className="h-5 w-5" />
            </Link>
          ) : (
            <span aria-hidden="true" className={`${roundButton} opacity-30`}>
              <ChevronLeft className="h-5 w-5" />
            </span>
          )}
          <div className="min-w-0 flex-1 px-1">
            <div
              role="progressbar"
              aria-label="Journey progress"
              aria-valuemin={1}
              aria-valuemax={journey.length}
              aria-valuenow={index + 1}
              className="relative h-1 overflow-hidden rounded-full bg-ivory/10"
            >
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-blush via-gold to-ivory transition-[width] duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-1.5 truncate text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {next ? `Next · ${next.short}` : "The end of the journey"}
            </p>
          </div>
          {next ? (
            <Link to={next.path} aria-label={`Next page: ${next.title}`} className={`${roundButton} border-gold/60 text-gold`}>
              <ChevronRight className="h-5 w-5" />
            </Link>
          ) : (
            <span aria-hidden="true" className={`${roundButton} opacity-30`}>
              <ChevronRight className="h-5 w-5" />
            </span>
          )}
          <MusicControl />
        </div>
      </nav>
    </>
  );
}
