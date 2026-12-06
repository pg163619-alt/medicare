import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  FileCheck2,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShieldAlert,
  ShoppingBag,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { CATEGORIES, CategorySlug, formatInr, PRODUCTS } from '../data/catalog';
import { buildWhatsAppLink } from '../data/pharmacyConfig';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function ShopPage() {
  const { searchParams, navigate } = useRouter();
  const { addToCart } = useCart();

  const productSlugParam = searchParams.get('product');
  const categoryParam = searchParams.get('category') as CategorySlug | null;
  const queryParam = searchParams.get('q') || '';

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    categoryParam && CATEGORIES.some((c) => c.slug === categoryParam) ? categoryParam : 'all'
  );
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [pdpQuantity, setPdpQuantity] = useState(1);

  useEffect(() => {
    setSearchTerm(queryParam);
  }, [queryParam]);

  useEffect(() => {
    if (categoryParam && CATEGORIES.some((c) => c.slug === categoryParam)) {
      setSelectedCategory(categoryParam);
    } else if (!categoryParam) {
      setSelectedCategory('all');
    }
  }, [categoryParam]);

  useEffect(() => {
    setPdpQuantity(1);
  }, [productSlugParam]);

  const activeProduct = useMemo(
    () => (productSlugParam ? PRODUCTS.find((p) => p.slug === productSlugParam) : undefined),
    [productSlugParam]
  );

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceInr - a.priceInr);
    }
    return list;
  }, [searchTerm, selectedCategory, sortBy]);

  // Dedicated Product Details View
  if (activeProduct) {
    const related = PRODUCTS.filter(
      (p) => p.category === activeProduct.category && p.id !== activeProduct.id
    ).slice(0, 3);

    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <a
            href="/shop.html"
            onClick={(e) => {
              e.preventDefault();
              navigate('/shop.html');
            }}
            className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Shop</span>
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/shop.html?category=${activeProduct.category}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/shop.html?category=${activeProduct.category}`);
            }}
            className="hover:text-slate-900"
          >
            {activeProduct.categoryName}
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-slate-900">{activeProduct.name}</span>
        </nav>

        {/* Contiguous Purchase / Verification Module */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="aspect-[4/3] w-full">
                <ProductVisual
                  visual={activeProduct.visual}
                  title={activeProduct.name}
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-emerald-700">{activeProduct.categoryName}</span>
                <span aria-hidden="true">·</span>
                <span>Demo Product</span>
                <span aria-hidden="true">·</span>
                <span>{activeProduct.inStock ? 'Available for Enquiry' : 'Out of Stock'}</span>
              </div>

              <h1 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {activeProduct.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3 border-b border-slate-100 pb-5">
                <span className="font-mono-tabular text-3xl font-bold text-slate-900">
                  {formatInr(activeProduct.priceInr)}
                </span>
                <span className="font-mono-tabular text-sm text-slate-500">
                  {activeProduct.packSize}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {activeProduct.detailedDescription}
              </p>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
                <div>
                  <h2 className="font-display text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Usage & Handling Guidance
                  </h2>
                  <p className="mt-1 text-slate-700">{activeProduct.usageGuidance}</p>
                </div>

                <div>
                  <h2 className="font-display text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Safety & Regulatory Notice
                  </h2>
                  <p className="mt-1 text-slate-700">{activeProduct.safetyNote}</p>
                </div>
              </div>

              {/* Action Controls: Strict Rx Gate vs Eligible Add to Cart */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                {activeProduct.requiresPrescription ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-950">
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                        <div>
                          <p className="font-semibold">
                            Prescription Verification Required ({activeProduct.scheduleLabel})
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-sky-900">
                            Under Indian pharmacy regulations, this medicine cannot be purchased
                            unrestrictedly online. Submit your valid doctor’s prescription for review
                            by our registered pharmacist.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/services.html?rx=${encodeURIComponent(
                              activeProduct.name
                            )}#prescription-review`
                          )
                        }
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
                      >
                        <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                        <span>Submit Rx for Pharmacist Review</span>
                      </button>

                      <a
                        href={buildWhatsAppLink(
                          `Hello MediCare Pharmacy, I have a valid prescription and would like to check availability for: ${activeProduct.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
                      >
                        <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>Ask Pharmacist</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
                      <button
                        type="button"
                        onClick={() => setPdpQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-11 w-11 items-center justify-center text-slate-700 hover:bg-slate-50"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tabular w-10 text-center text-sm font-semibold text-slate-900">
                        {pdpQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPdpQuantity((q) => Math.min(20, q + 1))}
                        aria-label="Increase quantity"
                        className="flex h-11 w-11 items-center justify-center text-slate-700 hover:bg-slate-50"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(activeProduct, pdpQuantity)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Add to Cart · {formatInr(activeProduct.priceInr * pdpQuantity)}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate('/cart.html')}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
                    >
                      View Cart
                    </button>
                  </div>
                )}

                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  Website product details do not replace professional medical advice. Always read
                  the product label and consult a qualified doctor or pharmacist if unsure.
                </p>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="font-display text-xl font-bold text-slate-900">
              More in {activeProduct.categoryName}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // Product Listing & Filters View
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold text-emerald-700">
          Demo Catalog · Indian Rupee (₹) Pricing
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
          Medicines & Healthcare Products
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Browse OTC medicines, supplements, baby care, skincare, and devices. Items listed are demo
          products; prescription medicines require valid pharmacist verification.
        </p>
      </div>

      {/* Search & Sort Controls */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by medicine, vitamin, or category..."
            aria-label="Search products"
            className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="shop-sort" className="text-xs font-medium text-slate-600">
            Sort by:
          </label>
          <select
            id="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus:border-emerald-600 focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <span className="font-mono-tabular text-xs text-slate-500">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      {/* Interactive Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="mt-5 flex flex-wrap gap-2 border-b border-slate-200 pb-5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
            selectedCategory === 'all'
              ? 'bg-emerald-600 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
          }`}
        >
          All Categories
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.slug}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === cat.slug
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Prescription Regulation Callout */}
      {(selectedCategory === 'prescription-medicines' || selectedCategory === 'all') && (
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-sky-200 bg-sky-50/80 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-sky-950 sm:text-sm">
              <strong className="font-semibold">Schedule H / H1 Prescription Compliance:</strong>{' '}
              Prescription medicines cannot be added directly to the cart. Use{' '}
              <span className="font-semibold">Submit Rx</span> for registered pharmacist review.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/services.html#prescription-review')}
            className="min-h-[38px] shrink-0 whitespace-nowrap rounded-lg border border-sky-300 bg-white px-4 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
          >
            Rx Verification Form
          </button>
        </div>
      )}

      {/* Product Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-display text-lg font-semibold text-slate-900">
            No matching demo products found
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Looking for a specific formulation? Contact our pharmacy desk directly for stock checks.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="min-h-[40px] rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={() => navigate('/services.html')}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Enquire About Medicine
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
