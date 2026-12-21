import { useState } from 'react';
import { Image, StyleSheet, View, Text, type StyleProp, type ImageStyle } from 'react-native';

export default function FoodImage({ uri, label, style }: {
  uri: string;
  label: string;
  style: StyleProp<Pick<ImageStyle, 'width' | 'height' | 'borderRadius'>>;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <View style={[styles.fallback, style]}>
        <Text style={styles.emoji}>🍽️</Text>
        <Text numberOfLines={1} style={styles.label}>Image unavailable</Text>
      </View>
    );
  }

  return (
    <Image
      accessibilityLabel={label}
      source={{ uri }}
      style={[styles.image, style]}
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  image: { backgroundColor: '#F0ECE8' },
  fallback: {
    backgroundColor: '#F0ECE8',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  emoji: { fontSize: 28 },
  label: { fontSize: 10, color: '#625D58', textAlign: 'center' },
});
