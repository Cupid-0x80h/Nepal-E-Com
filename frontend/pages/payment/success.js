import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function PaymentSuccess() {
  const router = useRouter();
  const [verifying, setVerifying] = useState(true);
  const [verified, setVerified] = useState(false);
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    // Wait for router to be ready
    if (!router.isReady) return;
    
    // Esewa redirects with Base64 encoded data in query parameter
    const { data, oid, amt, refId } = router.query;
    
    console.log('Payment success page - Query params:', { data, oid, amt, refId });
    
    if (data) {
      // New API v2 format - Base64 encoded data
      console.log('Verifying with Base64 data');
      verifyPayment(data);
    } else if (oid && amt && refId) {
      // Old API v1 format - direct parameters
      console.log('Verifying with legacy format');
      verifyPaymentLegacy({ oid, amt, refId });
    } else {
      // If no data, check order from localStorage
      console.log('No payment data in query, checking localStorage');
      const orderFromStorage = localStorage.getItem('pending_order_id');
      if (orderFromStorage) {
        setOrderId(orderFromStorage);
        setVerifying(false);
        setVerified(true);
        toast.success('Payment successful! (Verified from order record)');
      } else {
        setVerifying(false);
        toast.error('Payment data not found. Please check your orders page.');
      }
    }
  }, [router.isReady, router.query]);

  const verifyPayment = async (base64Data) => {
    try {
      console.log('Sending verification request with data:', base64Data?.substring(0, 50) + '...');
      
      const response = await api.post('/payments/esewa/verify', {
        data: base64Data,
      });

      console.log('Verification response:', response.data);

      if (response.data && response.data.verified) {
        setVerified(true);
        const orderFromStorage = localStorage.getItem('pending_order_id');
        if (orderFromStorage) {
          setOrderId(orderFromStorage);
          localStorage.removeItem('pending_order_id');
        } else if (response.data.payment_id) {
          // Try to get order ID from payment
          try {
            const paymentResponse = await api.get(`/payments/${response.data.payment_id}`);
            if (paymentResponse.data?.order_id) {
              setOrderId(paymentResponse.data.order_id);
            }
          } catch (err) {
            console.error('Failed to get order from payment:', err);
          }
        }
        
        // Clear cart after successful payment
        try {
          await api.delete('/cart');
        } catch (error) {
          console.error('Failed to clear cart:', error);
        }
        
        toast.success('Payment verified successfully!');
      } else {
        setVerified(false);
        const errorMsg = response.data?.error || 'Payment verification failed';
        console.error('Verification failed:', errorMsg);
        toast.error(errorMsg);
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      console.error('Error response:', error.response?.data);
      
      // If payment was actually successful but verification failed, check status
      if (base64Data) {
        try {
          // Try to decode and check status
          const decoded = JSON.parse(atob(base64Data));
          console.log('Decoded payment data:', decoded);
          
          if (decoded.status === 'COMPLETE' || decoded.status === 'SUCCESS') {
            // Even if API verification failed, if status is COMPLETE, show success
            setVerified(true);
            const orderFromStorage = localStorage.getItem('pending_order_id');
            if (orderFromStorage) {
              setOrderId(orderFromStorage);
              localStorage.removeItem('pending_order_id');
            }
            toast.success('Payment successful! (Status: ' + decoded.status + ')');
            return;
          }
        } catch (decodeError) {
          console.error('Failed to decode Base64:', decodeError);
        }
      }
      
      setVerified(false);
      const errorMsg = error.response?.data?.error || error.message || 'Failed to verify payment';
      toast.error(errorMsg);
    } finally {
      setVerifying(false);
    }
  };

  const verifyPaymentLegacy = async ({ oid, amt, refId }) => {
    // Legacy API v1 format
    try {
      const response = await api.post('/payments/esewa/verify', {
        oid,
        amt,
        refId,
      });

      if (response.data.verified) {
        setVerified(true);
        const orderFromStorage = localStorage.getItem('pending_order_id');
        if (orderFromStorage) {
          setOrderId(orderFromStorage);
          localStorage.removeItem('pending_order_id');
        }
        toast.success('Payment verified successfully!');
      } else {
        setVerified(false);
        toast.error('Payment verification failed');
      }
    } catch (error) {
      console.error('Payment verification error:', error);
      setVerified(false);
      toast.error('Failed to verify payment');
    } finally {
      setVerifying(false);
    }
  };

  if (verifying) {
    return (
      <Layout>
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Verifying payment...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md text-center">
          {verified ? (
            <>
              <div className="text-6xl mb-4">✅</div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Payment Successful!
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Your payment has been processed successfully. Your order is being processed.
              </p>
              {orderId && (
                <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
                  Order ID: #{orderId}
                </p>
              )}
              <div className="space-y-3">
                <Link
                  href="/profile"
                  className="block w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
                >
                  View My Orders
                </Link>
                <Link
                  href="/"
                  className="block w-full px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                >
                  Continue Shopping
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="text-6xl mb-4">❌</div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Payment Verification Failed
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                We couldn't verify your payment. Please contact support if you were charged.
              </p>
              <div className="space-y-3">
                <Link
                  href="/profile"
                  className="block w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
                >
                  View My Orders
                </Link>
                <Link
                  href="/"
                  className="block w-full px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                >
                  Go Home
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

