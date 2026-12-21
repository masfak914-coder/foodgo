
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

export default function ConfirmationScreen() {
  const router = useRouter();

  const { id, total } = useLocalSearchParams<{
    id: string;
    total: string;
  }>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        <Ionicons
          name={
            id
              ? 'checkmark-circle'
              : 'alert-circle-outline'
          }
          size={95}
          color={id ? '#16A34A' : '#D94F00'}
        />

        <Text style={styles.title}>
          {id
            ? 'Order Received!'
            : 'Order not found'}
        </Text>

        {!!id && (
          <View style={styles.card}>
            <Text style={styles.label}>
              Order ID
            </Text>

            <Text selectable style={styles.id}>
              {id}
            </Text>

            <Text style={styles.label}>
              Total
            </Text>

            <Text style={styles.total}>
              Rs. {total}
            </Text>
          </View>
        )}

        {/* Track Order Button */}
        {!!id && (
          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              router.replace({
                pathname: '/orders/[id]',
                params: { id },
              })
            }
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>
              Track Order
            </Text>
          </TouchableOpacity>
        )}

        {/* Back to Menu */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.replace('/')}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            Back to Menu
          </Text>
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
    gap: 20,
  },
  title: {
    fontSize: 28,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#222',
  },
  card: {
    width: '100%',
    borderRadius: 18,
    padding: 20,
    backgroundColor: '#FFF',
    gap: 10,
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  id: {
    fontSize: 14,
    color: '#222',
  },
  total: {
    fontSize: 26,
    color: '#C74900',
    fontWeight: 'bold',
  },
  button: {
    width: '100%',
    borderRadius: 14,
    backgroundColor: '#D94F00',
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
