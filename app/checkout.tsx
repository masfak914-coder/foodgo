
import { useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import * as Crypto from 'expo-crypto';
import axios from 'axios';

import {
  useCartStore,
  flushCart,
} from '../store/cartStore';

import {
  validateCheckout,
  createOrder,
} from '../services/checkoutApi';

import type {
  CheckoutRequest,
  Quote,
} from '../types/order';

const DELIVERY_FEE = 50;

interface ApiError {
  code?: string;
  error?: string;
  unavailable?: string[];
  quote?: Quote;
}

export default function CheckoutScreen() {
  const router = useRouter();

  const { items, pending } = useCartStore();

  const [quote, setQuote] = useState<Quote | null>(null);
  const [checkedCart, setCheckedCart] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const locked = useRef(false);

  const subtotal = items.reduce(
    (sum, line) =>
      sum + line.item.price * line.quantity,
    0
  );

  const oldTotal = subtotal + DELIVERY_FEE;
  const cartKey = JSON.stringify(items);

  const validQuote =
    checkedCart === cartKey ? quote : null;

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/cart');
    }
  }

  async function handleCheckout() {
    if (locked.current) return;
    if (!items.length && !pending) return;

    if (
      !pending &&
      validQuote?.priceChanged &&
      !accepted
    ) {
      setAccepted(true);
      return;
    }

    locked.current = true;
    setBusy(true);
    setError('');

    let request: CheckoutRequest | null =
      useCartStore.getState().pending;

    let sending = false;

    try {
      // Validate checkout
      if (!request && !validQuote) {
        const result = await validateCheckout({
          items: items.map((line) => ({
            menuItemId: line.item.id,
            quantity: line.quantity,
            expectedUnitPrice: line.item.price,
          })),

          expectedTotal: oldTotal,
        });

        setQuote(result);
        setCheckedCart(cartKey);
        setAccepted(!result.priceChanged);

        return;
      }

      // Create a unique checkout request
      if (!request && validQuote) {
        const nextRequest = {
          requestId: Crypto.randomUUID(),

          items: validQuote.lines.map((line) => ({
            menuItemId: line.menuItemId,
            quantity: line.quantity,
            expectedUnitPrice: line.unitPrice,
          })),

          expectedTotal: validQuote.total,
        };

        useCartStore
          .getState()
          .beginCheckout(nextRequest);

        request = useCartStore.getState().pending;
      }

      if (!request) return;

      // Persist pending request before sending
      useCartStore
        .getState()
        .beginCheckout(request);

      await flushCart();

      sending = true;

      const order = await createOrder(request);

      // Save successful order ID and clear cart
      useCartStore
        .getState()
        .finishCheckout(
          request.requestId,
          order.id
        );

      try {
        await flushCart();
      } catch {
        Alert.alert(
          'Order confirmed',
          'The cart could not be saved. Reopening checkout may recover this same order.'
        );
      }

      router.replace({
        pathname: '/confirmation',
        params: {
          id: order.id,
          total: String(order.total),
        },
      });

    } catch (err) {
      const data = axios.isAxiosError<ApiError>(err)
        ? err.response?.data
        : undefined;

      const code = data?.code;

      const rejected =
        code === 'PRICE_CHANGED' ||
        code === 'UNAVAILABLE' ||
        code === 'INVALID_CART' ||
        code === 'INVALID_REQUEST';

      // Clear pending request only after a definite rejection
      if (sending && request && rejected) {
        useCartStore
          .getState()
          .releaseCheckout(request.requestId);

        setQuote(null);
        setAccepted(false);

        try {
          await flushCart();
        } catch {
          setError(
            'Storage could not be updated. Please retry.'
          );

          return;
        }
      }

      // Price changed
      if (code === 'PRICE_CHANGED' && data?.quote) {
        setQuote(data.quote);
        setCheckedCart(cartKey);
        setAccepted(false);

      // Food unavailable
      } else if (code === 'UNAVAILABLE') {
        setQuote(null);

        setError(
          'Unavailable: ' +
          (
            data?.unavailable?.join(', ') ||
            'Please update your cart.'
          )
        );

      // Unknown order outcome
      } else if (request && !rejected) {
        setError(
          'Order not yet confirmed. Retry the same request. Your cart is safe.'
        );

      } else {
        setError(
          data?.error ||
          'Could not check the order. Please retry.'
        );
      }

    } finally {
      locked.current = false;
      setBusy(false);
    }
  }

  const total =
    pending?.expectedTotal ??
    validQuote?.total ??
    oldTotal;

  const buttonLabel =
    pending
      ? 'Retry Order'
      : !validQuote
        ? 'Validate Checkout'
        : validQuote.priceChanged && !accepted
          ? 'Accept New Price'
          : 'Place Order';

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.back}
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          disabled={busy}
        >
          <Ionicons
            name="arrow-back"
            size={24}
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Checkout
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
      >

        {pending && (
          <View style={styles.warning}>
            <Text style={styles.warningText}>
              An order is awaiting confirmation.
              Retry it before editing your cart.
            </Text>
          </View>
        )}

        {/* Food Items */}
        <View style={styles.card}>
          <Text style={styles.heading}>
            Order Summary
          </Text>

          {items.map((line) => {
            const price =
              pending?.items.find(
                (x) => x.menuItemId === line.item.id
              )?.expectedUnitPrice
              ??
              validQuote?.lines.find(
                (x) => x.menuItemId === line.item.id
              )?.unitPrice
              ??
              line.item.price;

            return (
              <View
                style={styles.row}
                key={line.item.id}
              >
                <Text style={styles.itemName}>
                  {line.quantity} × {line.item.name}
                </Text>

                <Text style={styles.amount}>
                  Rs. {price * line.quantity}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Payment Summary */}
        <View style={styles.card}>
          <Text style={styles.heading}>
            Payment Summary
          </Text>

          <View style={styles.row}>
            <Text>Subtotal</Text>

            <Text>
              Rs. {
                total -
                (validQuote?.deliveryFee ?? DELIVERY_FEE)
              }
            </Text>
          </View>

          <View style={styles.row}>
            <Text>Delivery fee</Text>

            <Text>
              Rs. {
                validQuote?.deliveryFee ??
                DELIVERY_FEE
              }
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.heading}>
              Total
            </Text>

            <Text style={styles.total}>
              Rs. {total}
            </Text>
          </View>

          <Text style={styles.note}>
            Mock order only. No real payment is collected.
          </Text>
        </View>

        {/* Price Change Warning */}
        {validQuote?.priceChanged && (
          <View style={styles.warning}>
            <Text style={styles.warningTitle}>
              Price changed
            </Text>

            <Text style={styles.warningText}>
              Previous total: Rs. {oldTotal}
            </Text>

            <Text style={styles.warningText}>
              Updated total: Rs. {validQuote.total}
            </Text>

            <Text style={styles.warningText}>
              {accepted
                ? 'Updated prices accepted.'
                : 'Accept the updated prices to continue.'}
            </Text>
          </View>
        )}

        {/* Error Message */}
        {!!error && (
          <View style={styles.error}>
            <Text style={styles.errorText}>
              {error}
            </Text>
          </View>
        )}

      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.button,
            (busy || (!items.length && !pending)) &&
              styles.disabled,
          ]}
          disabled={
            busy || (!items.length && !pending)
          }
          accessibilityRole="button"
          onPress={() => void handleCheckout()}
        >
          {busy ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>
              {buttonLabel}
            </Text>
          )}
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    padding: 18,
    alignItems: 'center',
    gap: 12,
  },
  back: {
    width: 44,
    height: 44,
    backgroundColor: '#FFF0E5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  itemName: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  amount: {
    fontWeight: '600',
    color: '#C74900',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
  },
  total: {
    fontSize: 22,
    color: '#C74900',
    fontWeight: 'bold',
  },
  note: {
    fontSize: 13,
    color: '#666',
  },
  warning: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFF3CD',
    gap: 8,
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#854D0E',
  },
  warningText: {
    color: '#713F12',
    lineHeight: 21,
  },
  error: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
  },
  errorText: {
    color: '#991B1B',
    lineHeight: 21,
  },
  footer: {
    padding: 20,
    backgroundColor: '#FFF',
  },
  button: {
    backgroundColor: '#D94F00',
    padding: 16,
    alignItems: 'center',
    borderRadius: 14,
  },
  disabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
