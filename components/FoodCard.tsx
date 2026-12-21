import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { MenuItem } from '../types/menu';
import FoodImage from './FoodImage';

interface Props {
  item: MenuItem;
  onPress: () => void;
}

export default function FoodCard({ item, onPress }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={item.name + ', Rs. ' + item.price + ', ' +
        (item.available ? 'Available' : 'Unavailable')}
    >
      <FoodImage uri={item.image} label={item.name} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.price}>Rs. {item.price}</Text>
          {item.available ? (
            <View style={styles.button}>
              <Ionicons name="chevron-forward" size={22} color="#FFF" />
            </View>
          ) : (
            <Text style={styles.unavailable}>Unavailable</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFF', borderRadius: 18, marginBottom: 18, overflow: 'hidden', elevation: 2 },
  image: { width: '100%', height: 180 },
  content: { padding: 16 },
  name: { fontSize: 20, fontWeight: 'bold', color: '#222' },
  description: { fontSize: 14, color: '#666', marginTop: 6, lineHeight: 20 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, gap: 8 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#C74900' },
  button: { backgroundColor: '#D94F00', width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  unavailable: { color: '#B91C1C', fontWeight: '600' },
});
