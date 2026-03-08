import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import ChevronLink from "@/components/ui/ChevronLink";
import { beers, Beer } from "@/lib/data";

function BeerCard({ beer, featured = false }: { beer: Beer; featured?: boolean }) {
  if (featured) {
    // Wide card: text left, image right (desktop) / stacked (mobile)
    return (
      <div className="flex flex-col lg:flex-row rounded-2xl border border-white/20 overflow-hidden">
        {/* Text */}
        <div className="flex flex-col justify-center gap-6 p-6 lg:w-1/2">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-white">{beer.style}</p>
            <div className="flex flex-col gap-2">
              <h3 className="font-display font-bold text-2xl lg:text-3xl text-white leading-tight">
                {beer.name}
              </h3>
              <p className="text-base text-white leading-relaxed">{beer.description}</p>
            </div>
          </div>
          <ChevronLink label="More on tap" href="/menu" light />
        </div>
        {/* Image */}
        <div className="relative h-64 lg:h-auto lg:flex-1">
          <Image
            src={beer.image}
            alt={beer.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>
    );
  }

  // Standard card: text top, image bottom
  return (
    <div className="flex flex-col rounded-2xl border border-white/20 overflow-hidden">
      {/* Text */}
      <div className="flex flex-col gap-5 p-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-white">{beer.style}</p>
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-bold text-2xl text-white leading-tight">
              {beer.name}
            </h3>
            <p className="text-base text-white leading-relaxed">{beer.description}</p>
          </div>
        </div>
        <ChevronLink label="More on tap" href="/menu" light />
      </div>
      {/* Image */}
      <div className="relative h-48 lg:flex-1">
        <Image
          src={beer.image}
          alt={beer.name}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
    </div>
  );
}

export default function FeaturedBrews() {
  const [featured, ...rest] = beers;

  return (
    <section className="bg-brand-charcoal px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 lg:gap-20">
        <SectionHeader
          tagline="beers"
          heading="featured brews"
          description="Small batches, simple truth."
          light
        />

        <div className="flex flex-col gap-8">
          {/* Desktop: featured (wide) + two smaller side-by-side */}
          {/* Mobile: all stacked */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Featured wide card */}
            <div className="lg:w-[55%]">
              <BeerCard beer={featured} featured />
            </div>
            {/* Two smaller cards */}
            <div className="flex flex-col gap-8 lg:flex-1">
              {rest.map((beer) => (
                <BeerCard key={beer.name} beer={beer} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
