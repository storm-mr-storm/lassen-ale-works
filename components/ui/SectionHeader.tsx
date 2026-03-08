interface SectionHeaderProps {
  tagline: string;
  heading: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean; // true = white text (dark bg), false = dark text (light bg)
}

export default function SectionHeader({
  tagline,
  heading,
  description,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  const textColor = light ? "text-white" : "text-brand-dark";
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 lg:gap-4 ${alignClass}`}>
      <span className={`text-sm font-semibold uppercase tracking-wide ${textColor}`}>
        {tagline}
      </span>
      <div className={`flex flex-col gap-4 lg:gap-6 ${alignClass} w-full`}>
        <h2
          className={`font-display font-bold text-4xl lg:text-6xl leading-tight tracking-tight w-full ${textColor}`}
        >
          {heading}
        </h2>
        {description && (
          <p className={`text-base lg:text-lg leading-relaxed w-full ${textColor}`}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
