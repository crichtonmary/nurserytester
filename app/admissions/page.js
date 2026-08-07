import PageHero from "../components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Admissions | St Mark's Hall Nursery School",
};

const steps = [
  {
    n: "1",
    title: "Tour & Interview",
    text: "Applications to join the waiting list are accepted from birth, following a parental tour of the school and interview with the Head and Classroom Manager.",
  },
  {
    n: "2",
    title: "Offer & Deposit",
    text: "Spaces are allocated and offers made following this meeting. Children are not made to undergo any form of assessment for entry. A registration fee is payable for the waiting list, and where a firm offer is made, a contract is signed and a deposit required.",
  },
  {
    n: "3",
    title: "Guaranteed Place",
    text: "Once the deposit is received, a place is guaranteed. Children attend for either a two or three-year programme; we do not, as a rule, accept children for a lesser period.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Joining St Mark's Hall"
        title="Admissions"
        blurb="A simple, personal process &mdash; from your first tour to a guaranteed place."
      />

      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="space-y-6 mb-16">
          {steps.map((s) => (
            <div
              key={s.n}
              className="flex gap-6 rounded-3xl bg-white border border-cream-dark p-7"
            >
              <span className="shrink-0 w-11 h-11 rounded-full bg-coral text-white font-heading font-bold grid place-items-center">
                {s.n}
              </span>
              <div>
                <h3 className="font-heading font-bold text-lg text-ink mb-1.5">
                  {s.title}
                </h3>
                <p className="text-ink-soft leading-relaxed">{s.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-sun/12 border border-sun/25 p-8">
            <h3 className="font-heading font-bold text-lg text-ink mb-2">
              Starting Age
            </h3>
            <p className="text-ink-soft leading-relaxed">
              Children commence from the age of two, with either morning or
              afternoon sessions available, as well as full-time places
              from the age of three.
            </p>
          </div>
          <div className="rounded-3xl bg-sage/12 border border-sage/25 p-8">
            <h3 className="font-heading font-bold text-lg text-ink mb-2">
              Leaving Age
            </h3>
            <p className="text-ink-soft leading-relaxed">
              Children can remain with us until the age of five, giving a
              settled, consistent foundation across their earliest years.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-ink text-cream px-8 py-12 text-center">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl mb-3">
            Ready to join the waiting list?
          </h2>
          <p className="text-cream/70 max-w-lg mx-auto mb-7">
            Get in touch to arrange a tour &mdash; we&rsquo;d love to show
            you around.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-coral hover:bg-coral-dark transition-colors text-white font-bold px-7 py-3.5"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
