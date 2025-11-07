import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { t } from '../lib/i18n';
import api from '../lib/api';
import useStore from '../lib/store';
import toast from 'react-hot-toast';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Cart() {
  const router = useRouter();
  const { user } = useStore();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadCart();
    } else {
      router.push('/login');
    }
  }, [user]);

  const loadCart = async () => {
    try {
      const response = await api.get('/cart');
      setCart(response.data.cart || []);
    } catch (error) {
      console.error('Failed to load cart:', error);
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;

    try {
      await api.put(`/cart/${itemId}`, { quantity });
      await loadCart();
      toast.success('Cart updated');
    } catch (error) {
      toast.error('Failed to update cart');
    }
  };

  const removeItem = async (itemId) => {
    try {
      await api.delete(`/cart/${itemId}`);
      await loadCart();
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.products?.price || 0);
      const quantity = item.quantity || 1;
      return total + price * quantity;
    }, 0);
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          {t('cart.title')}
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
              {t('cart.empty')}
            </p>
            <Link
              href="/products"
              className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center gap-4"
                >
                  <Link href={`/products/${item.products?.id}`}>
                    <div className="relative h-24 w-24 flex-shrink-0 bg-gray-200 dark:bg-gray-700 rounded">
                      <img
                        src={item.products?.image_url || 'https://via.placeholder.com/200x200?text=Product'}
                        alt={item.products?.name}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                  </Link>
                  <div className="flex-grow">
                    <Link href={`/products/${item.products?.id}`}>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400">
                        {item.products?.name}
                      </h3>
                    </Link>
                    <p className="text-primary-600 dark:text-primary-400 font-bold mt-1">
                      रू {item.products?.price?.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        -
                      </button>
                      <span className="px-4 py-1">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-lg font-semibold text-gray-900 dark:text-white w-24 text-right">
                      रू {(parseFloat(item.products?.price || 0) * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      {t('cart.remove')}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {t('cart.total')}
                </h2>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="text-gray-900 dark:text-white">
                      रू {calculateTotal().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <span className="text-gray-900 dark:text-white">रू 0.00</span>
                  </div>
                  <div className="border-t border-gray-300 dark:border-gray-600 pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="text-xl font-bold text-gray-900 dark:text-white">
                        Total
                      </span>
                      <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                        रू {calculateTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="w-full block text-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
                >
                  {t('cart.checkout')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

