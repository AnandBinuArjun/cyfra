import Image from "next/image";
import Link from "next/link";

export interface CyfraLogoProps {
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function CyfraLogo({ size = "md", href = "/" }: CyfraLogoProps) {
  const content = (
    <span className={`lockup lockup-${size}`} aria-hidden="true">
      <span>
        <Image width="1024" height="1024" src="/images/cyfra-original.jpeg" alt="" />
      </span>
      <strong>CYFRA</strong>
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
