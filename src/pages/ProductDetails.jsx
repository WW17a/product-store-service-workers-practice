import {
  ArrowLeft,
  ArrowUpRight,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/products";
import ErrorState from "../components/ErrorState";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(price);

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");

  async function loadProduct() {
    try {
      setStatus("loading");

      const data = await getProductById(id);

      setProduct(data);
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  }

  useEffect(() => {
    setQuantity(1);
    loadProduct();
  }, [id]);

  if (status === "loading") {
    return (
      <div className="mx-auto min-h-[60vh] max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid animate-pulse gap-10 md:grid-cols-2">
          <div className="aspect-square rounded bg-[#eae8e1]" />
          <div className="space-y-5 py-8">
            <div className="h-3 w-1/4 rounded bg-[#eae8e1]" />
            <div className="h-10 w-3/4 rounded bg-[#eae8e1]" />
            <div className="h-4 w-full rounded bg-[#eae8e1]" />
            <div className="h-4 w-2/3 rounded bg-[#eae8e1]" />
          </div>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mx-auto min-h-[60vh] max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <ErrorState message={error} onRetry={() => loadProduct()} />
      </div>
    );
  }

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#77796f] transition hover:text-[#9b7955]"
      >
        <ArrowLeft size={15} /> Back to collection
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <div className="overflow-hidden rounded-[5px] bg-[#eeece6]">
            <img
              src={selectedImage || product.thumbnail}
              alt={product.title}
              className="aspect-square w-full object-contain mix-blend-multiply"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.slice(0, 4).map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  onClick={() => setSelectedImage(image)}
                  className={`overflow-hidden rounded border bg-[#eeece6] ${selectedImage === image ? "border-[#8d775c]" : "border-transparent"}`}
                  aria-label={`View product image ${index + 1}`}
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="aspect-square w-full object-contain mix-blend-multiply"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center py-2 lg:py-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7955]">
            {product.category?.replaceAll("-", " ")}
          </p>
          <h1 className="mt-4 font-display text-4xl leading-tight tracking-[-1.3px] text-[#293027] sm:text-5xl">
            {product.title}
          </h1>
          <div className="mt-4 flex items-center gap-2 text-xs text-[#77796f]">
            <span className="flex items-center gap-1 text-[#9b7955]">
              <Star size={14} className="fill-current" />{" "}
              {product.rating?.toFixed(1)}
            </span>
            <span>·</span>
            <span>{product.brand || "Lumière selection"}</span>
          </div>
          <p className="mt-7 text-2xl font-semibold text-[#30342b]">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#77796f]">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-y border-[#e5e2d9] py-6">
            <div className="flex items-center rounded-full border border-[#dfddd5]">
              <button
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="p-3 text-[#55584f]"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="min-w-8 text-center text-sm">{quantity}</span>
              <button
                onClick={() =>
                  setQuantity((value) =>
                    Math.min(product.stock || 99, value + 1),
                  )
                }
                className="p-3 text-[#55584f]"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
            <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#283126] px-6 py-4 text-xs font-bold text-white transition hover:bg-[#46513f]">
              Add to bag <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="mt-6 grid gap-4 text-xs text-[#77796f] sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Truck size={17} className="text-[#9b7955]" /> Delivery
              information
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#9b7955]" /> Secure
              shopping experience
            </div>
          </div>
          <p className="mt-7 text-[11px] leading-5 text-[#999a91]">
            Demo product data is provided by DummyJSON. Prices, stock and
            availability are for demonstration only.
          </p>
        </div>
      </div>
    </section>
  );
}
