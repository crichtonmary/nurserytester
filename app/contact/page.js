import PageHero from "../components/PageHero";

export const metadata = {
  title: "Contact Us | St Mark's Hall Nursery School",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We'd Love to Hear From You"
        title="Contact Us"
        blurb="Call, email, or send an enquiry below to arrange a tour of St Mark's Hall."
      />

      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-2 gap-10">
        <div className="rounded-3xl bg-white border border-cream-dark p-8 sm:p-10">
          <h2 className="font-heading font-bold text-xl text-ink mb-6">
            Send an Enquiry
          </h2>
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-ink-soft mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Jane Smith"
                className="w-full rounded-xl border border-cream-dark bg-cream/40 px-4 py-2.5 text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-coral/40"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink-soft mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="jane@example.com"
                className="w-full rounded-xl border border-cream-dark bg-cream/40 px-4 py-2.5 text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-coral/40"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink-soft mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us a little about your child and what you'd like to know..."
                className="w-full rounded-xl border border-cream-dark bg-cream/40 px-4 py-2.5 text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-coral/40"
              />
            </div>
            <button
              type="button"
              className="w-full rounded-full bg-coral hover:bg-coral-dark transition-colors text-white font-bold py-3"
            >
              Send Enquiry
            </button>
            <p className="text-xs text-ink-soft/70 text-center">
              Demo form &mdash; not connected. In a live build this would
              email the nursery directly or save to a simple inbox.
            </p>
          </form>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl bg-sage/12 border border-sage/25 p-8">
            <h3 className="font-heading font-bold text-lg text-ink mb-4">
              Visit Us
            </h3>
            <p className="text-ink leading-relaxed">
              St Mark&rsquo;s Hall Nursery School
              <br />
              St Mark&rsquo;s Church, St Mark&rsquo;s Square
              <br />
              Regent&rsquo;s Park Road, London NW1 7TN
            </p>
          </div>

          <div className="rounded-3xl bg-sun/12 border border-sun/25 p-8">
            <h3 className="font-heading font-bold text-lg text-ink mb-4">
              Call or Email
            </h3>
            <p className="text-ink leading-relaxed">
              <a href="tel:02074830340" className="hover:text-coral-dark font-semibold">
                020 7483 0340
              </a>
              <br />
              <a
                href="mailto:enquiries@stmarkshall.co.uk"
                className="hover:text-coral-dark font-semibold"
              >
                enquiries@stmarkshall.co.uk
              </a>
            </p>
          </div>

          <div className="rounded-3xl bg-coral/10 border border-coral/25 p-8">
            <h3 className="font-heading font-bold text-lg text-ink mb-2">
              Office Hours
            </h3>
            <p className="text-ink-soft leading-relaxed">
              Monday &ndash; Friday, 8:30am &ndash; 5:30pm
              <br />
              Tours by appointment
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
