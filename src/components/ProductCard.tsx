import { Link } from "../lib/router";
import { money, typeLabel } from "../lib/data";
import type { Product } from "../lib/types";
import { TypeIcon } from "./Icons";

export default function ProductCard({
  product,
  external,
}: {
  product: Product;
  external?: boolean;
}) {
  const href = product.creator?.username
    ? `/@${product.creator.username}/${product.slug}`
    : `/product/${product.id}`;
  const cls =
    "group flex flex-col overflow-hidden rounded-xl transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30";
  const inner = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden" style={{ background: "#21262d" }}>
        {product.cover_url ? (
          <img src={product.cover_url} alt={product.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center text-[#484f58]">
            <TypeIcon type={product.type} className="h-8 w-8" />
          </div>
        )}
        <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-black/60 px-2 py-0.5 text-[9px] font-bold text-white/90 backdrop-blur">
          <TypeIcon type={product.type} className="h-3 w-3" /> {typeLabel(product.type)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-2.5" style={{ background: "#161b22" }}>
        <h3 className="line-clamp-2 text-xs font-bold text-[#e6edf3] leading-tight">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="truncate text-[10px] text-[#8b949e]">@{product.creator?.username || "creator"}</span>
          <span className="text-sm font-black text-teal-400">
            {Number(product.price) === 0 ? "Free" : money(product.price)}
          </span>
        </div>
      </div>
    </>
  );
  if (external) return <a href={href} target="_blank" rel="noopener" className={cls} style={{ border: "1px solid #21262d" }}>{inner}</a>;
  return <Link to={href} className={cls} style={{ border: "1px solid #21262d" }}>{inner}</Link>;
}
