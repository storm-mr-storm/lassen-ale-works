import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ChevronLink from "@/components/ui/ChevronLink";
import { menuHero, menuCTA } from "@/lib/images";

export const metadata: Metadata = {
  title: "Menu | Lassen Ale Works",
  description:
    "House-brewed craft beer paired with elevated pub fare. Beer and food worth the drive.",
};

// ─── Section: Hero ─────────────────────────────────────────────────────────────
function MenuHero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen px-5 lg:px-16 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={menuHero}
          alt="Lassen Ale Works food and beer"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl text-center text-white">
        <h1 className="font-display font-bold text-4xl lg:text-[84px] leading-[1.1] tracking-tight">
          Beer and food worth the drive
        </h1>
        <p className="text-base lg:text-xl leading-relaxed">
          House-brewed craft beer paired with elevated pub fare. Everything on
          our menu is made to complement what&apos;s coming out of our tanks.
        </p>
        <div className="flex items-center gap-4">
          <Button variant="primary" href="#menu-widget">
            Menu
          </Button>
          <Button variant="outline-light" href="/visit">
            Reserve
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Menu Widget Placeholder ─────────────────────────────────────────
// This section is reserved for a third-party menu widget (e.g. Toast, BentoBox).
// Replace the inner div with the widget embed code when ready.
function MenuWidget() {
  return (
    <section id="menu-widget" className="bg-white px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto">
        {/* ── THIRD-PARTY MENU WIDGET ──────────────────────────────────────────
            Drop your menu widget embed code here.
            Example: Toast, BentoBox, Square, etc.
        ─────────────────────────────────────────────────────────────────────── */}
        <div className="w-full min-h-[600px] lg:min-h-[1200px]" />
      </div>
    </section>
  );
}

// ─── Section: CTA ─────────────────────────────────────────────────────────────
function MenuCTA() {
  return (
    <section className="bg-white px-5 lg:px-16 py-16 lg:py-28 border-t border-black/10">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 lg:gap-20 items-center">
        {/* Text */}
        <div className="flex flex-col items-center gap-6 max-w-2xl text-center">
          <h2 className="font-display font-bold text-4xl lg:text-6xl text-brand-dark leading-tight tracking-tight">
            Join us tonight
          </h2>
          <p className="text-base lg:text-xl text-brand-dark/70 leading-relaxed">
            Pull up a stool, order a round, and stay a while. The Boardroom is
            always ready for you.
          </p>
          <div className="flex items-center gap-4">
            <Button variant="primary" href="/visit">
              Get Directions
            </Button>
            <Button variant="outline-dark" href="/visit">
              Call Ahead
            </Button>
          </div>
        </div>
        {/* Wide image */}
        <div className="relative w-full aspect-[16/9] lg:aspect-[1280/738] rounded-2xl overflow-hidden">
          <Image
            src={menuCTA}
            alt="Lassen Ale Works taproom"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function MenuPage() {
  return (
    <>
      <MenuHero />
      <MenuWidget />
      <MenuCTA />
    </>
  );
}
