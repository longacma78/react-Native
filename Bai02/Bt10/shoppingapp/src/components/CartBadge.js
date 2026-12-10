import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { selectTotalQuantity } from '../redux/cartSlice';

export default function CartBadge({ onPress }) {
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.icon}>🛒</Text>
      <View
        style={[
          styles.badge,
          totalQuantity === 0 && styles.badgeEmpty,
        ]}
      >
        <Text style={styles.badgeText}>{totalQuantity}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'relative',
    padding: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  icon: {
    fontSize: 22,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  badgeEmpty: {
    backgroundColor: '#9CA3AF',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
});