import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
  BackHandler,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import ProfileScreen from './screens/ProfileScreen';

const TAB_CONFIG = [
  {
    key: 'HomeTab',
    title: 'Trang chủ',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    key: 'ListTab',
    title: 'Danh sách',
    icon: 'list-outline',
    activeIcon: 'list',
  },
  {
    key: 'ProfileTab',
    title: 'Cá nhân',
    icon: 'person-outline',
    activeIcon: 'person',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('HomeTab');
  const [stack, setStack] = useState([]);

  // Đối tượng navigation hoạt động tương tự React Navigation
  const navigation = {
    navigate: (screenName, params = {}) => {
      if (
        screenName === 'HomeTab' ||
        screenName === 'ListTab' ||
        screenName === 'ProfileTab'
      ) {
        setStack([]);
        setActiveTab(screenName);
      } else {
        setStack((prev) => [...prev, { name: screenName, params }]);
      }
    },
    goBack: () => {
      setStack((prev) => prev.slice(0, -1));
    },
  };

  // Hỗ trợ nút Back vật lý trên điện thoại Android
  useEffect(() => {
    const onBackPress = () => {
      if (stack.length > 0) {
        navigation.goBack();
        return true;
      }
      return false;
    };
    const sub = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => sub.remove();
  }, [stack]);

  const currentStackScreen =
    stack.length > 0 ? stack[stack.length - 1] : null;

  const currentTabInfo = TAB_CONFIG.find((t) => t.key === activeTab);
  const headerTitle = currentStackScreen
    ? 'Chi tiết'
    : currentTabInfo.title;

  const renderMainScreen = () => {
    if (currentStackScreen && currentStackScreen.name === 'Detail') {
      return (
        <DetailScreen
          route={{ params: currentStackScreen.params }}
          navigation={navigation}
        />
      );
    }

    switch (activeTab) {
      case 'ListTab':
        return <ListScreen navigation={navigation} />;
      case 'ProfileTab':
        return <ProfileScreen navigation={navigation} />;
      case 'HomeTab':
      default:
        return <HomeScreen navigation={navigation} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

      {/* Header của Stack / Tab */}
      <View style={styles.header}>
        {currentStackScreen ? (
          <TouchableOpacity
            style={styles.backIconBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        ) : (
          <View style={styles.headerSpacer} />
        )}

        <Text style={styles.headerTitle}>{headerTitle}</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Nội dung màn hình hiện tại */}
      <View style={styles.body}>{renderMainScreen()}</View>

      {/* Thanh Bottom Tab Navigation (ẩn khi đang ở màn hình Chi tiết) */}
      {!currentStackScreen && (
        <View style={styles.tabBar}>
          {TAB_CONFIG.map((tab) => {
            const isFocused = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tabItem}
                activeOpacity={0.7}
                onPress={() => setActiveTab(tab.key)}
              >
                <Ionicons
                  name={isFocused ? tab.activeIcon : tab.icon}
                  size={22}
                  color={isFocused ? '#4F46E5' : '#6B7280'}
                />
                <Text
                  style={[
                    styles.tabLabel,
                    { color: isFocused ? '#4F46E5' : '#6B7280' },
                  ]}
                >
                  {tab.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

const TOP_PADDING =
  Platform.OS === 'ios'
    ? 44
    : Platform.OS === 'android'
    ? StatusBar.currentHeight || 24
    : 0;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#4F46E5',
    paddingTop: TOP_PADDING,
    height: 56 + TOP_PADDING,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    elevation: 4,
  },
  backIconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  body: {
    flex: 1,
    overflow: 'hidden',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    height: 64,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
});