import Image from "next/image";
import Link from "next/link";
import { brochures, whatsappHref } from "@/data/site";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ArrowUpRight, Download, WhatsApp } from "@/components/Icons";

export const metadata = {
  title: "Brochures",
  description: "Download Cape Decor brochures for uPVC & Aluminium System Doors & Windows, Window Blinds and Printed Wallpapers.",
};

const items = [
  {
    // Other pages link to #aluminium / #upvc / #blinds / #wallpapers, so keep those anchors.
    id: "doors-windows",
    anchors: ["aluminium", "upvc"],
    brochure: brochures.doorsWindows,
    eyebrow: "Doors & Windows",
    title: (
      <>
        uPVC &amp; Aluminium <em className="text-accent">System Doors &amp; Windows</em>
      </>
    ),
    text: "Fixed, casement, French, sliding, top hung and tilt 'n' turn systems — with full technical specifications for every series.",
    img: "/products/home-villa.jpg",
    alt: "Modern home with aluminium system doors and windows",
    products: "/products#aluminium",
  },
  {
    id: "blinds-wallpapers",
    anchors: ["blinds", "wallpapers"],
    brochure: brochures.blindsWallpapers,
    eyebrow: "Blinds & Walls",
    title: (
      <>
        Window Blinds &amp; <em className="text-accent">Printed Wallpapers</em>
      </>
    ),
    text: "Our complete range of window blinds, mosquito mesh, strip curtains and customised printed wallpapers in one brochure.",
    img: "/products/home/brochure-blinds.webp",
    alt: "Patterned Roman blind in a kitchen",
    products: "/products#blinds",
  },
];

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        image="/products/Roman7.jpg"
        crumbs={[{ label: "Brochures" }]}
        eyebrow="Downloads"
        title={<>Our <em>brochures</em></>}
        intro="Everything we make, in two brochures. Tap one to open the PDF."
      />

      <section className="container-x space-y-8 py-16 md:py-24">
        {items.map((it, i) => (
          <Reveal key={it.id} id={it.id} delay={i * 100} className="scroll-mt-28">
            {it.anchors.map((a) => (
              <span key={a} id={a} className="block scroll-mt-28" />
            ))}
            <article className={`grid overflow-hidden rounded-[1.75rem] bg-plum text-white md:grid-cols-[1fr_1.2fr] ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative min-h-64">
                <Image src={it.img} alt={it.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7 md:p-12">
                <p className="eyebrow text-brand-light!">{it.eyebrow}</p>
                <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">{it.title}</h2>
                <p className="mt-4 max-w-md leading-relaxed text-white/70">{it.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={it.brochure.href} target="_blank" rel="noreferrer" className="btn btn-primary">
                    <Download width={17} height={17} /> Download brochure
                  </a>
                  <Link href={it.products} className="btn btn-ghost-light">
                    View products <ArrowUpRight width={16} height={16} />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-brand-soft/60 p-7 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="font-display text-3xl font-light text-ink">
                Need swatches or <em className="text-brand">prices?</em>
              </h2>
              <p className="mt-2 text-ink-soft">We&apos;ll send fabric swatches, designs and a quote on WhatsApp.</p>
            </div>
            <a
              href={whatsappHref("Hello Cape Decor, please share swatches, designs and prices.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary shrink-0"
            >
              <WhatsApp width={18} height={18} /> Ask on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
