
import { useCallback } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import {
  useRouter,
  useLocalSearchParams,
} from 'expo-router';

import {
  getOrder,
  statusLabels,
  statusColor,
} from '../../services/orderApi';

import { useOrderQuery } from '../../hooks/useOrderQuery';
import type { DeliveryStatus } from '../../types/order';

const stages: DeliveryStatus[] = [
  'CONFIRMED',
  'PREPARING',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
];

export default function OrderTrackingScreen() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const load = useCallback(
    (signal: AbortSignal) => {
      if (!id) {
        throw new Error('Missing order ID');
      }

      return getOrder(id, signal);
    },
    [id]
  );

  const {
    data: order,
    loading,
    error,
    retry,
  } = useOrderQuery(load, 5000);

  const displayedStages =
    order?.status === 'CANCELLED'
      ? order.statusEvents.map(
          (event) => event.status
        )
      : stages;

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.icon}
          onPress={() =>
            router.canGoBack()
              ? router.back()
              : router.replace('/orders')
          }
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>

        <Text style={styles.title}>
          Order Details
        </Text>

        <TouchableOpacity
          style={styles.icon}
          onPress={retry}
          accessibilityRole="button"
          accessibilityLabel="Refresh status"
        >
          <Ionicons
            name="refresh"
            size={24}
            color="#C74900"
          />
        </TouchableOpacity>
      </View>

      {loading && !order ? (
        <View style={styles.loading}>
          <ActivityIndicator
            size="large"
            color="#D94F00"
          />

          <Text>Loading order…</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
        >

          {!!error && (
            <View style={styles.error}>
              <Text style={styles.errorText}>
                {error}
              </Text>

              {!!order && (
                <Text style={styles.note}>
                  Last known status — may be out of date.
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

          {!!order && (
            <>
              {/* Current Status */}
              <View style={styles.card}>
                <Text style={styles.note}>
                  Order #{order.id.slice(0, 8)}
                </Text>

                <Text
                  style={[
                    styles.status,
                    {
                      color: statusColor(
                        order.status
                      ),
                    },
                  ]}
                >
                  {statusLabels[order.status]}
                </Text>

                <Text style={styles.note}>
                  {new Date(
                    order.createdAt
                  ).toLocaleString()}
                </Text>

                <Text style={styles.note}>
                  {order.status === 'CANCELLED'
                    ? 'This order is cancelled and will not be delivered.'
                    : order.status === 'DELIVERED'
                      ? 'Delivery completed.'
                      : 'Simulated delivery progress.'}
                </Text>
              </View>

              {/* Status Timeline */}
              <View style={styles.card}>
                <Text style={styles.heading}>
                  Delivery Timeline
                </Text>

                {displayedStages.map((stage) => {
                  const event =
                    order.statusEvents.find(
                      (event) => event.status === stage
                    );

                  const cancelled =
                    stage === 'CANCELLED';

                  return (
                    <View
                      key={stage}
                      style={styles.timelineRow}
                    >
                      <Ionicons
                        name={
                          cancelled
                            ? 'close-circle'
                            : event
                              ? 'checkmark-circle'
                              : 'ellipse-outline'
                        }
                        size={28}
                        color={
                          cancelled
                            ? '#B91C1C'
                            : event
                              ? '#166534'
                              : '#A3A3A3'
                        }
                      />

                      <View style={styles.timelineText}>
                        <Text
                          style={[
                            styles.stage,
                            {
                              color: cancelled
                                ? '#B91C1C'
                                : event
                                  ? '#222'
                                  : '#777',
                            },
                          ]}
                        >
                          {statusLabels[stage]}
                        </Text>

                        <Text style={styles.note}>
                          {event
                            ? new Date(
                                event.occurredAt
                              ).toLocaleString()
                            : 'Pending'}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>

              {/* Order Summary */}
              <View style={styles.card}>
                <Text style={styles.heading}>
                  Order Summary
                </Text>

                {order.lines.map((line) => (
                  <View
                    style={styles.row}
                    key={line.menuItemId}
                  >
                    <Text style={styles.food}>
                      {line.quantity} × {line.name}
                    </Text>

                    <Text>
                      Rs. {line.lineTotal}
                    </Text>
                  </View>
                ))}

                <View style={styles.divider} />

                <View style={styles.row}>
                  <Text>Subtotal</Text>

                  <Text>
                    Rs. {order.subtotal}
                  </Text>
                </View>

                <View style={styles.row}>
                  <Text>Delivery fee</Text>

                  <Text>
                    Rs. {order.deliveryFee}
                  </Text>
                </View>

                <View style={styles.row}>
                  <Text style={styles.heading}>
                    Total
                  </Text>

                  <Text style={styles.total}>
                    Rs. {order.total}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.button}
                onPress={() =>
                  router.replace('/orders')
                }
                accessibilityRole="button"
              >
                <Text style={styles.buttonText}>
                  View All Orders
                </Text>
              </TouchableOpacity>
            </>
          )}

        </ScrollView>
      )}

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
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 14,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  status: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  note: {
    color: '#666',
    fontSize: 13,
    lineHeight: 20,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  timelineText: {
    flex: 1,
    gap: 4,
  },
  stage: {
    fontSize: 17,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  food: {
    flex: 1,
    color: '#333',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEE',
  },
  total: {
    color: '#C74900',
    fontWeight: 'bold',
    fontSize: 22,
  },
  error: {
    backgroundColor: '#FEE2E2',
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  errorText: {
    color: '#991B1B',
  },
  button: {
    backgroundColor: '#D94F00',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
