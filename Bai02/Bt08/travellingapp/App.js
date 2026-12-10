import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
  Platform,
  BackHandler,
} from 'react-native';

import TravelHeader from './src/components/TravelHeader';
import HomeScreen from './src/screens/HomeScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import DestinationDetailScreen from './src/screens/DestinationDetailScreen';
import {
  AboutScreen,
  SettingsScreen,
  ContactScreen,
} from './src/screens/DrawerScreens';

const DRAWER_ITEMS = [
  { key: 'MainTabs', label: 'Trang chính', icon: '🏠' },
  { key: 'AboutScreen', label: 'Giới thiệu', icon: 'ℹ️' },
  { key: 'SettingsScreen', label: 'Cài đặt', icon: '⚙️' },
  { key: 'ContactScreen', label: 'Liên hệ', icon: '📞' },
];

export default function App() {
  // State Tab Navigation
  const [activeTab, setActiveTab] = useState('Home');

  // State Drawer Navigation
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeDrawerRoute, setActiveDrawerRoute] = useState('MainTabs');

  // State Stack Navigation (mở màn hình chi tiết địa điểm)
  const [selectedDestination, setSelectedDestination] = useState(null);

  // State Danh sách yêu thích mặc định có 2 địa điểm
  const [favoriteIds, setFavoriteIds] = useState(['dest-1', 'dest-4']);

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectDrawer = (routeKey) => {
    setActiveDrawerRoute(routeKey);
    setSelectedDestination(null);
    setIsDrawerOpen(false);
  };

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const onBackPress = () => {
      if (isDrawerOpen) {
        setIsDrawerOpen(false);
        return true;
      }
      if (selectedDestination) {
        setSelectedDestination(null);
        return true;
      }
      if (activeDrawerRoute !== 'MainTabs') {
        setActiveDrawerRoute('MainTabs');
        return true;
      }
      return false;
    };

    const sub = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => sub.remove();
  }, [isDrawerOpen, selectedDestination, activeDrawerRoute]);

  // Xác định tiêu đề Header
  const getHeaderInfo = () => {
    if (selectedDestination) {
      return {
        title: selectedDestination.name,
        subtitle: selectedDestination.location,
        showBack: true,
      };
    }
    if (activeDrawerRoute === 'AboutScreen') {
      return { title: 'Giới thiệu', subtitle: 'TravellingApp', showBack: false };
    }
    if (activeDrawerRoute === 'SettingsScreen') {
      return { title: 'Cài đặt', subtitle: 'Tùy chỉnh ứng dụng', showBack: false };
    }
    if (activeDrawerRoute === 'ContactScreen') {
      return { title: 'Liên hệ', subtitle: 'Hỗ trợ khách hàng', showBack: false };
    }
    if (activeTab === 'Favorites') {
      return { title: 'Yêu thích', subtitle: 'Địa điểm đã lưu', showBack: false };
    }
    if (activeTab === 'Profile') {
      return { title: 'Cá nhân', subtitle: 'Hồ sơ du lịch', showBack: false };
    }
    return {
      title: 'TravellingApp',
      subtitle: 'Khám phá Việt Nam',
      showBack: false,
    };
  };

  const headerInfo = getHeaderInfo();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0F766E" />

      {/* Header dùng chung */}
      <TravelHeader
        title={headerInfo.title}
        subtitle={headerInfo.subtitle}
        showBack={headerInfo.showBack}
        onBack={() => setSelectedDestination(null)}
        onOpenDrawer={() => setIsDrawerOpen(true)}
      />

      {/* Khu vực nội dung chính (Stack -> Drawer -> Tabs) */}
      <View style={styles.body}>
        {selectedDestination ? (
          <DestinationDetailScreen
            destination={selectedDestination}
            isFavorite={favoriteIds.includes(selectedDestination.id)}
            onToggleFavorite={toggleFavorite}
            onBack={() => setSelectedDestination(null)}
          />
        ) : activeDrawerRoute === 'AboutScreen' ? (
          <AboutScreen onBackHome={() => handleSelectDrawer('MainTabs')} />
        ) : activeDrawerRoute === 'SettingsScreen' ? (
          <SettingsScreen onBackHome={() => handleSelectDrawer('MainTabs')} />
        ) : activeDrawerRoute === 'ContactScreen' ? (
          <ContactScreen onBackHome={() => handleSelectDrawer('MainTabs')} />
        ) : (
          <>
            {activeTab === 'Home' && (
              <HomeScreen
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
                onOpenDetail={(item) => setSelectedDestination(item)}
              />
            )}
            {activeTab === 'Favorites' && (
              <FavoritesScreen
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
                onOpenDetail={(item) => setSelectedDestination(item)}
              />
            )}
            {activeTab === 'Profile' && (
              <ProfileScreen
                favoriteCount={favoriteIds.length}
                onNavigateDrawer={(route) => handleSelectDrawer(route)}
              />
            )}
          </>
        )}
      </View>

      {/* Bottom Tab Navigation (ẩn khi đang ở màn hình chi tiết hoặc màn hình Drawer phụ) */}
      {!selectedDestination && activeDrawerRoute === 'MainTabs' ? (
        <View style={styles.tabBar}>
          <Pressable
            onPress={() => setActiveTab('Home')}
            style={styles.tabItem}
          >
            <Text style={styles.tabIcon}>🏠</Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'Home' && styles.tabLabelActive,
              ]}
            >
              Trang chủ
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('Favorites')}
            style={styles.tabItem}
          >
            <Text style={styles.tabIcon}>❤️</Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'Favorites' && styles.tabLabelActive,
              ]}
            >
              Yêu thích ({favoriteIds.length})
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('Profile')}
            style={styles.tabItem}
          >
            <Text style={styles.tabIcon}>👤</Text>
            <Text
              style={[
                styles.tabLabel,
                activeTab === 'Profile' && styles.tabLabelActive,
              ]}
            >
              Cá nhân
            </Text>
          </Pressable>
        </View>
      ) : null}

      {/* Drawer Navigation Overlay */}
      {isDrawerOpen ? (
        <View style={styles.drawerOverlay}>
          <View style={styles.drawerPanel}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerBrand}>✈️ TravellingApp</Text>
              <Text style={styles.drawerTag}>Menu điều hướng</Text>
            </View>

            <View style={styles.drawerList}>
              {DRAWER_ITEMS.map((item) => {
                const isActive = activeDrawerRoute === item.key;
                return (
                  <Pressable
                    key={item.key}
                    onPress={() => handleSelectDrawer(item.key)}
                    style={({ pressed }) => [
                      styles.drawerItem,
                      isActive && styles.drawerItemActive,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.drawerIcon}>{item.icon}</Text>
                    <Text
                      style={[
                        styles.drawerLabel,
                        isActive && styles.drawerLabelActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Pressable
            style={styles.drawerBackdrop}
            onPress={() => setIsDrawerOpen(false)}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  body: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  tabLabelActive: {
    color: '#0F766E',
    fontWeight: '800',
  },
  drawerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    zIndex: 50,
  },
  drawerPanel: {
    width: 265,
    backgroundColor: '#FFFFFF',
    height: '100%',
    elevation: 10,
  },
  drawerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
  },
  drawerHeader: {
    backgroundColor: '#0F766E',
    paddingTop: Platform.OS === 'ios' ? 56 : 36,
    paddingBottom: 22,
    paddingHorizontal: 20,
  },
  drawerBrand: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  drawerTag: {
    fontSize: 13,
    color: '#CCFBF1',
    marginTop: 4,
  },
  drawerList: {
    padding: 12,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginBottom: 6,
  },
  drawerItemActive: {
    backgroundColor: '#CCFBF1',
  },
  drawerIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  drawerLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  drawerLabelActive: {
    color: '#0F766E',
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.75,
  },
});