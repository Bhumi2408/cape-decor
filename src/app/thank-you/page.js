import Link from "next/link";
import { company, telHref, whatsappHref } from "@/data/site";
import { Blinds } from "@/components/effects";
import { Check, Phone, WhatsApp } from "@/components/Icons";

export const metadata = {
  title: "Thank You",
  description: "Thank you for contacting Cape Decor. Our team will get back to you shortly.",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="slats-light relative isolate flex min-h-[75vh] items-center overflow-hidden bg-plum-deep text-white">
      <Blinds count={12} color="var(--color-plum)" />
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-light/15 blur-3xl" />
      <div className="container-x relative z-10 py-24 text-center">
        <span className="rise mx-auto grid size-20 place-items-center rounded-full bg-brand-light text-plum-deep" style={{ animationDelay: "400ms" }}>
          <Check width={38} height={38} />
        </span>
        <h1 className="rise mt-8 font-display text-4xl font-light md:text-6xl" style={{ animationDelay: "550ms" }}>
          Thank you — <em className="text-accent">we&apos;ve got it.</em>
        </h1>
        <p className="rise mx-auto mt-5 max-w-lg text-lg text-white/65" style={{ animationDelay: "700ms" }}>
          Your enquiry has reached the Cape Decor team. We usually reply within a few hours. Need us sooner? Call or WhatsApp us.
        </p>
        <div className="rise mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: "850ms" }}>
          <a href={telHref(company.phones[0])} className="btn btn-primary">
            <Phone width={17} height={17} /> {company.phones[0]}
          </a>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn btn-ghost-light">
            <WhatsApp width={17} height={17} /> {company.whatsappDisplay}
          </a>
        </div>
        <div className="rise mt-6 flex justify-center gap-6 text-sm" style={{ animationDelay: "1000ms" }}>
          <Link href="/" className="text-white/70 underline-offset-4 hover:text-white hover:underline">Back home</Link>
          <Link href="/products" className="text-white/70 underline-offset-4 hover:text-white hover:underline">Explore products</Link>
        </div>
      </div>
    </section>
  );
}
