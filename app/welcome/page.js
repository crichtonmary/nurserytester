import PageHero from "../components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Headmaster's Welcome | St Mark's Hall Nursery School",
};

export default function WelcomePage() {
  return (
    <>
      <PageHero
        eyebrow="From the Headmaster"
        title="A Warm Welcome"
        blurb="Christopher McMinn on why the earliest years of school should be full of play, curiosity and confidence."
      />

      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="rounded-3xl bg-white border border-cream-dark p-8 sm:p-12 shadow-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-sage/20 grid place-items-center font-heading font-bold text-sage-dark text-lg shrink-0">
              CM
            </div>
            <div>
              <p className="font-heading font-bold text-ink text-lg">
                Christopher McMinn
              </p>
              <p className="text-ink-soft text-sm font-semibold">Headmaster</p>
            </div>
          </div>

          <div className="space-y-5 text-ink leading-relaxed text-[1.05rem]">
            <p>I am delighted to introduce myself as the Head of St Mark&rsquo;s Hall Nursery School.</p>
            <p>
              The benefits of a high-quality nursery education are
              well-documented and help to form the foundations for a happy
              and fulfilling school life. Each child is unique and should
              be given time and encouragement to grow and learn at their
              own pace, joining activities when they are ready to do so.
            </p>
            <p>
              We provide a caring and stimulating environment for all
              children; recognising the importance of staff, parents/carers
              and children working in partnership to ensure the best
              possible start for children. St Mark&rsquo;s Hall values its
              children equally and strives to build on their strengths and
              overcome any limitations.
            </p>
            <p>
              The concept of learning through play is often underestimated
              &ndash; personal fulfilment, a positive self-belief, and
              academic achievement are, I believe, a natural progression
              from play, and there is no better way to learn than through
              enjoyment and fun. Children at the school are encouraged to
              be inquisitive, creative and free-spirited, yet respectful to
              the world and others around them through their manners and
              behaviour.
            </p>
            <p>
              Children spend many years in formal education. It is only
              right, therefore, that their first experience of schooling
              is one where they can explore and thrive.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-cream-dark flex flex-wrap gap-4">
            <Link
              href="/values"
              className="rounded-full bg-sage/15 text-sage-dark font-bold text-sm px-5 py-2.5 hover:bg-sage/25 transition-colors"
            >
              Explore our Values & Aims &rarr;
            </Link>
            <Link
              href="/contact"
              className="rounded-full bg-coral text-white font-bold text-sm px-5 py-2.5 hover:bg-coral-dark transition-colors"
            >
              Book a Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
