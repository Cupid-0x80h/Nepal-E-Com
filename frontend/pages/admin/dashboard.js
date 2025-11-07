import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import { t } from '../../lib/i18n';
import api from '../../lib/api';
import useStore from '../../lib/store';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const { user } = useStore();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
      return;
    }
    loadAnalytics();
  }, [user]);

  const loadAnalytics = async () => {
    try {
      const response = await api.get('/admin/analytics');
      setAnalytics(response.data.analytics);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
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

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          {t('admin.dashboard')}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              {t('admin.totalSales')}
            </h3>
            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              रू {analytics?.totalSales || '0.00'}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              {t('admin.totalOrders')}
            </h3>
            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {analytics?.totalOrders || 0}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              {t('admin.totalProducts')}
            </h3>
            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {analytics?.totalProducts || 0}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              {t('admin.totalUsers')}
            </h3>
            <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {analytics?.totalUsers || 0}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/admin/products"
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {t('admin.products')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">Manage products</p>
          </Link>
          <Link
            href="/admin/orders"
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {t('admin.orders')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">View and manage orders</p>
          </Link>
          <Link
            href="/admin/users"
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {t('admin.users')}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">View users</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
}

