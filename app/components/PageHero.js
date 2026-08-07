export default function PageHero({ eyebrow, title, blurb }) {
  return (
    <section className="bg-cream-dark/60 border-b border-cream-dark">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20 text-center">
        {eyebrow && (
          <span className="inline-block rounded-full bg-sage/15 text-sage-dark text-xs font-bold tracking-wide uppercase px-4 py-1.5 mb-5">
            {eyebrow}
          </span>
        )}
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-ink mb-4">
          {title}
        </h1>
        {blurb && (
          <p className="text-ink-soft text-lg leading-relaxed max-w-2xl mx-auto">
            {blurb}
          </p>
        )}
      </div>
    </section>
  );
}
