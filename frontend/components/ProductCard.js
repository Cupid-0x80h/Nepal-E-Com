import Link from 'next/link';
import { t } from '../lib/i18n';
import api from '../lib/api';
import useStore from '../lib/store';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { user, setCart } = useStore();
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      return;
    }

    setLoading(true);
    try {
      await api.post('/cart', {
        product_id: product.id,
        quantity: 1,
      });
      toast.success('Product added to cart');
      // Refresh cart
      const response = await api.get('/cart');
      setCart(response.data.cart);
    } catch (error) {
      toast.error('Failed to add product to cart');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${product.id}`}>
        <div className="relative h-48 w-full bg-gray-200 dark:bg-gray-700">
          <img
            src={product.image_url || 'https://via.placeholder.com/400x300?text=Product'}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 hover:text-primary-600 dark:hover:text-primary-400">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            रू {product.price?.toFixed(2)}
          </span>
          {product.rating_avg > 0 && (
            <div className="flex items-center">
              <span className="text-yellow-500">⭐</span>
              <span className="ml-1 text-sm">{product.rating_avg?.toFixed(1)}</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? t('products.stock') : t('products.outOfStock')}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={loading || product.stock === 0}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? '...' : t('products.addToCart')}
          </button>
        </div>
      </div>
    </div>
  );
}

