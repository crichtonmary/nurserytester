import PageHero from "../components/PageHero";
import Link from "next/link";

export const metadata = {
  title: "Values & Aims | St Mark's Hall Nursery School",
};

const pillars = [
  {
    title: "Play & Structure",
    color: "bg-coral",
    text: "Pupils are encouraged to fulfil their full potential through a balance of play and structured learning, actively involved in every experience.",
  },
  {
    title: "A Rich Curriculum",
    color: "bg-sun",
    text: "Yoga, dance, drama, creative art and exercise sit alongside a Montessori-blended curriculum that nurtures independent thinking and early years foundation skills.",
  },
  {
    title: "Confidence & Empathy",
    color: "bg-sage",
    text: "Children build awareness of their environment, empathy for others, social ability and confidence &mdash; skills that last well beyond nursery.",
  },
];

export default function ValuesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Philosophy"
        title="Values & Aims"
        blurb="Creating a nurturing, inspiring learning environment where every child feels safe, secure, and free to explore."
      />

      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl bg-white border border-cream-dark p-7"
            >
              <span
                className={`inline-block w-3 h-3 rounded-full ${p.color} mb-4`}
              />
              <h3 className="font-heading font-bold text-lg text-ink mb-2">
                {p.title}
              </h3>
              <p className="text-ink-soft text-sm leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-5 text-ink leading-relaxed">
            <h2 className="font-heading font-bold text-2xl text-ink">
              Our Approach
            </h2>
            <p>
              With initial emphasis on the development of personal and
              emotional skills, the school builds on each child&rsquo;s
              strengths through the curriculum and the range of additional
              groups and classes within the school day. The importance of
              exercise and the Arts should never be underestimated or take
              second place to academia.
            </p>
            <p>
              Each child is allocated a Key Person who will spend time with
              them each day with a special programme tailor-made to each
              child&rsquo;s individual learning path. We report to parents
              regularly and operate an open-door policy for parents.
            </p>
          </div>

          <div className="space-y-5 text-ink leading-relaxed">
            <h2 className="font-heading font-bold text-2xl text-ink">
              Our Team
            </h2>
            <p>
              Team members are the school&rsquo;s most valuable asset and
              are carefully chosen for their qualifications and their love
              of educating children of this age group.
            </p>
            <p>
              With a range of qualifications, backgrounds and specialities,
              we ensure that the team reflects the value of diversity. The
              school maintains a higher than average teacher-to-pupil
              ratio.
            </p>
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-sage/12 border border-sage/20 p-8 sm:p-10">
          <h2 className="font-heading font-bold text-2xl text-ink mb-4">
            Parents
          </h2>
          <p className="text-ink leading-relaxed mb-4">
            Parents form a vital part of the school community and as such
            are asked to join us from time to time to read stories, talk
            about their hobbies and interests or share religious festivals.
          </p>
          <p className="text-ink leading-relaxed">
            All parents automatically become members of the school&rsquo;s
            Parent Association whose representatives organise regular
            coffee mornings and a range of social events for parents and
            children, including the school&rsquo;s Sports Day and our
            annual Nativity Play.
          </p>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/admissions"
            className="rounded-full bg-coral text-white font-bold text-sm px-6 py-3 hover:bg-coral-dark transition-colors"
          >
            See how Admissions works &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
