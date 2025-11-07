import { useEffect, useRef } from 'react';

export default function EsewaPaymentForm({ paymentData }) {
  const formRef = useRef(null);

  useEffect(() => {
    // Auto-submit form when component mounts
    if (formRef.current && paymentData) {
      formRef.current.submit();
    }
  }, [paymentData]);

  if (!paymentData) {
    return <div>Loading payment form...</div>;
  }

  const { payment_url, params } = paymentData;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting to Esewa...</p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Please wait while we redirect you to the payment page.</p>
      </div>
      
      <form
        ref={formRef}
        action={payment_url}
        method="POST"
        style={{ display: 'none' }}
      >
        <input type="text" name="amount" value={params.amount} required />
        <input type="text" name="tax_amount" value={params.tax_amount} required />
        <input type="text" name="total_amount" value={params.total_amount} required />
        <input type="text" name="transaction_uuid" value={params.transaction_uuid} required />
        <input type="text" name="product_code" value={params.product_code} required />
        <input type="text" name="product_service_charge" value={params.product_service_charge} required />
        <input type="text" name="product_delivery_charge" value={params.product_delivery_charge} required />
        <input type="text" name="success_url" value={params.success_url} required />
        <input type="text" name="failure_url" value={params.failure_url} required />
        <input type="text" name="signed_field_names" value={params.signed_field_names} required />
        <input type="text" name="signature" value={params.signature} required />
      </form>
    </div>
  );
}

