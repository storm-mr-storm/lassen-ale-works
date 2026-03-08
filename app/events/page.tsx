import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ChevronLink from "@/components/ui/ChevronLink";
import SectionHeader from "@/components/ui/SectionHeader";
import { events } from "@/lib/data";
import { eventsHero } from "@/lib/images";

export const metadata: Metadata = {
  title: "Events | Lassen Ale Works",
  description:
    "Live music, trivia nights, and community gatherings at The Boardroom. Join us for an evening worth remembering.",
};

// ─── Section: Hero ─────────────────────────────────────────────────────────────
function EventsHero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen px-5 lg:px-16 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={eventsHero}
          alt="Events at The Boardroom"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl text-center text-white">
        <h1 className="font-display font-bold text-4xl lg:text-[84px] leading-[1.1] tracking-tight">
          Events at The Boardroom
        </h1>
        <p className="text-base lg:text-xl leading-relaxed">
          Live music, trivia nights, and community gatherings happen here. Join
          us for an evening worth remembering.
        </p>
        <div className="flex items-center gap-4">
          <Button variant="primary" href="#upcoming">
            See what&apos;s happening
          </Button>
          <Button variant="outline-light" href="/visit">
            Get directions
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Upcoming Events ──────────────────────────────────────────────────
function UpcomingEvents() {
  return (
    <section
      id="upcoming"
      className="bg-brand-charcoal px-5 lg:px-16 py-16 lg:py-28"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col gap-16 lg:gap-20 items-center">
        {/* Section header */}
        <SectionHeader
          tagline="Upcoming"
          heading="What's happening at The Boardroom"
          description="Music, trivia, and good company every week"
          light
        />

        {/* Event cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
          {events.map((event) => (
            <article
              key={event.title}
              className="flex flex-col rounded-2xl border border-white/20 overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full shrink-0">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              {/* Content */}
              <div className="flex flex-col gap-6 p-6 flex-1">
                <div className="flex flex-col gap-4">
                  {/* Tag + date */}
                  <div className="flex items-center gap-4">
                    <span className="border border-white/20 rounded-md px-2.5 py-1 text-sm font-semibold text-white capitalize">
                      {event.tag}
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {event.date}
                    </span>
                  </div>
                  {/* Title + description */}
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-bold text-2xl lg:text-3xl text-white leading-tight">
                      {event.title}
                    </h3>
                    <p className="text-base text-white/80 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
                <ChevronLink label="Learn more" href="/events" light />
              </div>
            </article>
          ))}
        </div>

        {/* View all CTA */}
        <Button variant="outline-light" href="/events">
          View all
        </Button>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function EventsPage() {
  return (
    <>
      <EventsHero />
      <UpcomingEvents />
    </>
  );
}
