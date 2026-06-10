import { useEffect, useState } from "react";
import { Link } from "../lib/router";
import { fetchProducts, PRODUCT_TYPES } from "../lib/data";
import type { Product } from "../lib/types";
import ProductCard from "../components/ProductCard";
import { Button, Spinner, EmptyState } from "../components/ui";
import { TypeIcon, SearchIcon, ArrowRightIcon, StoreIcon, CheckIcon } from "../components/Icons";
import { useI18n } from "../lib/i18n";

export default function Home() {
  const { t } = useI18n();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts({ sort: "newest" }).then((p) => { setProducts(p); setLoading(false); });
  }, []);

  const featured = products.filter((p) => p.featured).slice(0, 6);
  const trending = [...products].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 12);
  const newest = products.slice(0, 12);

  return (
    <div className="space-y-8 animate-fade">
      {/* Hero — compact dark */}
      <section className="relative overflow-hidden rounded-2xl px-5 py-5 text-center sm:px-8 sm:py-6" style={{ background: "linear-gradient(135deg, #0d3d56, #0a2540, #1a1a2e)" }}>
        <div className="pointer-events-none absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, rgba(20,184,166,.6) 0%, transparent 60%)" }} />
        <div className="relative mx-auto max-w-xl">
          <h1 className="text-lg font-black leading-snug tracking-tight text-white sm:text-2xl">
            {t("heroTitle")}
          </h1>
          <p className="mx-auto mt-1.5 max-w-md text-xs text-[#8b949e] sm:text-sm">
            {t("heroSubtitle")}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Link to="/explore">
              <Button size="md">{t("exploreMarketplace")}</Button>
            </Link>
            <Link to="/sell">
              <Button size="md" variant="outline">{t("startSelling")}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories — horizontal scroll */}
      <section>
        <h2 className="mb-3 text-base font-bold text-[#e6edf3]">{t("browseByCategory")}</h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {PRODUCT_TYPES.map((tp) => (
            <Link key={tp.value} to={`/explore?type=${tp.value}`}
              className="flex flex-shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold text-[#8b949e] transition hover:text-teal-400"
              style={{ background: "#161b22", border: "1px solid #21262d" }}>
              <TypeIcon type={tp.value} className="h-4 w-4 text-teal-400" />
              {tp.label}
            </Link>
          ))}
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner className="h-8 w-8" /></div>
      ) : products.length === 0 ? (
        <EmptyState icon={<SearchIcon className="h-10 w-10 text-[#484f58]" />} title="No products yet" desc="Be the first creator to list on Brixnode!" action={<Link to="/sell"><Button>Become a Creator</Button></Link>} />
      ) : (
        <>
          {featured.length > 0 && <Section title={t("featured")} link="/explore">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</Section>}
          <Section title={t("trending")} link="/explore?sort=rating">{trending.map((p) => <ProductCard key={p.id} product={p} />)}</Section>
          <Section title={t("freshArrivals")} link="/explore">{newest.map((p) => <ProductCard key={p.id} product={p} />)}</Section>
        </>
      )}

      {/* How it works */}
      <section className="rounded-2xl p-6" style={{ background: "#161b22", border: "1px solid #21262d" }}>
        <h2 className="text-center text-lg font-bold text-[#e6edf3]">{t("howItWorks")}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          {[
            [SearchIcon, t("discover"), "Browse rich previews & galleries."],
            [StoreIcon, t("payExternally"), "Use bank, PayPal, crypto or mobile."],
            [ArrowRightIcon, t("uploadProof"), "Submit your payment screenshot."],
            [CheckIcon, t("instantAccess"), "Get approved & unlock instantly."],
          ].map(([Icon, title, desc], i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-[#e6edf3]">{title as string}</h3>
              <p className="mt-1 text-xs text-[#8b949e]">{desc as string}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Section({ title, link, children }: { title: string; link: string; children: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-bold text-[#e6edf3]">{title}</h2>
        <Link to={link} className="flex items-center gap-1 text-xs font-semibold text-teal-400 hover:underline">
          {t("viewAll")} <ArrowRightIcon className="h-3 w-3" />
        </Link>
      </div>
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {children}
      </div>
    </section>
  );
}
