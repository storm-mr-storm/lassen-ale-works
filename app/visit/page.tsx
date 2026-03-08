import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import { MailIcon, PhoneIcon, LocationPinIcon } from "@/components/ui/icons";
import ContactForm from "./ContactForm";
import { visitHero } from "@/lib/images";

export const metadata: Metadata = {
  title: "Visit | Lassen Ale Works",
  description:
    "Stop by The Boardroom in Susanville. Cold beer, good food, and a seat at the bar with your name on it.",
};

// ─── Section: Hero ─────────────────────────────────────────────────────────────
function VisitHero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen px-5 lg:px-16 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={visitHero}
          alt="The Boardroom exterior sign at Lassen Ale Works"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl text-center text-white">
        <h1 className="font-display font-bold text-4xl lg:text-[84px] leading-[1.1] tracking-tight">
          Visit us in Susanville
        </h1>
        <p className="text-base lg:text-xl leading-relaxed">
          Stop by The Boardroom after your next adventure in the mountains.
          We&apos;re here with cold beer, good food, and a seat at the bar with
          your name on it.
        </p>
        <div className="flex items-center gap-4">
          <Button
            variant="primary"
            href="https://maps.google.com/?q=702+Johnstonville+Road,Susanville,CA+96130"
          >
            Directions
          </Button>
          <Button variant="outline-light" href="tel:+15305550123">
            Call ahead
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Contact Form ─────────────────────────────────────────────────────
// Dark charcoal: left = info, right = form
function ContactSection() {
  return (
    <section className="bg-brand-charcoal px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">
          {/* Left: info */}
          <div className="flex flex-col gap-8 lg:flex-1">
            <SectionHeader
              tagline="Get in touch"
              heading="Contact us"
              description="Reach out with questions, event inquiries, or just to say hello."
              align="left"
              light
            />
            <div className="flex flex-col gap-4">
              <a
                href="mailto:info@lassenaleworks.com"
                className="flex items-center gap-4 text-white hover:text-white/70 transition-colors group"
              >
                <MailIcon className="size-6 shrink-0 text-white/60 group-hover:text-white/40 transition-colors" />
                <span className="text-base underline">
                  info@lassenaleworks.com
                </span>
              </a>
              <a
                href="tel:+15305550123"
                className="flex items-center gap-4 text-white hover:text-white/70 transition-colors group"
              >
                <PhoneIcon className="size-6 shrink-0 text-white/60 group-hover:text-white/40 transition-colors" />
                <span className="text-base underline">(530) 555-0123</span>
              </a>
              <div className="flex items-start gap-4 text-white">
                <LocationPinIcon className="size-6 shrink-0 mt-0.5 text-white/60" />
                <span className="text-base">
                  702-000 Johnstonville Road, Susanville, CA 96130
                </span>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="w-full lg:flex-1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Location + Map ───────────────────────────────────────────────────
// White bg: left = contact details, right = info block, below = map embed
function LocationSection() {
  return (
    <section className="bg-white px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-16 lg:gap-20">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-start">
          {/* Left */}
          <div className="flex flex-col gap-6 lg:flex-1">
            <SectionHeader
              tagline="Reach out"
              heading="Contact us"
              description="Drop us a line and we'll get back to you soon."
              align="left"
            />
          </div>

          {/* Right: contact detail blocks */}
          <div className="flex flex-col gap-8 lg:w-[500px]">
            {/* Email */}
            <div className="flex items-start gap-4">
              <MailIcon className="size-6 shrink-0 mt-1 text-brand-dark/50" />
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-2xl text-brand-dark leading-tight">
                  Email
                </h3>
                <a
                  href="mailto:info@lassenaleworks.com"
                  className="text-base text-brand-dark underline leading-relaxed"
                >
                  info@lassenaleworks.com
                </a>
              </div>
            </div>
            {/* Phone */}
            <div className="flex items-start gap-4">
              <PhoneIcon className="size-6 shrink-0 mt-1 text-brand-dark/50" />
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-2xl text-brand-dark leading-tight">
                  Phone
                </h3>
                <a
                  href="tel:+15305550123"
                  className="text-base text-brand-dark underline leading-relaxed"
                >
                  (530) 555-0123
                </a>
              </div>
            </div>
            {/* Address */}
            <div className="flex items-start gap-4">
              <LocationPinIcon className="size-6 shrink-0 mt-1 text-brand-dark/50" />
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-2xl text-brand-dark leading-tight">
                  Address
                </h3>
                <p className="text-base text-brand-dark leading-relaxed">
                  702-000 Johnstonville Road
                  <br />
                  Susanville, CA 96130
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps embed */}
        <div className="w-full aspect-[16/9] lg:aspect-[1280/720] rounded-2xl overflow-hidden">
          <iframe
            title="Lassen Ale Works location map"
            src="https://maps.google.com/maps?q=702+Johnstonville+Road,Susanville,CA+96130&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function VisitPage() {
  return (
    <>
      <VisitHero />
      <ContactSection />
      <LocationSection />
    </>
  );
}
