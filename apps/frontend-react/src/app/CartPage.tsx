import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@org/frontend-react/data-access-cart';

export function CartPage() {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, clearCart, totalPrice } =
    useCartStore();

  return (
    <div className="max-w-3xl mx-auto px-24 py-40">
      {items.length === 0 ? (
        <div className="text-center py-80 text-gray-400">
          <p className="text-4xl mb-16"><span role="img" aria-label="Empty cart">🛒</span></p>
          <p className="text-lg font-medium">Your cart is empty</p>
          <button
            className="mt-16 text-blue-600 hover:underline text-sm"
            onClick={() => navigate('/products')}
          >
            Browse products
          </button>
        </div>
      ) : (
        <>
          <ul className="space-y-16 mb-32">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="bg-white rounded-xl border border-gray-100 p-16 flex items-center gap-16"
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-64 h-64 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    ${product.price.toFixed(2)} each
                  </p>
                </div>
                <div className="flex items-center gap-8">
                  <button
                    className="w-28 h-28 rounded-full border border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors text-sm"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                  >
                    −
                  </button>
                  <span className="w-24 text-center font-medium text-gray-900">
                    {quantity}
                  </span>
                  <button
                    className="w-28 h-28 rounded-full border border-gray-300 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors text-sm"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <p className="w-80 text-right font-semibold text-gray-900">
                  ${(product.price * quantity).toFixed(2)}
                </p>
                <button
                  className="text-gray-400 hover:text-red-500 transition-colors ml-8"
                  onClick={() => removeItem(product.id)}
                  aria-label="Remove"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <div className="bg-white rounded-xl border border-gray-100 p-24">
            <div className="flex justify-between items-center mb-16">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-2xl font-bold text-gray-900">
                ${totalPrice().toFixed(2)}
              </span>
            </div>
            <button
              className="w-full bg-blue-600 text-white font-semibold py-12 rounded-xl hover:bg-blue-700 transition-colors"
              onClick={() => alert('Checkout coming soon!')}
            >
              Checkout
            </button>
            <button
              className="w-full mt-12 text-sm text-red-500 hover:text-red-700 transition-colors"
              onClick={clearCart}
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}