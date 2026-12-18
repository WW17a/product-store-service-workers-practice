import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-[55vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b7955]">404 · Page not found</p>
      <h1 className="mt-4 font-display text-5xl text-[#293027]">A little off the path.</h1>
      <p className="mt-4 text-sm text-[#77796f]">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#283126] px-5 py-3 text-xs font-semibold text-white">
        <ArrowLeft size={14} /> Back home
      </Link>
    </section>
  );
}
