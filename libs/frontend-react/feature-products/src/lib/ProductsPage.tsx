import { useCallback, useEffect, useReducer, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  useProducts,
  useCategories,
  usePriceRange,
} from '@org/frontend-react/data-access-products';
import { useCartStore } from '@org/frontend-react/data-access-cart';
import {
  ProductGrid,
  LoadingSpinner,
  ErrorMessage,
} from '@org/frontend-react/ui';
import {
  productsFilterReducer,
  initProductsFilterState,
} from './productsFilter.reducer';
import { useDebounce } from './useDebounce';

const PAGE_SIZE = 6;

export function ProductsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem } = useCartStore();

  const [state, dispatch] = useReducer(
    productsFilterReducer,
    searchParams,
    initProductsFilterState
  );
  const { filter, page } = state;

  const [searchInput, setSearchInput] = useState(filter.searchTerm ?? '');
  const debouncedSearch = useDebounce(searchInput, 300);

  const { data, isLoading, error } = useProducts(filter, page, PAGE_SIZE);
  const { data: categories } = useCategories();
  const { data: priceRange } = usePriceRange();

  // Sync filter state → URL
  useEffect(() => {
    const params: Record<string, string> = {};
    if (filter.category) params['category'] = filter.category;
    if (filter.searchTerm) params['search'] = filter.searchTerm;
    if (filter.minPrice !== undefined) params['minPrice'] = String(filter.minPrice);
    if (filter.maxPrice !== undefined) params['maxPrice'] = String(filter.maxPrice);
    if (filter.inStock) params['inStock'] = 'true';
    if (page > 1) params['page'] = String(page);
    setSearchParams(params, { replace: true });
  }, [filter, page, setSearchParams]);

  // Dispatch to the reducer only once typing has paused
  useEffect(() => {
    dispatch({ type: 'SET_SEARCH_TERM', searchTerm: debouncedSearch || undefined });
  }, [debouncedSearch]);

  function resetFilters() {
    setSearchInput('');
    dispatch({ type: 'RESET' });
  }

  const handleProductClick = useCallback(
    (id: string) => navigate(`/products/${id}`),
    [navigate]
  );

  return (
    <div className="max-w-7xl mx-auto px-24 py-32 flex gap-32">
      {/* Sidebar */}
      <aside className="w-224 shrink-0 sticky top-24 self-start">
        <div className="flex items-center justify-between mb-20">
          <span className="text-sm font-semibold text-gray-900">Filters</span>
          <button
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            onClick={resetFilters}
          >
            Clear all
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          className="w-full rounded-lg bg-white border border-gray-200 px-12 py-8 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-24"
          placeholder="Search products..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        {/* Category */}
        <div className="mb-24">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-8">Category</p>
          <select
            className="w-full rounded-lg bg-white border border-gray-200 px-12 py-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filter.category ?? ''}
            onChange={(e) =>
              dispatch({
                type: 'SET_CATEGORY',
                category: e.target.value || undefined,
              })
            }
          >
            <option value="">All categories</option>
            {categories?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Price range */}
        {priceRange && (
          <div className="mb-24">
            <div className="flex items-center justify-between mb-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Max price</p>
              <span className="text-sm font-medium text-gray-700">${filter.maxPrice ?? priceRange.max}</span>
            </div>
            <input
              type="range"
              className="w-full accent-blue-600"
              min={priceRange.min}
              max={priceRange.max}
              step={5}
              value={filter.maxPrice ?? priceRange.max}
              onChange={(e) =>
                dispatch({ type: 'SET_MAX_PRICE', maxPrice: Number(e.target.value) })
              }
            />
            <div className="flex justify-between text-xs text-gray-400 mt-4">
              <span>${priceRange.min}</span>
              <span>${priceRange.max}</span>
            </div>
          </div>
        )}

        {/* In stock */}
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm text-gray-600">In stock only</span>
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={filter.inStock ?? false}
              onChange={(e) =>
                dispatch({
                  type: 'SET_IN_STOCK',
                  inStock: e.target.checked || undefined,
                })
              }
            />
            <div className="w-36 h-20 rounded-full bg-gray-200 peer-checked:bg-blue-600 transition-colors" />
            <div className="absolute top-2 left-2 w-16 h-16 rounded-full bg-white shadow transition-transform peer-checked:translate-x-16" />
          </div>
        </label>
      </aside>

      {/* Main content */}
      <main className="flex-1">
        {isLoading && <LoadingSpinner />}
        {error && <ErrorMessage message={error.message} />}
        {data && (
          <>
            <p className="text-sm text-gray-500 mb-16">
              {data.total} product{data.total !== 1 ? 's' : ''} found
            </p>
            <ProductGrid
              products={data.items}
              onAddToCart={addItem}
              onProductClick={handleProductClick}
            />

            {/* Pagination */}
            {data.totalPages > 1 && (
              <div className="flex justify-center items-center gap-8 mt-32">
                <button
                  className="px-12 py-6 rounded-lg border border-gray-300 text-sm disabled:opacity-40"
                  disabled={page <= 1}
                  onClick={() => dispatch({ type: 'SET_PAGE', page: page - 1 })}
                >
                  Previous
                </button>
                <span className="text-sm text-gray-600">
                  Page {page} of {data.totalPages}
                </span>
                <button
                  className="px-12 py-6 rounded-lg border border-gray-300 text-sm disabled:opacity-40"
                  disabled={page >= data.totalPages}
                  onClick={() => dispatch({ type: 'SET_PAGE', page: page + 1 })}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}