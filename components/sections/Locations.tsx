import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { locationMap } from "@/lib/images";

export default function Locations() {
  return (
    <section className="bg-brand-dark px-5 lg:px-16 py-16 lg:py-28 text-white">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 lg:gap-20">
        <SectionHeader
          tagline="visit"
          heading="locations"
          description="Find us at the foot of the hills. Easy to find, hard to leave."
          align="left"
          light
        />

        {/* Content: info tabs (left) + map image (right) */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Info */}
          <div className="flex flex-col gap-10 lg:max-w-[480px]">
            {/* The Boardroom — active tab (left white border) */}
            <div className="border-l-2 border-white pl-8 flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <h3 className="font-display font-bold text-xl lg:text-3xl leading-tight">
                  the boardroom
                </h3>
                <p className="text-base leading-relaxed text-white/80">
                  702-000 Johnstonville Road<br />Susanville CA 96130
                </p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-base hover:underline"
              >
                get directions
              </a>
            </div>

            {/* Hours */}
            <div className="pl-8 flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <h3 className="font-display font-bold text-xl lg:text-3xl leading-tight">
                  hours
                </h3>
                <p className="text-base leading-relaxed text-white/80">
                  Mon–Thu 11am–9pm<br />
                  Fri–Sat 11am–11pm<br />
                  Sun 11am–8pm
                </p>
              </div>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-base hover:underline"
              >
                map
              </a>
            </div>
          </div>

          {/* Map image */}
          <div className="relative aspect-[3/2] lg:flex-1 rounded-2xl overflow-hidden">
            <Image
              src={locationMap}
              alt="Lassen Ale Works location map"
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
