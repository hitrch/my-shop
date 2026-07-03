import { memo } from 'react';
import { Product } from '@org/models';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onClick: (id: string) => void;
}

function ProductCardComponent({ product, onAddToCart, onClick }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-192 object-cover cursor-pointer"
        onClick={() => onClick(product.id)}
      />
      <div className="p-16 flex flex-col flex-1">
        <p className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-4">
          {product.category}
        </p>
        <h3
          className="font-semibold text-gray-900 mb-4 cursor-pointer hover:text-blue-600 line-clamp-2"
          onClick={() => onClick(product.id)}
        >
          {product.name}
        </h3>
        <div className="flex items-center gap-4 mb-12">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-sm text-gray-600">
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.inStock ? (
            <button
              className="bg-blue-600 text-white text-sm px-12 py-6 rounded-lg hover:bg-blue-700 transition-colors"
              onClick={() => onAddToCart(product)}
            >
              Add to cart
            </button>
          ) : (
            <span className="text-sm text-gray-400 font-medium">Out of stock</span>
          )}
        </div>
      </div>
    </div>
  );
}

export const ProductCard = memo(ProductCardComponent);