import { ChevronRightIcon } from "./icons";

interface ChevronLinkProps {
  label: string;
  href?: string;
  light?: boolean;
}

export default function ChevronLink({ label, href = "#", light = false }: ChevronLinkProps) {
  const color = light ? "text-white" : "text-brand-dark";
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-1 font-medium text-base leading-relaxed hover:underline ${color}`}
    >
      {label}
      <ChevronRightIcon className="size-5" />
    </a>
  );
}
