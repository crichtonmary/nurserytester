import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-coral text-white text-sm font-heading font-bold blob">
              SM
            </span>
            <span className="font-heading font-bold text-lg">
              St Mark&rsquo;s Hall
            </span>
          </div>
          <p className="text-sm text-cream/70 leading-relaxed">
            A nurturing, playful nursery school in the heart of Primrose
            Hill &mdash; blending long-trusted teaching methods with fresh
            modern thinking.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-sun mb-4 text-sm tracking-wide uppercase">
            Explore
          </h3>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/welcome" className="hover:text-white">Headmaster&rsquo;s Welcome</Link></li>
            <li><Link href="/values" className="hover:text-white">Values & Aims</Link></li>
            <li><Link href="/admissions" className="hover:text-white">Admissions</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-sun mb-4 text-sm tracking-wide uppercase">
            Get in touch
          </h3>
          <ul className="space-y-2 text-sm text-cream/80 leading-relaxed">
            <li>St Mark&rsquo;s Hall Nursery School</li>
            <li>St Mark&rsquo;s Church, St Mark&rsquo;s Square</li>
            <li>Regent&rsquo;s Park Road, London NW1 7TN</li>
            <li className="pt-2">
              <a href="tel:02074830340" className="hover:text-white">020 7483 0340</a>
            </li>
            <li>
              <a href="mailto:enquiries@stmarkshall.co.uk" className="hover:text-white">
                enquiries@stmarkshall.co.uk
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 text-xs text-cream/50 flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} St Mark&rsquo;s Hall Ltd. Company Reg. 10632650</span>
          <span>Design concept &mdash; practice redesign, not affiliated with St Mark&rsquo;s Hall.</span>
        </div>
      </div>
    </footer>
  );
}
