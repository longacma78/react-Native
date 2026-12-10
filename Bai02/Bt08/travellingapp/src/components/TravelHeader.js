import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

const TOP_PADDING =
  Platform.OS === 'ios'
    ? 52
    : Platform.OS === 'android'
    ? (StatusBar.currentHeight || 24) + 10
    : 14;

export default function TravelHeader({
  title,
  subtitle,
  showBack,
  onBack,
  onOpenDrawer,
}) {
  return (
    <View style={styles.container}>
      {showBack ? (
        <Pressable
          onPress={onBack}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
        >
          <Text style={styles.iconText}>←</Text>
        </Pressable>
      ) : (
        <Pressable
          onPress={onOpenDrawer}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
        >
          <Text style={styles.iconText}>☰</Text>
        </Pressable>
      )}

      <View style={styles.titleBox}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.rightBadge}>
        <Text style={styles.rightBadgeText}>✈️</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0F766E',
    paddingTop: TOP_PADDING,
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
  iconText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  titleBox: {
    flex: 1,
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 12,
    color: '#CCFBF1',
    marginTop: 1,
  },
  rightBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightBadgeText: {
    fontSize: 18,
  },
});