
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import FoodCard from '../components/FoodCard';
import { ALL_CATEGORY } from '../data/menu';
import { useCartStore } from '../store/cartStore';
import { useMenuStore } from '../store/menuStore';
import BottomNav from '../components/BottomNav';

export default function HomeScreen() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] =
    useState(ALL_CATEGORY);

  const {
    items,
    status,
    error,
    loadMenu,
  } = useMenuStore();

  const cartCount = useCartStore((state) =>
    state.items.reduce(
      (total, line) => total + line.quantity,
      0
    )
  );

  useEffect(() => {
    void loadMenu();
  }, [loadMenu]);

  const categories = [
    ALL_CATEGORY,
    ...new Set(items.map((item) => item.category)),
  ];

  const activeCategory = categories.includes(
    selectedCategory
  )
    ? selectedCategory
    : ALL_CATEGORY;

  const filteredItems =
    activeCategory === ALL_CATEGORY
      ? items
      : items.filter(
          (item) => item.category === activeCategory
        );

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.logo}>
            FoodGo
          </Text>

          <Text style={styles.greeting}>
            What would you like to eat?
          </Text>
        </View>

        {/* Order History Button */}
        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() => router.push('/orders')}
          accessibilityRole="button"
          accessibilityLabel="My orders"
        >
          <Ionicons
            name="receipt-outline"
            size={26}
            color="#C74900"
          />

          <Text style={styles.cartCount}>
            Orders
          </Text>
        </TouchableOpacity>

        {/* Cart Button */}
        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() => router.push('/cart')}
          accessibilityRole="button"
          accessibilityLabel={
            'Cart, ' + cartCount + ' items'
          }
        >
          <Ionicons
            name="cart-outline"
            size={28}
            color="#C74900"
          />

          <Text style={styles.cartCount}>
            {cartCount}
          </Text>
        </TouchableOpacity>
      </View>

      {(
        status === 'idle' ||
        (status === 'loading' && items.length === 0)
      ) ? (

        <View style={styles.message}>
          <ActivityIndicator
            size="large"
            color="#D94F00"
          />

          <Text style={styles.messageText}>
            Loading menu…
          </Text>
        </View>

      ) : status === 'error' ? (

        <View style={styles.message}>
          <Ionicons
            name="cloud-offline-outline"
            size={42}
            color="#777"
          />

          <Text style={styles.messageTitle}>
            Menu could not load
          </Text>

          <Text style={styles.messageText}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.retry}
            onPress={() => void loadMenu()}
            accessibilityRole="button"
          >
            <Text style={styles.retryText}>
              Retry
            </Text>
          </TouchableOpacity>
        </View>

      ) : (

        <FlatList
          data={filteredItems}

          keyExtractor={(item) => item.id}

          showsVerticalScrollIndicator={false}

          contentContainerStyle={styles.list}

          refreshing={status === 'loading'}

          onRefresh={() => void loadMenu()}

          ListHeaderComponent={
            <>
              <View style={styles.banner}>
                <Text style={styles.bannerTitle}>
                  Freshly prepared.
                </Text>

                <Text style={styles.bannerText}>
                  Your favourites, delivered to you.
                </Text>
              </View>

              <Text style={styles.sectionTitle}>
                Categories
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categories}
              >
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected: activeCategory === category,
                    }}
                    style={[
                      styles.categoryButton,
                      activeCategory === category &&
                        styles.activeCategory,
                    ]}
                    onPress={() =>
                      setSelectedCategory(category)
                    }
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        activeCategory === category &&
                          styles.activeCategoryText,
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <Text style={styles.sectionTitle}>
                Our Menu
              </Text>
            </>
          }

          renderItem={({ item }) => (
            <FoodCard
              item={item}
              onPress={() =>
                router.push({
                  pathname: '/food/[id]',
                  params: { id: item.id },
                })
              }
            />
          )}

          ListEmptyComponent={
            <Text style={styles.messageText}>
              No food items available.
            </Text>
          }
        />
      )}
    <BottomNav active="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  headerText: {
    flex: 1,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#C74900',
  },
  greeting: {
    fontSize: 14,
    color: '#626262',
    marginTop: 5,
  },
  cartIcon: {
    backgroundColor: '#FFF0E5',
    padding: 10,
    borderRadius: 14,
  },
  cartCount: {
    textAlign: 'center',
    color: '#C74900',
    fontWeight: 'bold',
  },
  banner: {
    backgroundColor: '#D94F00',
    borderRadius: 18,
    padding: 22,
    marginBottom: 20,
  },
  bannerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFF',
  },
  bannerText: {
    color: '#FFF',
    fontSize: 14,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
  },
  categories: {
    paddingBottom: 20,
    paddingRight: 2,
    gap: 10,
  },
  categoryButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 25,
  },
  activeCategory: {
    backgroundColor: '#D94F00',
  },
  categoryText: {
    color: '#555',
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#FFF',
  },
  list: {
    paddingBottom: 20,
  },
  message: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    padding: 20,
  },
  messageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
  },
  messageText: {
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  retry: {
    backgroundColor: '#D94F00',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
  },
  retryText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
