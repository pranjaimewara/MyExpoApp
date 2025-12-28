# Stripe Payment Integration Setup Guide

This guide will help you set up Stripe payments in your Expo app using Stripe's PaymentSheet UI.

## Prerequisites

1. ✅ Stripe library installed (`@stripe/stripe-react-native`)
2. ✅ Stripe plugin configured in `app.json`
3. ✅ Custom local build for Google Pay and Apple Pay support

## Setup Steps

### 1. Get Your Stripe Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Copy your **Publishable Key** (starts with `pk_test_` for test mode or `pk_live_` for production)
3. Copy your **Secret Key** (starts with `sk_test_` for test mode or `sk_live_` for production)

### 2. Update Stripe Publishable Key

In `app/_layout.tsx`, replace the placeholder:

```typescript
const STRIPE_PUBLISHABLE_KEY = 'pk_test_your_publishable_key_here';
```

With your actual publishable key:

```typescript
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51...'; // Your actual key
```

### 3. Set Up Backend Endpoint

You need to create a backend endpoint that creates a PaymentIntent. Here's an example using Node.js/Express:

#### Example Backend Endpoint (Node.js/Express)

```javascript
const express = require('express');
const stripe = require('stripe')('sk_test_your_secret_key_here'); // Your secret key
const app = express();

app.use(express.json());

app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency = 'usd' } = req.body;

    // Create a PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, // Amount in cents
      currency: currency,
      automatic_payment_methods: {
        enabled: true,
      },
    });

    // Optional: Create or retrieve customer
    let customer;
    // You can create a customer here or retrieve an existing one
    // customer = await stripe.customers.create({ ... });

    // Optional: Create ephemeral key for customer
    let ephemeralKey;
    // if (customer) {
    //   ephemeralKey = await stripe.ephemeralKeys.create(
    //     { customer: customer.id },
    //     { apiVersion: '2024-12-18.acacia' }
    //   );
    // }

    res.json({
      clientSecret: paymentIntent.client_secret,
      customerId: customer?.id,
      customerEphemeralKeySecret: ephemeralKey?.secret,
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

#### Example Backend Endpoint (Python/Flask)

```python
from flask import Flask, request, jsonify
import stripe

app = Flask(__name__)
stripe.api_key = 'sk_test_your_secret_key_here'  # Your secret key

@app.route('/create-payment-intent', methods=['POST'])
def create_payment_intent():
    try:
        data = request.json
        amount = data.get('amount')
        currency = data.get('currency', 'usd')

        # Create a PaymentIntent
        payment_intent = stripe.PaymentIntent.create(
            amount=amount,
            currency=currency,
            automatic_payment_methods={
                'enabled': True,
            },
        )

        return jsonify({
            'clientSecret': payment_intent.client_secret,
            'customerId': None,  # Optional
            'customerEphemeralKeySecret': None,  # Optional
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(port=3000)
```

### 4. Update Backend URL in Payment Screen

In `app/screens/Payment.tsx`, update the `BACKEND_URL`:

```typescript
const BACKEND_URL = 'https://your-backend-url.com/create-payment-intent';
```

For local development, you can use:
- iOS Simulator: `http://localhost:3000/create-payment-intent`
- Android Emulator: `http://10.0.2.2:3000/create-payment-intent`
- Physical Device: `http://YOUR_LOCAL_IP:3000/create-payment-intent`

### 5. Configure Apple Pay (iOS)

1. In your Apple Developer account, create a Merchant ID:
   - Go to [Apple Developer Portal](https://developer.apple.com/account/resources/identifiers/list/merchant)
   - Create a new Merchant ID (e.g., `merchant.com.pranjai.MyExpoApp`)
   - Update `app.json` with your Merchant ID (already done)

2. Configure your app's capabilities in Xcode:
   - Open `ios/MyExpoApp.xcworkspace` in Xcode
   - Select your app target
   - Go to "Signing & Capabilities"
   - Add "Apple Pay" capability
   - Select your Merchant ID

### 6. Configure Google Pay (Android)

1. Google Pay is automatically enabled when you set `enableGooglePay: true` in `app.json` (already done)

2. For production, make sure your app is registered with Google Pay:
   - Go to [Google Pay Console](https://pay.google.com/business/console)
   - Register your app

### 7. Build Your App

Since you're using custom local builds for Google Pay and Apple Pay:

```bash
# Generate native folders (first time)
npm run prebuild

# Install iOS dependencies
cd ios && pod install && cd ..

# Build for Android
npm run android:build

# Build for iOS
npm run ios:build
```

## Testing

### Test Cards

Use these test card numbers from Stripe:

- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- **Requires Authentication**: `4000 0025 0000 3155`

Use any:
- Expiry date in the future (e.g., `12/34`)
- CVC: any 3 digits (e.g., `123`)
- ZIP: any 5 digits (e.g., `12345`)

### Testing Apple Pay

1. Use a physical iOS device or simulator with Apple Pay configured
2. Make sure you're signed in with an Apple ID that has payment methods

### Testing Google Pay

1. Use an Android device or emulator
2. Make sure Google Pay is set up on the device

## Important Notes

1. **Never commit your secret keys** to version control
2. **Use environment variables** for sensitive data
3. **Test in test mode** before going to production
4. **Update merchant identifier** in `app.json` to match your Apple Merchant ID
5. **Backend is required** - PaymentIntents must be created server-side for security

## Troubleshooting

### Payment Sheet Not Appearing

- Check that your publishable key is correct
- Verify backend endpoint is accessible
- Check network requests in React Native debugger

### Apple Pay Not Showing

- Verify Merchant ID is correctly configured in Xcode
- Make sure you're testing on a device/simulator with Apple Pay enabled
- Check that the capability is added in Xcode

### Google Pay Not Showing

- Verify `enableGooglePay: true` in `app.json`
- Make sure you're testing on Android device/emulator
- Check that Google Play Services is available

## Next Steps

1. Set up your backend endpoint
2. Add your Stripe publishable key
3. Test with test cards
4. Customize the payment screen UI if needed
5. Add error handling and logging
6. Set up webhook endpoints for payment confirmation

