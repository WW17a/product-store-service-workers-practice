import { ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer id="story" className="mt-24 bg-[#283126] text-[#f5f3ed]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link to="/" className="font-display text-3xl font-semibold tracking-[-1.5px]">
              lumi<span className="text-[#c9a982]">è</span>re.
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#c4c8bd]">
              Thoughtful finds for everyday living. A little less noise, a little more meaning in the things you choose.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="https://www.instagram.com/" aria-label="Instagram" className="rounded-full border border-white/20 p-2.5 transition hover:bg-white/10"><Instagram size={17} /></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn" className="rounded-full border border-white/20 p-2.5 transition hover:bg-white/10"><Linkedin size={17} /></a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a982]">Explore</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#c4c8bd]">
              <Link to="/" className="hover:text-white">Home</Link>
              <a href="/#featured" className="hover:text-white">Featured products</a>
              <a href="/#story" className="hover:text-white">Our story</a>
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a982]">Get in touch</h3>
            <p className="mt-5 text-sm leading-7 text-[#c4c8bd]">Questions, ideas, or just saying hello?</p>
            <a href="mailto:hello@lumiere.example" className="mt-2 inline-flex items-center gap-2 text-sm text-white hover:text-[#c9a982]">
              hello@lumiere.example <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#aeb4a7] sm:flex-row">
          <p>© {new Date().getFullYear()} Lumière. Practice project.</p>
          <p>Thoughtfully selected. Simply lived.</p>
        </div>
      </div>
    </footer>
  );
}
