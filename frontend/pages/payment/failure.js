import Layout from '../../components/Layout';
import Link from 'next/link';

export default function PaymentFailure() {
  return (
    <Layout>
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Payment Failed
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your payment could not be processed. This could be due to insufficient balance, 
            incorrect payment details, or the transaction being cancelled.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
            No amount has been deducted from your account.
          </p>
          <div className="space-y-3">
            <Link
              href="/cart"
              className="block w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
            >
              Try Again
            </Link>
            <Link
              href="/"
              className="block w-full px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}

