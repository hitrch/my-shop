import { Outlet, useNavigate } from 'react-router-dom';
import { useCartStore } from '@org/frontend-react/data-access-cart';

export function AppLayout() {
  const navigate = useNavigate();
  const { totalItems } = useCartStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-24 py-16 flex items-center justify-between">
        <button
          className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
          onClick={() => navigate('/products')}
        >
          Shop
        </button>
        <button
          className="relative text-gray-700 hover:text-blue-600 transition-colors"
          onClick={() => navigate('/cart')}
        >
          <span role="img" aria-label="Cart">🛒</span> Cart
          {totalItems() > 0 && (
            <span className="ml-4 text-sm font-semibold text-blue-600">
              ({totalItems()})
            </span>
          )}
        </button>
      </header>
      <Outlet />
    </div>
  );
}