import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Platform,
  StatusBar,
  BackHandler,
} from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import ServiceDetailScreen from './src/screens/ServiceDetailScreen';
import BookingScreen from './src/screens/BookingScreen';
import ConfirmationScreen from './src/screens/ConfirmationScreen';

const SCREEN_CONFIG = {
  HomeScreen: {
    component: HomeScreen,
    title: 'BookingApp',
  },
  ServiceDetailScreen: {
    component: ServiceDetailScreen,
    title: 'Chi tiết dịch vụ',
  },
  BookingScreen: {
    component: BookingScreen,
    title: 'Đặt lịch hẹn',
  },
  ConfirmationScreen: {
    component: ConfirmationScreen,
    title: 'Xác nhận đặt lịch',
  },
};

const HEADER_TOP_PADDING =
  Platform.OS === 'ios'
    ? 52
    : Platform.OS === 'android'
    ? (StatusBar.currentHeight || 24) + 10
    : 14;

export default function App() {
  const [stack, setStack] = useState([{ name: 'HomeScreen', params: {} }]);

  const navigate = useCallback((name, params = {}) => {
    setStack((prev) => [...prev, { name, params }]);
  }, []);

  const goBack = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const popToTop = useCallback(() => {
    setStack((prev) => [prev[0]]);
  }, []);

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const onBackPress = () => {
      if (stack.length > 1) {
        goBack();
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );
    return () => subscription.remove();
  }, [stack.length, goBack]);

  const currentScreen = stack[stack.length - 1];
  const currentTitle =
    SCREEN_CONFIG[currentScreen.name]?.title || 'BookingApp';
  const canGoBack = stack.length > 1;

  const navigation = { navigate, goBack, popToTop };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Thanh Header của Stack Navigation */}
      <View style={styles.header}>
        {canGoBack ? (
          <Pressable
            onPress={goBack}
            style={({ pressed }) => [
              styles.backBtn,
              pressed && styles.backBtnPressed,
            ]}
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        ) : (
          <View style={styles.headerSpacer} />
        )}

        <Text style={styles.headerTitle} numberOfLines={1}>
          {currentTitle}
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      {/* Ngăn xếp các màn hình (giữ state khi quay lại) */}
      <View style={styles.screenContainer}>
        {stack.map((screen, index) => {
          const ScreenComponent = SCREEN_CONFIG[screen.name]?.component;
          if (!ScreenComponent) return null;
          const isFocused = index === stack.length - 1;

          return (
            <View
              key={`${screen.name}-${index}`}
              style={[styles.screenLayer, !isFocused && styles.hiddenLayer]}
            >
              <ScreenComponent
                navigation={navigation}
                route={{ name: screen.name, params: screen.params }}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingTop: HEADER_TOP_PADDING,
    paddingBottom: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnPressed: {
    opacity: 0.7,
  },
  backIcon: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerSpacer: {
    width: 38,
  },
  screenContainer: {
    flex: 1,
  },
  screenLayer: {
    flex: 1,
  },
  hiddenLayer: {
    display: 'none',
  },
});