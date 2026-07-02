import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '@org/frontend-react/data-access-products';
import { useCartStore } from '@org/frontend-react/data-access-cart';
import { LoadingSpinner, ErrorMessage } from '@org/frontend-react/ui';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useProduct(id ?? '');
  const { addItem } = useCartStore();

  return (
    <div className="max-w-5xl mx-auto px-24 py-40">
      <button
        className="mb-24 text-blue-600 hover:text-blue-800 font-medium text-sm"
        onClick={() => navigate('/products')}
      >
        ← Back to products
      </button>
      {isLoading && <LoadingSpinner />}
      {error && <ErrorMessage message={error.message} />}
      {!isLoading && !error && !product && (
        <ErrorMessage message="Product not found." />
      )}
      {product && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-0">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-320 md:h-full object-cover"
          />
          <div className="p-32 flex flex-col">
            <p className="text-sm font-medium text-blue-600 uppercase tracking-wide mb-8">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold text-gray-900 mb-12">
              {product.name}
            </h1>

            <div className="flex items-center gap-8 mb-16">
              <span className="text-yellow-400">★</span>
              <span className="font-medium text-gray-700">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-gray-400 text-sm">
                ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-24">
              {product.description}
            </p>

            <div className="mt-auto">
              <p className="text-4xl font-bold text-gray-900 mb-16">
                ${product.price.toFixed(2)}
              </p>
              {product.inStock ? (
                <button
                  className="w-full bg-blue-600 text-white font-semibold py-12 rounded-xl hover:bg-blue-700 transition-colors"
                  onClick={() => {
                    addItem(product);
                    navigate('/cart');
                  }}
                >
                  Add to cart
                </button>
              ) : (
                <div className="w-full text-center py-12 rounded-xl bg-gray-100 text-gray-500 font-medium">
                  Out of stock
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}