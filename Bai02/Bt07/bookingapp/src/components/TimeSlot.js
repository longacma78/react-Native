import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TimeSlot({ slots, selectedTime, onSelectTime }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>🕒 Chọn khung giờ</Text>
      <View style={styles.grid}>
        {slots.map((slot) => {
          const isSelected = selectedTime === slot;
          return (
            <Pressable
              key={slot}
              onPress={() => onSelectTime(slot)}
              style={({ pressed }) => [
                styles.slotBtn,
                isSelected && styles.slotBtnActive,
                pressed && styles.slotPressed,
              ]}
            >
              <Text style={[styles.slotText, isSelected && styles.slotTextActive]}>
                {slot}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 18,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  slotBtn: {
    width: '23.5%',
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    marginBottom: 10,
  },
  slotBtnActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  slotPressed: {
    opacity: 0.85,
  },
  slotText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  slotTextActive: {
    color: '#FFFFFF',
  },
});