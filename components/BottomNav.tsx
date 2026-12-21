import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCartStore } from '../store/cartStore';

type Tab = 'home' | 'cart' | 'orders';

const tabs = [
  {
    key: 'home',
    label: 'Home',
    href: '/',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    key: 'cart',
    label: 'Cart',
    href: '/cart',
    icon: 'cart-outline',
    activeIcon: 'cart',
  },
  {
    key: 'orders',
    label: 'Orders',
    href: '/orders',
    icon: 'receipt-outline',
    activeIcon: 'receipt',
  },
] as const;

export default function BottomNav({ active }: { active: Tab }) {
  const router = useRouter();

  const count = useCartStore(state =>
    state.items.reduce(
      (sum, line) => sum + line.quantity,
      0
    )
  );

  return (
    <View style={styles.bar} accessibilityRole="tablist">
      {tabs.map(tab => {
        const selected = active === tab.key;
        const color = selected ? '#C74900' : '#666';

        return (
          <Pressable
            key={tab.key}
            style={styles.tab}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={
              tab.key === 'cart'
                ? 'Cart, ' + count + ' items'
                : tab.label
            }
            onPress={() => {
              if (!selected) {
                router.navigate(tab.href);
              }
            }}
          >
            <View
              style={[
                styles.iconWrap,
                selected && styles.activeIconWrap,
              ]}
            >
              <Ionicons
                name={selected ? tab.activeIcon : tab.icon}
                size={24}
                color={color}
              />

              {tab.key === 'cart' && count > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {count > 99 ? '99+' : count}
                  </Text>
                </View>
              )}
            </View>

            <Text
              style={[
                styles.label,
                { color },
                selected && styles.selectedLabel,
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 6,
  },

  tab: {
    flex: 1,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  iconWrap: {
    width: 50,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },

  activeIconWrap: {
    backgroundColor: '#FFF0E5',
  },

  label: {
    fontSize: 12,
    fontWeight: '500',
  },

  selectedLabel: {
    fontWeight: '700',
  },

  badge: {
    position: 'absolute',
    top: -5,
    right: 0,
    backgroundColor: '#C74900',
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFF',
  },
});