import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CORE_PRODUCTS } from "@/lib/products-catalog";
import { workflows } from "@/lib/workflows";
import { Walkthrough } from "@/components/Walkthrough";
import { pageMeta } from "@/lib/page-meta";

type Props = { params: Promise<{ slug: string }> };
async function product({ params }: Props) {
  const { slug } = await params;
  return CORE_PRODUCTS.find((p) => p.id === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await product(props);
  return pageMeta(
    { title: p.name + " | CYFRA", description: p.description },
    p.image,
  );
}
export default async function Details(props: Props) {
  const p = await product(props);
  return (
    <>
      <div className="frame product-intro">
        <div>
          <Link className="more" href="/products">
            ← All products
          </Link>
          <p className="kicker">CYFRA Technologies · Project preview</p>
          <h1>{p.name}</h1>
          <p className="deck">{p.description}</p>
          <div className="actions">
            <Link href={"/contact?product=" + p.id}>Discuss {p.name} ↗</Link>
          </div>
        </div>
        <Image
          alt={p.name + " project artwork"}
          width={520}
          height={350}
          src={p.image}
        />
      </div>
      <section className="showcase">
        <div className="frame example">
          <Walkthrough id={p.id} name={p.name} steps={workflows[p.id]!} />
        </div>
      </section>
      <section className="frame example">
        <div>
          <p className="kicker">Before a pilot</p>
          <h2>What would success look like?</h2>
        </div>
        <div>
          <p>
            Bring a sample workflow, the systems you use and how you would
            measure success. Leave out customer data.
          </p>
          <p>
            This is an illustrative preview. Confirm availability, deployment
            options and integration support with our team.
          </p>
          <Link className="more" href="/trust">
            Visit the Trust Centre →
          </Link>
        </div>
      </section>
    </>
  );
}
