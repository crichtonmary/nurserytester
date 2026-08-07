import Link from "next/link";

const links = [
  {
    href: "/welcome",
    label: "Headmaster's Welcome",
    blurb: "Meet Christopher McMinn and his approach to early years education.",
    color: "bg-coral",
  },
  {
    href: "/values",
    label: "Values & Aims",
    blurb: "How play, structure and Montessori thinking come together.",
    color: "bg-sage",
  },
  {
    href: "/admissions",
    label: "Admissions",
    blurb: "How the waiting list, tours and offers work, from age two.",
    color: "bg-sun",
  },
  {
    href: "/contact",
    label: "Contact Us",
    blurb: "Book a tour or ask a question — we'd love to hear from you.",
    color: "bg-coral-dark",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sun/20 blob" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-sage/15 blob" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block rounded-full bg-coral/10 text-coral-dark text-xs font-bold tracking-wide uppercase px-4 py-1.5 mb-6">
              Primrose Hill, London
            </span>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.08] mb-6">
              Where curious minds
              <span className="text-coral"> start to grow</span>
            </h1>
            <p className="text-ink-soft text-lg leading-relaxed mb-8 max-w-lg">
              Set in beautiful spacious grounds in the heart of Primrose
              Hill, St Mark&rsquo;s Hall brings an exciting, fresh approach
              to nursery education &mdash; blending long-trusted teaching
              methods with the best modern thinking.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-coral hover:bg-coral-dark transition-colors text-white font-bold px-7 py-3.5 shadow-sm"
              >
                Book a Visit
              </Link>
              <Link
                href="/welcome"
                className="rounded-full border-2 border-ink/10 hover:border-coral text-ink font-bold px-7 py-3.5 transition-colors"
              >
                Meet the Headmaster
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-[2.5rem] bg-gradient-to-br from-sage/25 via-sun/20 to-coral/20 border-4 border-white shadow-xl grid place-items-center text-center p-8">
              <div>
                <p className="font-heading text-2xl font-bold text-ink mb-2">
                  &ldquo;Your guidance, love and care for our daughter has
                  been so appreciated&rdquo;
                </p>
                <p className="text-ink-soft text-sm font-semibold uppercase tracking-wide">
                  &mdash; A St Mark&rsquo;s Hall Parent
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Headmaster intro strip */}
      <section className="bg-white border-y border-cream-dark">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-16 grid sm:grid-cols-[auto_1fr] gap-8 items-start">
          <div className="w-20 h-20 rounded-full bg-sage/20 grid place-items-center font-heading font-bold text-sage-dark text-xl shrink-0">
            CM
          </div>
          <div>
            <p className="text-ink text-lg leading-relaxed mb-4">
              &ldquo;I am delighted to introduce myself as the Head of St
              Mark&rsquo;s Hall Nursery School. Each child is unique and
              should be given time and encouragement to learn at their own
              pace. We provide a caring and stimulating environment for all
              children.&rdquo;
            </p>
            <p className="font-heading font-bold text-ink">
              Christopher McMinn
              <span className="block text-sm font-body font-semibold text-ink-soft">
                Headmaster
              </span>
            </p>
            <Link
              href="/welcome"
              className="inline-block mt-4 text-coral-dark font-bold text-sm hover:underline"
            >
              Read the full welcome &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Link cards */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl text-ink mb-3">
            Find out more
          </h2>
          <p className="text-ink-soft max-w-xl mx-auto">
            Everything you need to know about life, learning and joining
            St Mark&rsquo;s Hall.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group rounded-3xl bg-white border border-cream-dark p-7 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <span
                className={`inline-grid place-items-center w-11 h-11 rounded-2xl ${l.color} text-white font-heading font-bold mb-4`}
              >
                {l.label.charAt(0)}
              </span>
              <h3 className="font-heading font-bold text-xl text-ink mb-2 group-hover:text-coral-dark transition-colors">
                {l.label}
              </h3>
              <p className="text-ink-soft text-sm leading-relaxed">
                {l.blurb}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pb-24">
        <div className="rounded-[2.5rem] bg-sage/12 border border-sage/20 px-8 py-14 text-center">
          <h2 className="font-heading font-extrabold text-3xl text-ink mb-4">
            Come and see us for yourself
          </h2>
          <p className="text-ink-soft max-w-xl mx-auto mb-8">
            The best way to get a feel for St Mark&rsquo;s Hall is to visit.
            Call us on 020 7483 0340 or send an enquiry and we&rsquo;ll be
            in touch.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-coral hover:bg-coral-dark transition-colors text-white font-bold px-8 py-3.5 shadow-sm"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
