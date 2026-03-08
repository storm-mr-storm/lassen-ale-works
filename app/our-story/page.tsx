import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ChevronLink from "@/components/ui/ChevronLink";
import SectionHeader from "@/components/ui/SectionHeader";
import Tabs from "@/components/ui/Tabs";
import {
  aboutCTA,
  aboutCraft,
  aboutHero,
  aboutOrigins,
  aboutSpaceTab,
} from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Story | Lassen Ale Works",
  description:
    "We're rooted in this mountain town and built for the people who call it home.",
};

// ─── Section: Hero ─────────────────────────────────────────────────────────────
function AboutHero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen px-5 lg:px-16 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={aboutHero}
          alt="Lassen Ale Works brewery interior"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl text-center text-white">
        <h1 className="font-display font-bold text-4xl lg:text-[84px] leading-[1.1] tracking-tight">
          Built for Susanville
        </h1>
        <p className="text-base lg:text-xl leading-relaxed">
          We&apos;re rooted in this mountain town and built for the people who
          call it home. Every beer we brew, every meal we serve, and every night
          we host reflects our commitment to community.
        </p>
        <div className="flex items-center gap-4">
          <Button variant="primary" href="#origins">
            Our Story
          </Button>
          <Button variant="outline-light" href="/visit">
            Visit Us
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Origins ─────────────────────────────────────────────────────────
// Desktop: text left + image right | Mobile: text top + image bottom
function Origins() {
  return (
    <section id="origins" className="bg-brand-charcoal px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
          {/* Text */}
          <div className="flex flex-col gap-8 lg:flex-1">
            <SectionHeader
              tagline="Origins"
              heading="Why we brew what we brew"
              description="Lassen Ale Works started because Susanville needed a place where locals could gather, where the beer was honest and the food was real. We're not here to chase trends or impress strangers. We're here for you."
              align="left"
              light
            />
            <div className="flex items-center gap-6">
              <Button variant="outline-light" href="#craft">
                Learn
              </Button>
              <ChevronLink label="Explore" href="/menu" light />
            </div>
          </div>
          {/* Image */}
          <div className="relative lg:flex-1 aspect-[4/4] rounded-2xl overflow-hidden">
            <Image
              src={aboutOrigins}
              alt="Lassen Ale Works brewing process"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Craft (Small batches) ───────────────────────────────────────────
// Desktop: image left + text right | Mobile: text top + image bottom
function Craft() {
  return (
    <section id="craft" className="bg-white px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
          {/* Image — renders first on desktop, after text on mobile */}
          <div className="relative order-last lg:order-first lg:flex-1 aspect-[4/4] rounded-2xl overflow-hidden">
            <Image
              src={aboutCraft}
              alt="Small batch brewing at Lassen Ale Works"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          {/* Text */}
          <div className="flex flex-col gap-8 lg:flex-1">
            <div className="flex flex-col gap-6">
              <SectionHeader
                tagline="Craft"
                heading="Small batches, no shortcuts"
                description="We brew in small batches because that's the only way to do it right. Every beer that leaves our tanks carries the same care and attention we'd give to something we're drinking ourselves."
                align="left"
              />
              {/* Two-column detail list */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                <div className="flex flex-col gap-3">
                  <h4 className="font-display font-bold text-xl lg:text-2xl text-brand-dark leading-tight">
                    Ingredients
                  </h4>
                  <p className="text-base text-brand-dark leading-relaxed">
                    Quality malt, hand-selected hops, and pure mountain water.
                    Every ingredient earns its place in the tank.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <h4 className="font-display font-bold text-xl lg:text-2xl text-brand-dark leading-tight">
                    Process
                  </h4>
                  <p className="text-base text-brand-dark leading-relaxed">
                    We follow traditional methods with a modern eye. No cutting
                    corners, no rushing fermentation.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Button variant="outline-dark" href="/menu">
                Explore
              </Button>
              <ChevronLink label="View menu" href="/menu" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Tab pane content ─────────────────────────────────────────────────────────
function SpacePane() {
  return (
    <div className="flex flex-col lg:flex-row rounded-2xl border border-black/15 overflow-hidden">
      {/* Text */}
      <div className="flex flex-col justify-center gap-8 p-6 lg:p-12 lg:flex-1">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-semibold text-brand-dark uppercase tracking-wide">
            The Space
          </p>
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-3xl lg:text-5xl text-brand-dark leading-tight">
              Warm wood and steel
            </h3>
            <p className="text-base text-brand-dark leading-relaxed">
              The Boardroom is designed for comfort and conversation. High
              ceilings, natural light, and enough room to breathe. The brewing
              tanks are just around the corner. Stop by and see where the magic
              happens.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <Button variant="outline-dark" href="/visit">
            Discover
          </Button>
          <ChevronLink label="Plan your visit" href="/visit" />
        </div>
      </div>
      {/* Image */}
      <div className="relative h-72 lg:h-auto lg:flex-1">
        <Image
          src={aboutSpaceTab}
          alt="The Boardroom taproom interior"
          fill
          className="object-cover"
          unoptimized
        />
      </div>
    </div>
  );
}

function AtmospherePane() {
  return (
    <div className="flex items-center justify-center py-16 text-brand-dark/40 text-lg">
      Atmosphere content coming soon.
    </div>
  );
}

function EventsPane() {
  return (
    <div className="flex items-center justify-center py-16 text-brand-dark/40 text-lg">
      Events content coming soon.
    </div>
  );
}

// ─── Section: More than a taproom ─────────────────────────────────────────────
function MoreThanATaproom() {
  const tabs = [
    { label: "The Space", content: <SpacePane /> },
    { label: "Atmosphere", content: <AtmospherePane /> },
    { label: "Events", content: <EventsPane /> },
  ];

  return (
    <section className="bg-white px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 lg:gap-20">
        {/* Header + CTA row */}
        <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto text-center">
          <SectionHeader
            tagline="Experience"
            heading="More than a taproom"
            description="Walk in and you'll feel it. The wood, the light, the sound of people talking and laughing. This is where Susanville comes together."
          />
          <div className="flex items-center gap-6">
            <Button variant="outline-dark" href="/visit">
              Visit
            </Button>
            <ChevronLink label="Get directions" href="/visit" />
          </div>
        </div>
        {/* Tabs */}
        <Tabs tabs={tabs} />
      </div>
    </section>
  );
}

// ─── Section: CTA ─────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="bg-brand-dark px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 lg:gap-20 items-center">
        {/* Text */}
        <div className="flex flex-col items-center gap-6 max-w-2xl text-center text-white">
          <h2 className="font-display font-bold text-4xl lg:text-6xl leading-tight tracking-tight">
            Come grab a pint
          </h2>
          <p className="text-base lg:text-xl leading-relaxed text-white/90">
            We&apos;re open and waiting. Stop by The Boardroom and see why
            Susanville calls this home.
          </p>
          <div className="flex items-center gap-4">
            <Button variant="primary" href="/menu">
              Menu
            </Button>
            <Button variant="outline-light" href="/visit">
              Directions
            </Button>
          </div>
        </div>
        {/* Wide image */}
        <div className="relative w-full aspect-[16/9] lg:aspect-[1280/738] rounded-2xl overflow-hidden">
          <Image
            src={aboutCTA}
            alt="Lassen Ale Works beer selection"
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
export default function OurStoryPage() {
  return (
    <>
      <AboutHero />
      <Origins />
      <Craft />
      <MoreThanATaproom />
      <CTASection />
    </>
  );
}
