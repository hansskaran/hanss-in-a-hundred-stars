import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Home, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { journey, journeyIndex } from "@/content/site";
import { MusicControl } from "./Music";

export function JourneyNav() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [open, setOpen] = useState(false);
  const index = Math.max(0, journeyIndex(pathname));
  const current = journey[index] ?? journey[0];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.6rem,env(safe-area-inset-top))]">
      <div className="glass mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-2 rounded-full px-2 py-1.5">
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
        <MusicControl />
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
  );
}
