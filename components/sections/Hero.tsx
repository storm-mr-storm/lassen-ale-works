import Image from "next/image";
import Button from "@/components/ui/Button";
import { heroBackground } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen px-5 lg:px-16 overflow-hidden">
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <Image
          src={heroBackground}
          alt="Lassen Ale Works taproom"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl text-center text-white">
        <h1 className="font-display font-bold text-4xl lg:text-[84px] leading-[1.1] tracking-tight">
          Craft Beer, Artisan Kitchen, Live Events, Great Times!
        </h1>
        <p className="text-base lg:text-xl leading-relaxed">
          Susanville Brewed, Bottled, &amp; Canned
        </p>
        <div className="flex items-center gap-4">
          <Button variant="primary" href="/menu">
            What&apos;s on tap
          </Button>
          <Button variant="outline-light" href="/visit">
            Get directions
          </Button>
        </div>
      </div>
    </section>
  );
}
