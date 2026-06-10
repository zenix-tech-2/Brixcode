import { useEffect, useState } from "react";
import { useRouter } from "../lib/router";
import { fetchProducts, PRODUCT_TYPES } from "../lib/data";
import type { Product } from "../lib/types";
import ProductCard from "../components/ProductCard";
import { Spinner, EmptyState, Input, Select } from "../components/ui";
import { TypeIcon } from "../components/Icons";

export default function Explore() {
  const { query, navigate } = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(query.get("search") || "");
  const [type, setType] = useState(query.get("type") || "");
  const [sort, setSort] = useState(query.get("sort") || "newest");
  const [priceMax, setPriceMax] = useState("");

  // Sync filters when the URL query changes (e.g. clicking a category link
  // while already on the Explore page).
  const qsType = query.get("type") || "";
  const qsSearch = query.get("search") || "";
  const qsSort = query.get("sort") || "newest";
  useEffect(() => {
    setType(qsType);
    setSearch(qsSearch);
    setSort(qsSort);
  }, [qsType, qsSearch, qsSort]);

  useEffect(() => {
    setLoading(true);
    fetchProducts({ type: type || undefined, sort, search: search || undefined }).then(
      (p) => {
        setProducts(p);
        setLoading(false);
      }
    );
  }, [type, sort, search]);

  const filtered = products.filter((p) =>
    priceMax ? Number(p.price) <= Number(priceMax) : true
  );

  function updateUrl(next: Record<string, string>) {
    const params = new URLSearchParams();
    const merged = { search, type, sort, ...next };
    Object.entries(merged).forEach(([k, v]) => v && params.set(k, v));
    navigate(`/explore?${params.toString()}`, { replace: true });
  }

  return (
    <div className="animate-fade">
      <h1 className="text-xl font-bold text-[#e6edf3]">Explore Marketplace</h1>
      <p className="mt-1 text-sm text-[#8b949e]">{filtered.length} products available</p>

      {/* Category strip */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => { setType(""); updateUrl({ type: "" }); }}
          className={`flex flex-shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${type === "" ? "bg-teal-500 text-white" : "text-[#8b949e]"}`}
          style={{ border: type === "" ? "1px solid transparent" : "1px solid #21262d" }}>All</button>
        {PRODUCT_TYPES.map((tp) => (
          <button key={tp.value} onClick={() => { setType(tp.value); updateUrl({ type: tp.value }); }}
            className={`flex flex-shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${type === tp.value ? "bg-teal-500 text-white" : "text-[#8b949e]"}`}
            style={{ border: type === tp.value ? "1px solid transparent" : "1px solid #21262d" }}>
            <TypeIcon type={tp.value} className="h-3.5 w-3.5" /> {tp.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Input placeholder="Search products, tags..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            updateUrl({ search: e.target.value });
          }}
        />
        <Select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            updateUrl({ type: e.target.value });
          }}
        >
          <option value="">All categories</option>
          {PRODUCT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
        <Select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            updateUrl({ sort: e.target.value });
          }}
        >
          <option value="newest">Newest</option>
          <option value="rating">Top rated</option>
          <option value="price_low">Price: Low → High</option>
          <option value="price_high">Price: High → Low</option>
        </Select>
        <Input
          type="number"
          placeholder="Max price ($)"
          value={priceMax}
          onChange={(e) => setPriceMax(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner className="h-8 w-8" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No products found"
            desc="Try adjusting your filters or search terms."
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
