import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/products";
import ErrorState from "../components/ErrorState";
import LoadingState from "../components/LoadingState";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";

const categories = [
  "All essentials",
  "Beauty",
  "Fragrances",
  "Furniture",
  "Groceries",
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All essentials");

  async function loadProducts(signal) {
    setStatus("loading");
    setError("");

    try {
      const data = await getProducts({ limit: 8, signal });
      setProducts(data.products ?? []);
      setStatus("success");
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err.message || "Something went wrong.");
      setStatus("error");
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);
  const visibleProducts =
    activeCategory === "All essentials"
      ? products
      : products.filter((product) =>
          product.category
            ?.toLowerCase()
            .includes(activeCategory.toLowerCase().replace(" ", "-")),
        );

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:px-12 lg:pb-24">
        <div className="relative isolate min-h-[520px] overflow-hidden rounded-[6px] bg-[#dcded4] sm:min-h-[570px]">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=85"
            alt="Thoughtfully styled neutral wardrobe and lifestyle collection"
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1f281f]/75 via-[#1f281f]/40 to-transparent" />
          <div className="flex min-h-[520px] max-w-2xl flex-col justify-center px-7 py-16 text-white sm:min-h-[570px] sm:px-14 lg:px-16">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e7d5bd]">
              <span className="h-px w-8 bg-[#d4b58e]" /> The considered
              collection
            </p>
            <h1 className="max-w-xl font-display text-[48px] leading-[1.06] tracking-[-1.8px] sm:text-[64px] lg:text-[72px]">
              Thoughtful finds.{" "}
              <span className="italic text-[#e6d1b5]">Better living.</span>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/80 sm:text-base">
              Discover everyday essentials, considered design, and little
              details that make a space feel like yours.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#featured"
                className="inline-flex items-center gap-3 rounded-full bg-[#f5f1e9] px-6 py-4 text-xs font-bold text-[#293027] transition hover:bg-white"
              >
                Explore collection <ArrowUpRight size={15} />
              </a>
              <span className="text-xs text-white/75">
                Curated for everyday moments
              </span>
            </div>
          </div>
          <div className="absolute bottom-6 right-7 hidden items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/80 sm:flex">
            <span className="h-px w-8 bg-white/60" /> 01 / Everyday essentials
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 border-b border-[#e5e2d9] pb-8 sm:grid-cols-3 sm:gap-8">
          <div className="flex items-center gap-3">
            <PackageCheck
              className="text-[#9b7955]"
              size={21}
              strokeWidth={1.5}
            />
            <div>
              <p className="text-xs font-semibold">Thoughtfully selected</p>
              <p className="mt-1 text-[11px] text-[#85877e]">
                Quality over quantity
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Leaf className="text-[#9b7955]" size={21} strokeWidth={1.5} />
            <div>
              <p className="text-xs font-semibold">Made for everyday</p>
              <p className="mt-1 text-[11px] text-[#85877e]">
                Useful, beautiful essentials
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck
              className="text-[#9b7955]"
              size={21}
              strokeWidth={1.5}
            />
            <div>
              <p className="text-xs font-semibold">A simpler experience</p>
              <p className="mt-1 text-[11px] text-[#85877e]">
                Easy browsing, always
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="featured"
        className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-8 sm:px-8 lg:px-12"
      >
        <SectionHeading
          eyebrow="A few good things"
          title="The everyday edit"
          description="A considered mix of pieces to bring a little more ease and character to your day."
          action={
            <Link
              to="/products/1"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#59604f] hover:text-[#9b7955]"
            >
              Discover more <ArrowRight size={15} />
            </Link>
          }
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2.5 text-[11px] font-medium transition ${
                activeCategory === category
                  ? "border-[#283126] bg-[#283126] text-white"
                  : "border-[#dfddd5] bg-transparent text-[#6f7268] hover:border-[#9b7955] hover:text-[#293027]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {status === "loading" && <LoadingState />}
        {status === "error" && (
          <ErrorState message={error} onRetry={() => loadProducts()} />
        )}
        {status === "success" && visibleProducts.length > 0 && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6 md:gap-y-12">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
        {status === "success" && visibleProducts.length === 0 && (
          <p className="py-12 text-center text-sm text-[#77796f]">
            No products in this category in the current collection.
          </p>
        )}
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-[5px] bg-[#e9e7df] md:grid-cols-2">
          <div className="flex flex-col justify-center px-8 py-12 sm:px-14 lg:px-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7955]">
              Less, but better
            </p>
            <h2 className="mt-4 max-w-md font-display text-4xl leading-tight tracking-[-1px] text-[#293027] sm:text-5xl">
              Make room for what matters.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#77796f]">
              We believe the best things are the ones you reach for every day.
              Explore a collection built around that idea.
            </p>
            <a
              href="#featured"
              className="mt-7 inline-flex w-fit items-center gap-2 border-b border-[#8d775c] pb-2 text-xs font-bold text-[#394134]"
            >
              Find your everyday favourites <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="min-h-[300px]">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
              alt="Warm minimal living space with natural textures"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[300px] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
