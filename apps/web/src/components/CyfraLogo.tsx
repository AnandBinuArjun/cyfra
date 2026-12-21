import Link from "next/link";

export interface CyfraLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
}

const SIZE_MAP = {
  sm: { img: "h-10 w-10", text: "text-lg" },
  md: { img: "h-12 w-12", text: "text-xl" },
  lg: { img: "h-16 w-16", text: "text-2xl" },
};

export function CyfraLogo({ size = "md", href = "/" }: CyfraLogoProps) {
  const dims = SIZE_MAP[size];

  const content = (
    <span className="inline-flex items-center gap-3 p-2">
      {/* Original supplied brand mark preserved without distortion; clear space >= 1/4 symbol width */}
      <img
        src="/images/cyfra-original.jpeg"
        alt="CYFRA interlocking hexagonal emblem and wordmark"
        className={`${dims.img} shrink-0 object-contain brightness-[1.03] contrast-[1.08] mix-blend-multiply`}
      />
      <span className="sr-only">CYFRA — Engineering Digital Resilience</span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1755B8]"
      aria-label="CYFRA Home"
    >
      {content}
    </Link>
  );
}
