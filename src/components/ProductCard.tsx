import React from 'react';
import { FileCheck2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { formatInr, Product } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { navigate } = useRouter();

  const openDetails = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(`/shop.html?product=${encodeURIComponent(product.slug)}`);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <a
        href={`/shop.html?product=${encodeURIComponent(product.slug)}`}
        onClick={openDetails}
        className="block aspect-[4/3] w-full overflow-hidden border-b border-slate-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-600"
      >
        <ProductVisual visual={product.visual} title={product.name} className="h-full w-full" />
      </a>

      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata with typographic separator */}
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
          <span className="font-medium text-slate-600">{product.categoryName}</span>
          <span aria-hidden="true">·</span>
          <span>Demo Product</span>
        </div>

        <h3 className="mt-2 font-display text-base font-semibold leading-snug text-slate-900">
          <a
            href={`/shop.html?product=${encodeURIComponent(product.slug)}`}
            onClick={openDetails}
            className="hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            {product.name}
          </a>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        <div className="mt-3 font-mono-tabular text-xs text-slate-500">{product.packSize}</div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div>
              <span className="font-mono-tabular text-lg font-semibold text-slate-900">
                {formatInr(product.priceInr)}
              </span>
              {product.requiresPrescription && (
                <p className="text-[11px] font-medium text-sky-700">
                  {product.scheduleLabel || 'Rx Required'}
                </p>
              )}
            </div>

            {product.requiresPrescription ? (
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/services.html?rx=${encodeURIComponent(product.name)}#prescription-review`
                  )
                }
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800 transition-colors hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Submit Rx</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(product, 1)}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
