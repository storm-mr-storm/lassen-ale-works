import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import ChevronLink from "@/components/ui/ChevronLink";
import { CalendarIcon, LocationPinIcon } from "@/components/ui/icons";
import { events, Event } from "@/lib/data";

function EventCard({ event }: { event: Event }) {
  return (
    <div className="flex flex-col rounded-2xl border border-black/15 overflow-hidden bg-white">
      {/* Image + tag badge */}
      <div className="relative h-[277px]">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute top-4 right-4">
          <span className="bg-white/0 border border-black/15 rounded-md px-2.5 py-1 text-xs font-semibold text-brand-dark">
            {event.tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 p-6">
        {/* Date + location row */}
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-2 text-sm text-brand-dark">
            <CalendarIcon className="size-5 shrink-0" />
            {event.date}
          </span>
          <span className="flex items-center gap-2 text-sm text-brand-dark">
            <LocationPinIcon className="size-5 shrink-0" />
            {event.location}
          </span>
        </div>

        {/* Title + description */}
        <div className="flex flex-col gap-2">
          <h3 className="font-display font-bold text-2xl lg:text-3xl text-brand-dark leading-tight">
            {event.title}
          </h3>
          <p className="text-base text-brand-dark leading-relaxed">{event.description}</p>
        </div>

        <div className="pt-2">
          <ChevronLink label={event.ctaLabel} href="/events" />
        </div>
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <section className="bg-white px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 lg:gap-20">
        {/* Title row — desktop has "See what's happening" button aligned right */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <SectionHeader
              tagline="live"
              heading="events"
              description="Live music, trivia, and gatherings that fill the room with noise and laughter."
              align="left"
            />
          </div>
          <div className="lg:shrink-0">
            <Button variant="outline-dark" href="/events">
              See what&apos;s happening
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {events.map((event) => (
            <EventCard key={event.title} event={event} />
          ))}
        </div>

        {/* Mobile-only "see all" button */}
        <div className="lg:hidden">
          <Button variant="outline-dark" href="/events">
            See what&apos;s happening
          </Button>
        </div>
      </div>
    </section>
  );
}
