# Esewa Payment Gateway Integration

This document explains how Esewa payment gateway is integrated into NepalECom.

## Overview

The Esewa integration follows the official Esewa ePay API v2 documentation. It supports both UAT (testing) and production environments.

## Integration Flow

1. **User selects Esewa payment** on checkout page
2. **Order is created** in the database
3. **Payment is initiated** - backend generates payment form data with signature
4. **User is redirected** to Esewa payment page via auto-submitted form
5. **User completes payment** on Esewa
6. **Esewa redirects back** to success/failure URL with Base64 encoded response
7. **Payment is verified** - backend verifies signature and calls status check API
8. **Order status is updated** based on verification result

## Backend Implementation

### Payment Controller (`backend/src/controllers/paymentController.js`)

#### `initiateEsewa(req, res)`
- Creates payment record in database
- Generates unique transaction UUID
- Calculates payment amounts (amount, tax, service charge, delivery charge)
- Generates HMAC SHA256 signature
- Returns payment form data

**Signature Generation:**
```
Message format: total_amount={amount},transaction_uuid={uuid},product_code={code}
Algorithm: HMAC SHA256
Secret: ESEWA_SECRET_KEY
Output: Base64 encoded signature
```

#### `verifyEsewa(req, res)`
- Decodes Base64 response from Esewa
- Verifies signature integrity
- Extracts payment ID from transaction UUID
- Calls Esewa Status Check API
- Updates payment and order status

**Signature Verification:**
- Uses same HMAC SHA256 algorithm
- Compares received signature with generated signature
- Ensures data integrity

### Routes (`backend/src/routes/payments.js`)

- `POST /api/payments/esewa` - Initiate payment (requires auth)
- `POST /api/payments/esewa/verify` - Verify payment (no auth required - called by Esewa redirect)

## Frontend Implementation

### Checkout Page (`frontend/pages/checkout.js`)

1. User fills shipping information
2. User selects Esewa payment method
3. On "Place Order":
   - Creates order
   - Initiates Esewa payment
   - Shows `EsewaPaymentForm` component

### Esewa Payment Form (`frontend/components/EsewaPaymentForm.js`)

- Auto-submits hidden form to Esewa
- Contains all required parameters:
  - `amount` - Base product amount
  - `tax_amount` - Tax (0 for default)
  - `total_amount` - Total including all charges
  - `transaction_uuid` - Unique transaction ID
  - `product_code` - Merchant code (EPAYTEST for UAT)
  - `product_service_charge` - Service charge (0)
  - `product_delivery_charge` - Delivery charge (0)
  - `success_url` - Redirect URL after success
  - `failure_url` - Redirect URL after failure
  - `signed_field_names` - Fields used in signature
  - `signature` - HMAC SHA256 signature

### Success Page (`frontend/pages/payment/success.js`)

- Receives Base64 encoded response from Esewa
- Decodes and verifies payment via backend
- Shows success/failure message
- Updates order status
- Clears shopping cart

### Failure Page (`frontend/pages/payment/failure.js`)

- Shows payment failure message
- Provides options to retry or continue shopping

## Configuration

### Environment Variables

Add these to `backend/.env`:

```env
# Esewa Configuration
ESEWA_MERCHANT_ID=EPAYTEST              # Your merchant ID (EPAYTEST for UAT)
ESEWA_SECRET_KEY=8gBm/:&EnhH.1/q        # Your secret key (UAT test key)
ESEWA_PRODUCT_CODE=EPAYTEST             # Product code (EPAYTEST for UAT)
FRONTEND_URL=http://localhost:3000      # Your frontend URL for redirects
```

### UAT (Testing) Credentials

For development/testing:
- **Merchant ID**: `EPAYTEST`
- **Secret Key**: `8gBm/:&EnhH.1/q`
- **Product Code**: `EPAYTEST`
- **Payment URL**: `https://rc-epay.esewa.com.np/api/epay/main/v2/form`
- **Status Check URL**: `https://rc-epay.esewa.com.np/api/epay/transaction/status`
- **Test Token**: `123456` (when prompted during payment)

### Production Credentials

For production:
1. Get merchant credentials from Esewa
2. Update environment variables:
   ```env
   ESEWA_MERCHANT_ID=your_production_merchant_id
   ESEWA_SECRET_KEY=your_production_secret_key
   ESEWA_PRODUCT_CODE=your_production_product_code
   NODE_ENV=production
   ```
3. URLs automatically switch to production:
   - Payment URL: `https://epay.esewa.com.np/api/epay/main/v2/form`
   - Status Check URL: `https://epay.esewa.com.np/api/epay/transaction/status`

## Payment Parameters

### Required Parameters

All parameters must be sent to Esewa:

| Parameter | Description | Example |
|-----------|-------------|---------|
| `amount` | Base product amount | `100.00` |
| `tax_amount` | Tax amount | `0` |
| `total_amount` | Total amount (amount + tax + service + delivery) | `100.00` |
| `transaction_uuid` | Unique transaction ID (alphanumeric + hyphens only) | `TX-1234567890-1` |
| `product_code` | Merchant product code | `EPAYTEST` |
| `product_service_charge` | Service charge | `0` |
| `product_delivery_charge` | Delivery charge | `0` |
| `success_url` | Redirect URL after success | `http://localhost:3000/payment/success` |
| `failure_url` | Redirect URL after failure | `http://localhost:3000/payment/failure` |
| `signed_field_names` | Fields used in signature | `total_amount,transaction_uuid,product_code` |
| `signature` | HMAC SHA256 signature | `base64_encoded_signature` |

### Signature Generation

```javascript
// Message format
const message = `total_amount=${totalAmount},transaction_uuid=${transactionUuid},product_code=${productCode}`;

// Generate signature using HMAC SHA256
const signature = crypto.createHmac('sha256', secretKey)
  .update(message)
  .digest('base64');
```

## Response Handling

### Success Response (Base64 Encoded)

Esewa redirects to `success_url` with Base64 encoded JSON:

```json
{
  "transaction_code": "000AWEO",
  "status": "COMPLETE",
  "total_amount": 1000.0,
  "transaction_uuid": "250610-162413",
  "product_code": "EPAYTEST",
  "signed_field_names": "transaction_code,status,total_amount,transaction_uuid,product_code,signed_field_names",
  "signature": "62GcfZTmVkzhtUeh+QJ1AqiJrjoWWGof3U+eTPTZ7fA="
}
```

### Failure Response

Esewa redirects to `failure_url` with failure status in the response data.

## Status Check API

If payment verification times out or fails, use the Status Check API:

**Endpoint:**
```
GET https://rc-epay.esewa.com.np/api/epay/transaction/status
```

**Query Parameters:**
- `product_code` - Product code
- `total_amount` - Total amount
- `transaction_uuid` - Transaction UUID

**Response:**
```json
{
  "product_code": "EPAYTEST",
  "transaction_uuid": "123",
  "total_amount": 100.0,
  "status": "COMPLETE",
  "ref_id": "0001TS9"
}
```

## Security

1. **Signature Verification**: Always verify the signature from Esewa response
2. **HTTPS**: Use HTTPS in production for secure communication
3. **Secret Key**: Never expose secret key in frontend code
4. **Transaction ID**: Use unique transaction UUID for each payment
5. **Amount Validation**: Verify amount matches between request and response

## Testing

### Test Flow

1. Add items to cart
2. Go to checkout page
3. Select Esewa payment
4. Fill shipping information
5. Click "Place Order"
6. You'll be redirected to Esewa payment page
7. Use test credentials:
   - **Esewa ID**: Any test account
   - **Password**: Any test password
   - **Token**: `123456` (when prompted)
8. Complete payment
9. You'll be redirected back to success page

### Common Issues

**Issue**: Payment verification fails
- **Solution**: Check that signature generation matches Esewa's expected format
- **Solution**: Verify secret key is correct
- **Solution**: Ensure transaction UUID is unique

**Issue**: Redirect not working
- **Solution**: Check `FRONTEND_URL` in environment variables
- **Solution**: Verify success/failure URLs are accessible

**Issue**: Signature mismatch
- **Solution**: Ensure signature uses exact format: `total_amount={amount},transaction_uuid={uuid},product_code={code}`
- **Solution**: Verify Base64 encoding is correct

## Next Steps

- [ ] Implement Khalti payment integration (similar flow)
- [ ] Add payment retry mechanism
- [ ] Implement payment webhooks (if Esewa supports)
- [ ] Add payment analytics
- [ ] Implement refund handling

## Resources

- Esewa Developer Portal: https://developer.esewa.com.np/
- Esewa Documentation: See `esewa-epay-docs.html` in project root
- Support: Contact Esewa support for production credentials

