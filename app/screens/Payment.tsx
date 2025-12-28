import {
  useStripe
} from '@stripe/stripe-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Replace with your backend endpoint
// This should create a PaymentIntent and return the client secret
const BACKEND_URL = 'https://your-backend-url.com/create-payment-intent';

interface PaymentScreenProps {}

const Payment: React.FC<PaymentScreenProps> = () => {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const [amount, setAmount] = useState(1000); // Amount in cents (e.g., 1000 = $10.00)

  // Initialize payment sheet
  const initializePaymentSheet = async () => {
    try {
      setLoading(true);

      // Step 1: Create PaymentIntent on your backend
      const response = await fetch(`${BACKEND_URL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount,
          currency: 'usd',
        }),
      });

      const { clientSecret, customerId, customerEphemeralKeySecret } = await response.json();

      if (!clientSecret) {
        Alert.alert('Error', 'Failed to create payment intent');
        setLoading(false);
        return;
      }

      // Step 2: Initialize the payment sheet
      const { error: initError } = await initPaymentSheet({
        merchantDisplayName: 'MyExpoApp',
        paymentIntentClientSecret: clientSecret,
        customerId: customerId,
        customerEphemeralKeySecret: customerEphemeralKeySecret,
        defaultBillingDetails: {
          name: 'John Doe',
        },
        allowsDelayedPaymentMethods: true,
        returnURL: 'myexpoapp://stripe-redirect',
        applePay: {
          merchantCountryCode: 'US',
        },
        googlePay: {
          merchantCountryCode: 'US',
          testEnv: true, // Set to false for production
        },
      });

      if (initError) {
        console.error('Payment sheet initialization error:', initError);
        Alert.alert('Error', initError.message);
        setLoading(false);
        return;
      }

      setReady(true);
      setLoading(false);
    } catch (error) {
      console.error('Error initializing payment sheet:', error);
      Alert.alert('Error', 'Failed to initialize payment. Please try again.');
      setLoading(false);
    }
  };

  // Present payment sheet
  const handlePayment = async () => {
    try {
      setLoading(true);
      const { error } = await presentPaymentSheet();

      if (error) {
        if (error.code === 'Canceled') {
          // User canceled the payment
          Alert.alert('Payment Canceled', 'You canceled the payment.');
        } else {
          Alert.alert('Error', error.message);
        }
        setLoading(false);
        return;
      }

      // Payment succeeded
      Alert.alert('Success', 'Payment completed successfully!');
      setReady(false);
      setLoading(false);
    } catch (error) {
      console.error('Error presenting payment sheet:', error);
      Alert.alert('Error', 'Failed to process payment. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initialize payment sheet when component mounts
    initializePaymentSheet();
  }, [amount]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Stripe Payment</Text>
        <Text style={styles.subtitle}>Complete your payment securely</Text>
      </View>

      <View style={styles.amountSection}>
        <Text style={styles.amountLabel}>Amount</Text>
        <Text style={styles.amountValue}>${(amount / 100).toFixed(2)}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Payment Methods Supported:</Text>
        <Text style={styles.infoText}>• Credit/Debit Cards</Text>
        <Text style={styles.infoText}>• Apple Pay (iOS)</Text>
        <Text style={styles.infoText}>• Google Pay (Android)</Text>
      </View>

      {loading && !ready && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Initializing payment...</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.payButton, (!ready || loading) && styles.payButtonDisabled]}
        onPress={handlePayment}
        disabled={!ready || loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.payButtonText}>Pay ${(amount / 100).toFixed(2)}</Text>
        )}
      </TouchableOpacity>

      <View style={styles.noteSection}>
        <Text style={styles.noteText}>
          Note: Make sure to set up your backend endpoint and Stripe publishable key.
          This is a test implementation using Stripe's PaymentSheet UI.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  amountSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  amountLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  amountValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  infoSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
  payButton: {
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  payButtonDisabled: {
    backgroundColor: '#ccc',
    shadowOpacity: 0,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  noteSection: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#fff3cd',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  noteText: {
    fontSize: 12,
    color: '#856404',
    lineHeight: 18,
  },
});

export default Payment;

