import { RefreshCw } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-md border border-[#e7e2d8] bg-white px-6 py-12 text-center">
      <p className="font-display text-2xl text-[#30342b]">We couldn't load the collection.</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-[#77796f]">{message}</p>
      <button
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#283126] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#46513f]"
      >
        <RefreshCw size={14} /> Try again
      </button>
    </div>
  );
}
