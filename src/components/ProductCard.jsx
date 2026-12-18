import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(price);

export default function ProductCard({ product, index = 0 }) {
  return (
    <article className="group">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/4.7] overflow-hidden rounded-[5px] bg-[#eeece6]">
          <img
            src={product.thumbnail}
            alt={product.title}
            loading={index < 4 ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover mix-blend-multiply transition duration-700 ease-out group-hover:scale-[1.045]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-[#f8f7f4]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#59604f]">
            {product.category?.replaceAll("-", " ")}
          </span>
          <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#283126] text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={17} />
          </span>
        </div>
        <div className="flex items-start justify-between gap-3 pt-4">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-[#30342b] transition group-hover:text-[#947451]">
              {product.title}
            </h3>
            <p className="mt-1 truncate text-xs capitalize text-[#85877e]">{product.brand || product.category}</p>
          </div>
          <p className="shrink-0 text-sm font-semibold text-[#30342b]">{formatPrice(product.price)}</p>
        </div>
        <div className="mt-2 flex items-center gap-1 text-[11px] text-[#85877e]">
          <Star size={12} className="fill-[#b18b5e] text-[#b18b5e]" />
          <span>{product.rating?.toFixed(1) ?? "New"}</span>
          <span className="ml-1">·</span>
          <span>Complimentary delivery</span>
        </div>
      </Link>
    </article>
  );
}
