import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import ChevronLink from "@/components/ui/ChevronLink";
import { foods, Food } from "@/lib/data";

function FoodCard({ food }: { food: Food }) {
  return (
    <div className="flex flex-col rounded-2xl border border-black/15 overflow-hidden bg-white">
      {/* Text */}
      <div className="flex flex-col gap-5 p-6 lg:p-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-brand-dark">{food.category}</p>
          <div className="flex flex-col gap-3 lg:gap-4">
            <h3 className="font-display font-bold text-2xl lg:text-4xl text-brand-dark leading-tight">
              {food.name}
            </h3>
            <p className="text-base text-brand-dark leading-relaxed">{food.description}</p>
          </div>
        </div>
        <ChevronLink label="View menu" href="/menu" />
      </div>
      {/* Image */}
      <div className="relative h-56">
        <Image
          src={food.image}
          alt={food.name}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
    </div>
  );
}

export default function FromTheKitchen() {
  return (
    <section className="bg-white px-5 lg:px-16 py-16 lg:py-28">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 lg:gap-20">
        <SectionHeader
          tagline="food"
          heading="from the kitchen"
          description="Hand tossed pizza, crisp wings, stacked sandwiches made to share."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {foods.map((food) => (
            <FoodCard key={food.category} food={food} />
          ))}
        </div>
      </div>
    </section>
  );
}
