import type { Metadata } from "next";
export function pageMeta(
  { title, description }: { title: string; description: string },
  image = "/images/guard.webp",
): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "CYFRA",
      title,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
