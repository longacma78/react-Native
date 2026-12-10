import React, { useRef } from 'react';
import {
  Text,
  TouchableWithoutFeedback,
  Animated,
  StyleSheet,
  View,
} from 'react-native';

export default function DeckCard({ deck, onSelect }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={() => onSelect(deck)}
    >
      <Animated.View
        style={[
          styles.card,
          { borderLeftColor: deck.color, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <View style={styles.headerRow}>
          <Text style={styles.title}>{deck.title}</Text>
          <View style={[styles.badge, { backgroundColor: deck.color + '20' }]}>
            <Text style={[styles.badgeText, { color: deck.color }]}>
              {deck.cards.length} thẻ
            </Text>
          </View>
        </View>
        <Text style={styles.description}>{deck.description}</Text>
        <Text style={[styles.cta, { color: deck.color }]}>Bắt đầu học →</Text>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderLeftWidth: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  cta: {
    fontSize: 14,
    fontWeight: '600',
  },
});