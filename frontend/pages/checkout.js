import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import EsewaPaymentForm from '../components/EsewaPaymentForm';
import { t } from '../lib/i18n';
import api from '../lib/api';
import useStore from '../lib/store';
import toast from 'react-hot-toast';

export default function Checkout() {
  const router = useRouter();
  const { user, setCart: setStoreCart } = useStore();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [esewaPaymentData, setEsewaPaymentData] = useState(null);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    loadCart();
    loadUserData();
  }, [user]);

  const loadCart = async () => {
    try {
      const response = await api.get('/cart');
      setCart(response.data.cart || []);
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      const response = await api.get('/auth/me');
      const userData = response.data.user;
      setFormData({
        name: userData.name || '',
        phone: userData.phone || '',
        address: userData.address || '',
      });
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.products?.price || 0);
      const quantity = item.quantity || 1;
      return total + price * quantity;
    }, 0);
  };

  const handlePlaceOrder = async () => {
    if (!formData.name || !formData.address) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setOrderLoading(true);

    try {
      // Update user profile
      await api.put('/auth/profile', formData);

      // Create order
      const orderItems = cart.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.products.price,
      }));

      const orderResponse = await api.post('/orders', {
        items: orderItems,
        total_amount: calculateTotal(),
      });

      const orderId = orderResponse.data.order.id;

      // Store order ID for payment callback
      localStorage.setItem('pending_order_id', orderId);

      // Initiate payment
      if (paymentMethod === 'esewa') {
        const paymentResponse = await api.post('/payments/esewa', {
          order_id: orderId,
          amount: calculateTotal(),
        });

        // Set payment data to trigger form submission
        setEsewaPaymentData(paymentResponse.data);
        toast.success('Redirecting to Esewa...');
      } else {
        toast.error('Please select a payment method');
      }
    } catch (error) {
      console.error('Failed to place order:', error);
      toast.error('Failed to place order');
    } finally {
      setOrderLoading(false);
    }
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

  // If Esewa payment data is set, show payment form
  if (esewaPaymentData) {
    return <EsewaPaymentForm paymentData={esewaPaymentData} />;
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          {t('checkout.title')}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {t('checkout.shippingInfo')}
            </h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('auth.name')} *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('auth.phone')}
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('auth.address')} *
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows="4"
                  required
                />
              </div>
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {t('checkout.paymentMethod')}
              </h2>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
                <label className="flex items-center p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-primary-600 dark:hover:border-primary-400">
                  <input
                    type="radio"
                    name="payment"
                    value="esewa"
                    checked={paymentMethod === 'esewa'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-gray-900 dark:text-white">{t('checkout.esewa')}</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              {t('checkout.orderSummary')}
            </h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="space-y-2 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      {item.products?.name} x {item.quantity}
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      रू {(parseFloat(item.products?.price || 0) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-300 dark:border-gray-600 pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-gray-900 dark:text-white">Total</span>
                  <span className="text-primary-600 dark:text-primary-400">
                    रू {calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                onClick={handlePlaceOrder}
                disabled={orderLoading}
                className="w-full mt-6 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
              >
                {orderLoading ? 'Processing...' : t('checkout.placeOrder')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

