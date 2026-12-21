import { useEffect, useState } from 'react';
import {
  ActivityIndicator, View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import FoodImage from '../../components/FoodImage';
import { useCartStore } from '../../store/cartStore';
import { useMenuStore } from '../../store/menuStore';

export default function FoodDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const { items, status, loadMenu } = useMenuStore();
  const addToCart = useCartStore((state) => state.addToCart);
  const item = items.find((food) => food.id === id);

  useEffect(() => {
    if (status === 'idle') void loadMenu();
  }, [status, loadMenu]);

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={goBack} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} />
      </TouchableOpacity>

      {status === 'idle' || (status === 'loading' && !item) ? (
        <View style={styles.message}>
          <ActivityIndicator color="#D94F00" size="large" />
          <Text>Loading food…</Text>
        </View>
      ) : status === 'error' ? (
        <View style={styles.message}>
          <Text style={styles.name}>Menu could not load</Text>
          <TouchableOpacity style={styles.addButton} onPress={() => void loadMenu()} accessibilityRole="button">
            <Text style={styles.addButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : !item ? (
        <View style={styles.message}><Text style={styles.name}>Food not found.</Text></View>
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false}>
            <FoodImage key={item.image} uri={item.image} label={item.name} style={styles.image} />
            <View style={styles.content}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>Rs. {item.price}</Text>

              <Text style={[styles.availability, { color: item.available ? '#166534' : '#B91C1C' }]}>
                {item.available ? 'Available' : 'Unavailable'}
              </Text>

              <Text style={styles.heading}>Description</Text>
              <Text style={styles.description}>{item.description}</Text>

              <Text style={styles.heading}>Quantity</Text>
              <View style={styles.quantityRow}>
                <TouchableOpacity
                  style={[styles.quantityButton, quantity <= 1 && styles.disabledQuantity]}
                  disabled={quantity <= 1 || !item.available}
                  accessibilityLabel="Decrease quantity"
                  accessibilityRole="button"
                  onPress={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  <Ionicons name="remove" size={24} />
                </TouchableOpacity>
                <Text style={styles.quantity}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  disabled={!item.available}
                  accessibilityRole="button"
                  accessibilityLabel="Increase quantity"
                  onPress={() => setQuantity((value) => value + 1)}
                >
                  <Ionicons name="add" size={24} />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
          <View style={styles.footer}>
            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.total}>Rs. {item.price * quantity}</Text>
            </View>
            <TouchableOpacity
              disabled={!item.available}
              accessibilityRole="button"
              accessibilityState={{ disabled: !item.available }}
              style={[styles.addButton, !item.available && styles.disabledButton]}
              onPress={() => {
                addToCart(item, quantity);
                router.push('/cart');
              }}
            >
              <Text style={styles.addButtonText}>
                {item.available ? 'Add to Cart' : 'Unavailable'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  backButton: { width: 44, height: 44, margin: 12, alignSelf: 'flex-start', backgroundColor: '#F2F2F2', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  image: { width: '100%', height: 260 },
  content: { padding: 22 },
  category: { color: '#C74900', fontSize: 15, fontWeight: '600' },
  name: { fontSize: 30, fontWeight: 'bold', marginTop: 8, color: '#222' },
  price: { fontSize: 25, fontWeight: 'bold', color: '#C74900', marginTop: 10 },
  availability: { fontSize: 15, marginTop: 10, fontWeight: '600' },
  heading: { fontSize: 20, fontWeight: 'bold', marginTop: 24, marginBottom: 10 },
  description: { fontSize: 16, color: '#666', lineHeight: 24 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  quantityButton: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#FFF0E5', justifyContent: 'center', alignItems: 'center' },
  disabledQuantity: { opacity: 0.45 },
  quantity: { fontSize: 22, fontWeight: 'bold' },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#EEE', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  totalBox: { flexShrink: 1 },
  totalLabel: { fontSize: 14, color: '#666' },
  total: { fontSize: 22, color: '#C74900', fontWeight: 'bold' },
  addButton: { backgroundColor: '#D94F00', paddingHorizontal: 20, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  disabledButton: { backgroundColor: '#777' },
  addButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  message: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, gap: 18 },
});
