
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import FoodImage from '../components/FoodImage';
import { useCartStore } from '../store/cartStore';
import BottomNav from '../components/BottomNav';

export default function CartScreen() {
  const router = useRouter();

  const {
    items,
    pending,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCartStore();

  const subtotal = items.reduce(
    (total, line) =>
      total + line.item.price * line.quantity,
    0
  );

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={goBack}
          accessibilityLabel="Go back"
          accessibilityRole="button"
          style={styles.iconButton}
        >
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>

        <Text style={styles.title}>
          My Cart
        </Text>
      </View>

      {/* Cart Items */}
      <FlatList
        data={items}

        keyExtractor={(line) => line.item.id}

        contentContainerStyle={styles.list}

        showsVerticalScrollIndicator={false}

        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="cart-outline"
              size={80}
              color="#AAA"
            />

            <Text style={styles.emptyTitle}>
              Your cart is empty
            </Text>

            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={() => router.replace('/')}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>
                Browse Menu
              </Text>
            </TouchableOpacity>
          </View>
        }

        renderItem={({ item: line }) => (
          <View style={styles.card}>

            <FoodImage
              uri={line.item.image}
              label={line.item.name}
              style={styles.image}
            />

            <View style={styles.content}>

              <Text style={styles.name}>
                {line.item.name}
              </Text>

              <Text style={styles.unitPrice}>
                Rs. {line.item.price} each
              </Text>

              <Text style={styles.price}>
                Rs. {line.item.price * line.quantity}
              </Text>

              {/* Quantity Controls */}
              <View style={styles.quantityRow}>

                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    (!!pending || line.quantity <= 1) &&
                      styles.disabled,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease quantity"
                  disabled={
                    !!pending || line.quantity <= 1
                  }
                  onPress={() =>
                    decreaseQuantity(line.item.id)
                  }
                >
                  <Ionicons
                    name="remove"
                    size={20}
                  />
                </TouchableOpacity>

                <Text style={styles.quantity}>
                  {line.quantity}
                </Text>

                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    !!pending && styles.disabled,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Increase quantity"
                  disabled={!!pending}
                  onPress={() =>
                    increaseQuantity(line.item.id)
                  }
                >
                  <Ionicons
                    name="add"
                    size={20}
                  />
                </TouchableOpacity>

                {/* Remove Item */}
                <TouchableOpacity
                  style={[
                    styles.iconButton,
                    styles.removeButton,
                    !!pending && styles.disabled,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={
                    'Remove ' + line.item.name
                  }
                  disabled={!!pending}
                  onPress={() =>
                    removeItem(line.item.id)
                  }
                >
                  <Ionicons
                    name="trash-outline"
                    size={22}
                    color="#B91C1C"
                  />
                </TouchableOpacity>

              </View>
            </View>
          </View>
        )}
      />

      {/* Footer */}
      {items.length > 0 && (
        <View style={styles.footer}>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>
              Subtotal
            </Text>

            <Text style={styles.total}>
              Rs. {subtotal}
            </Text>
          </View>

          <Text style={styles.note}>
            {pending
              ? 'An order is pending. Retry before editing the cart.'
              : 'Final prices and delivery fee will be checked at checkout.'}
          </Text>

          {/* Checkout Button */}
          <TouchableOpacity
            style={styles.checkoutButton}
            onPress={() => router.push('/checkout')}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>
              {pending
                ? 'Resume Checkout'
                : 'Proceed to Checkout'}
            </Text>
          </TouchableOpacity>

        </View>
      )}
    <BottomNav active="cart" />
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
    alignItems: 'center',
    gap: 15,
    padding: 18,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
  },

  list: {
    padding: 16,
    flexGrow: 1,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
    gap: 12,
  },

  image: {
    width: 80,
    height: 90,
    borderRadius: 12,
  },

  content: {
    flex: 1,
    minWidth: 0,
  },

  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
  },

  unitPrice: {
    color: '#666',
    fontSize: 13,
    marginTop: 4,
  },

  price: {
    color: '#C74900',
    fontSize: 17,
    fontWeight: '600',
    marginVertical: 6,
  },

  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },

  quantity: {
    fontSize: 17,
    fontWeight: 'bold',
    minWidth: 22,
    textAlign: 'center',
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabled: {
    opacity: 0.4,
  },

  removeButton: {
    backgroundColor: '#FEE2E2',
  },

  footer: {
    backgroundColor: '#FFF',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },

  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    gap: 12,
    flexWrap: 'wrap',
  },

  totalLabel: {
    fontSize: 18,
    color: '#555',
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#C74900',
  },

  note: {
    fontSize: 13,
    color: '#666',
    marginBottom: 14,
    lineHeight: 20,
  },

  checkoutButton: {
    backgroundColor: '#D94F00',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'center',
  },
});
