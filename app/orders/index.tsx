
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import BottomNav from '../../components/BottomNav';

import {
  getOrders,
  statusLabels,
  statusColor,
} from '../../services/orderApi';

import { useOrderQuery } from '../../hooks/useOrderQuery';

export default function OrderHistoryScreen() {
  const router = useRouter();

  const {
    data,
    loading,
    error,
    retry,
  } = useOrderQuery(getOrders);

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.icon}
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>

        <Text style={styles.title}>
          My Orders
        </Text>

        <TouchableOpacity
          style={styles.icon}
          onPress={retry}
          accessibilityRole="button"
          accessibilityLabel="Refresh orders"
        >
          <Ionicons
            name="refresh"
            size={24}
            color="#C74900"
          />
        </TouchableOpacity>
      </View>

      {!!error && (
        <View style={styles.error}>
          <Text style={styles.errorText}>
            {error}
          </Text>

          {data !== null && (
            <Text style={styles.note}>
              Showing last loaded orders.
            </Text>
          )}

          <TouchableOpacity
            style={styles.button}
            onPress={retry}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>
              Retry
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && data === null ? (
        <View style={styles.empty}>
          <ActivityIndicator
            size="large"
            color="#D94F00"
          />

          <Text>Loading orders…</Text>
        </View>
      ) : (
        <FlatList
          data={data ?? []}

          keyExtractor={(item) => item.id}

          contentContainerStyle={styles.list}

          refreshing={
            loading && data !== null
          }

          onRefresh={retry}

          ListEmptyComponent={
            !error ? (
              <View style={styles.empty}>
                <Ionicons
                  name="receipt-outline"
                  size={68}
                  color="#AAA"
                />

                <Text style={styles.emptyTitle}>
                  No orders yet
                </Text>

                <TouchableOpacity
                  style={styles.button}
                  onPress={() =>
                    router.replace('/')
                  }
                  accessibilityRole="button"
                >
                  <Text style={styles.buttonText}>
                    Browse Menu
                  </Text>
                </TouchableOpacity>
              </View>
            ) : undefined
          }

          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              accessibilityRole="button"
              accessibilityLabel={
                'Order ' +
                item.id +
                ', ' +
                statusLabels[item.status]
              }
              onPress={() =>
                router.push({
                  pathname: '/orders/[id]',
                  params: { id: item.id },
                })
              }
            >

              <View style={styles.row}>
                <Text style={styles.orderId}>
                  Order #{item.id.slice(0, 8)}
                </Text>

                <Text
                  style={[
                    styles.status,
                    { color: statusColor(item.status) },
                  ]}
                >
                  {statusLabels[item.status]}
                </Text>
              </View>

              <Text style={styles.note}>
                {new Date(
                  item.createdAt
                ).toLocaleString()}
              </Text>

              {item.lines.map((line) => (
                <Text
                  key={line.menuItemId}
                  style={styles.food}
                >
                  {line.quantity} × {line.name}
                </Text>
              ))}

              <View style={styles.row}>
                <Text style={styles.total}>
                  Rs. {item.total}
                </Text>

                <Text style={styles.link}>
                  View details ›
                </Text>
              </View>

            </TouchableOpacity>
          )}
        />
      )}
    <BottomNav active="orders" />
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
    gap: 10,
    padding: 16,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222',
  },
  list: {
    padding: 16,
    gap: 14,
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  note: {
    fontSize: 13,
    color: '#666',
  },
  food: {
    fontSize: 15,
    color: '#333',
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#C74900',
  },
  link: {
    fontSize: 15,
    color: '#C74900',
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  emptyTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#333',
  },
  error: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    gap: 12,
  },
  errorText: {
    color: '#991B1B',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#D94F00',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
