import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  AppState,
  Platform,
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { Ionicons } from '@expo/vector-icons';

const formatTime = () => {
  return new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

const getNetworkTypeLabel = (type) => {
  switch (type) {
    case 'wifi':
      return 'Wi-Fi (wifi)';
    case 'cellular':
      return 'Mạng di động (cellular)';
    case 'ethernet':
      return 'Mạng dây (ethernet)';
    case 'none':
      return 'Không có mạng (none)';
    case 'vpn':
      return 'VPN (vpn)';
    default:
      return `Khác / Không xác định (${type || 'unknown'})`;
  }
};

function DeviceMonitor({ events, onAddEvent }) {
  const [appState, setAppState] = useState(AppState.currentState);
  const [isConnected, setIsConnected] = useState(true);
  const [connectionType, setConnectionType] = useState('wifi');
  const [networkOverride, setNetworkOverride] = useState(null); // null | 'online' | 'offline'

  const [lastBackgroundTime, setLastBackgroundTime] = useState('Chưa ghi nhận');
  const [lastForegroundTime, setLastForegroundTime] = useState('Chưa ghi nhận');

  const appStateRef = useRef(AppState.currentState);
  const prevNetRef = useRef({ isConnected: null, type: null });

  useEffect(() => {
    // 1. Lắng nghe AppState (Foreground / Background)
    const appStateSubscription = AppState.addEventListener('change', (nextAppState) => {
      const thoiGian = formatTime();
      const prevState = appStateRef.current;

      if (nextAppState === 'background') {
        setLastBackgroundTime(thoiGian);
        onAddEvent({
          id: `${Date.now()}-bg`,
          title: 'Ứng dụng chuyển sang Background',
          detail: `Từ "${prevState}" → "background"`,
          time: thoiGian,
          color: '#D97706',
          bg: '#FEF3C7',
          icon: 'moon-outline',
        });
      } else if (
        (prevState === 'background' || prevState === 'inactive') &&
        nextAppState === 'active'
      ) {
        setLastForegroundTime(thoiGian);
        onAddEvent({
          id: `${Date.now()}-fg`,
          title: 'Ứng dụng quay lại Foreground',
          detail: `Từ "${prevState}" → "active"`,
          time: thoiGian,
          color: '#2563EB',
          bg: '#DBEAFE',
          icon: 'sunny-outline',
        });
      } else if (prevState !== nextAppState) {
        onAddEvent({
          id: `${Date.now()}-state`,
          title: `Thay đổi AppState: ${nextAppState}`,
          detail: `Từ "${prevState}" → "${nextAppState}"`,
          time: thoiGian,
          color: '#64748B',
          bg: '#E2E8F0',
          icon: 'phone-portrait-outline',
        });
      }

      appStateRef.current = nextAppState;
      setAppState(nextAppState);
    });

    // Cập nhật khi mạng thật thay đổi
    const updateNetworkState = (connected, type) => {
      const thoiGian = formatTime();
      setIsConnected(connected);
      setConnectionType(type);

      if (
        prevNetRef.current.isConnected !== connected ||
        prevNetRef.current.type !== type
      ) {
        const isFirstRun = prevNetRef.current.isConnected === null;
        if (!isFirstRun) {
          setNetworkOverride(null);
        }

        onAddEvent({
          id: `${Date.now()}-net-${Math.random()}`,
          title: isFirstRun
            ? connected
              ? 'Khởi tạo: Đã kết nối mạng'
              : 'Khởi tạo: Mất kết nối mạng'
            : connected
            ? 'Đã kết nối lại mạng'
            : 'Mất kết nối mạng',
          detail: `Loại kết nối: ${getNetworkTypeLabel(type)}`,
          time: thoiGian,
          color: connected ? '#16A34A' : '#DC2626',
          bg: connected ? '#DCFCE7' : '#FEE2E2',
          icon: connected ? 'wifi-outline' : 'cloud-offline-outline',
        });
      }

      prevNetRef.current = { isConnected: connected, type };
    };

    // 2. Lắng nghe NetInfo tự động
    const unsubscribeNetInfo = NetInfo.addEventListener((state) => {
      const connected =
        Boolean(state.isConnected) && state.isInternetReachable !== false;
      const type = connected ? state.type || 'unknown' : 'none';
      updateNetworkState(connected, type);
    });

    // 3. Lắng nghe thêm online/offline trên Web
    const handleWebOnline = () => updateNetworkState(true, 'wifi');
    const handleWebOffline = () => updateNetworkState(false, 'none');

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.addEventListener('online', handleWebOnline);
      window.addEventListener('offline', handleWebOffline);
    }

    // 4. Hủy toàn bộ listener khi Component bị unmount
    return () => {
      appStateSubscription.remove();
      unsubscribeNetInfo();
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        window.removeEventListener('online', handleWebOnline);
        window.removeEventListener('offline', handleWebOffline);
      }
    };
  }, [onAddEvent]);

  const effectiveConnected =
    networkOverride === 'online'
      ? true
      : networkOverride === 'offline'
      ? false
      : isConnected;

  const effectiveType =
    networkOverride === 'offline'
      ? 'none'
      : networkOverride === 'online'
      ? connectionType !== 'none'
        ? connectionType
        : 'wifi'
      : connectionType;

  // Nhấn nút Kết nối (chuyển sang màu xanh)
  const handleConnect = () => {
    if (effectiveConnected) return;
    const type = connectionType !== 'none' ? connectionType : 'wifi';
    setNetworkOverride('online');
    onAddEvent({
      id: `${Date.now()}-btn-on`,
      title: 'Đã kết nối mạng',
      detail: `Loại kết nối: ${getNetworkTypeLabel(type)}`,
      time: formatTime(),
      color: '#16A34A',
      bg: '#DCFCE7',
      icon: 'wifi-outline',
    });
  };

  // Nhấn nút Ngắt kết nối (chuyển sang màu đỏ)
  const handleDisconnect = () => {
    if (!effectiveConnected) return;
    setNetworkOverride('offline');
    onAddEvent({
      id: `${Date.now()}-btn-off`,
      title: 'Mất kết nối mạng',
      detail: 'Loại kết nối: Không có mạng (none)',
      time: formatTime(),
      color: '#DC2626',
      bg: '#FEE2E2',
      icon: 'cloud-offline-outline',
    });
  };

  // Màu sắc: Xanh khi có kết nối mạng, Đỏ khi mất kết nối
  const netTheme = effectiveConnected
    ? {
        main: '#16A34A',
        bg: '#F0FDF4',
        badgeBg: '#DCFCE7',
        text: '#166534',
        label: 'ĐANG KẾT NỐI MẠNG',
        icon: 'wifi',
      }
    : {
        main: '#DC2626',
        bg: '#FEF2F2',
        badgeBg: '#FEE2E2',
        text: '#991B1B',
        label: 'MẤT KẾT NỐI MẠNG',
        icon: 'cloud-offline',
      };

  const getAppStateBadge = () => {
    if (appState === 'active') {
      return { text: 'Đang hoạt động (active)', bg: '#DBEAFE', color: '#1D4ED8', icon: 'pulse' };
    }
    if (appState === 'background') {
      return { text: 'Chạy nền (background)', bg: '#FEF3C7', color: '#B45309', icon: 'moon' };
    }
    return { text: `Không hoạt động (${appState})`, bg: '#E2E8F0', color: '#475569', icon: 'pause' };
  };

  const appBadge = getAppStateBadge();

  return (
    <View>
      {/* Card Trạng thái mạng (Xanh / Đỏ) */}
      <View
        style={[
          styles.networkCard,
          { backgroundColor: netTheme.bg, borderColor: netTheme.main },
        ]}
      >
        <View style={styles.networkTopRow}>
          <View style={[styles.networkIconCircle, { backgroundColor: netTheme.main }]}>
            <Ionicons name={netTheme.icon} size={26} color="#FFFFFF" />
          </View>

          <View style={styles.networkInfo}>
            <Text style={[styles.networkTitle, { color: netTheme.text }]}>
              {netTheme.label}
            </Text>
            <Text style={styles.networkTypeText}>
              Loại kết nối:{' '}
              <Text style={styles.boldText}>{getNetworkTypeLabel(effectiveType)}</Text>
            </Text>
          </View>

          <View style={[styles.networkBadge, { backgroundColor: netTheme.badgeBg }]}>
            <View style={[styles.dot, { backgroundColor: netTheme.main }]} />
            <Text style={[styles.networkBadgeText, { color: netTheme.text }]}>
              {effectiveConnected ? 'Online' : 'Offline'}
            </Text>
          </View>
        </View>

        {/* 2 nút chuyển trạng thái: Kết nối (Xanh) & Ngắt kết nối (Đỏ) */}
        <View style={styles.netActionRow}>
          <TouchableOpacity
            style={[
              styles.netActionBtn,
              { backgroundColor: '#16A34A', opacity: effectiveConnected ? 0.5 : 1 },
            ]}
            onPress={handleConnect}
            disabled={effectiveConnected}
            activeOpacity={0.8}
          >
            <Ionicons name="wifi-outline" size={16} color="#FFFFFF" />
            <Text style={styles.netActionBtnText}>Kết nối</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.netActionBtn,
              { backgroundColor: '#DC2626', opacity: !effectiveConnected ? 0.5 : 1 },
            ]}
            onPress={handleDisconnect}
            disabled={!effectiveConnected}
            activeOpacity={0.8}
          >
            <Ionicons name="cloud-offline-outline" size={16} color="#FFFFFF" />
            <Text style={styles.netActionBtnText}>Ngắt kết nối</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Card Trạng thái hoạt động của ứng dụng (AppState) */}
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.sectionLabel}>TRẠNG THÁI ỨNG DỤNG (APPSTATE)</Text>
          <View style={[styles.stateBadge, { backgroundColor: appBadge.bg }]}>
            <Ionicons name={appBadge.icon} size={14} color={appBadge.color} />
            <Text style={[styles.stateBadgeText, { color: appBadge.color }]}>
              {appBadge.text}
            </Text>
          </View>
        </View>

        <View style={styles.timeRow}>
          <View style={styles.timeBox}>
            <View style={styles.timeLabelRow}>
              <Ionicons name="moon-outline" size={15} color="#D97706" />
              <Text style={styles.timeLabel}>Vào Background</Text>
            </View>
            <Text style={styles.timeValue}>{lastBackgroundTime}</Text>
          </View>

          <View style={styles.timeBox}>
            <View style={styles.timeLabelRow}>
              <Ionicons name="sunny-outline" size={15} color="#2563EB" />
              <Text style={styles.timeLabel}>Lại Foreground</Text>
            </View>
            <Text style={styles.timeValue}>{lastForegroundTime}</Text>
          </View>
        </View>
      </View>

      {/* Lịch sử 5 sự kiện gần nhất */}
      <View style={styles.card}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.sectionLabel}>LỊCH SỬ 5 SỰ KIỆN GẦN NHẤT</Text>
          <Text style={styles.countText}>{events.length}/5 sự kiện</Text>
        </View>

        {events.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Chưa có sự kiện nào được ghi nhận.</Text>
          </View>
        ) : (
          events.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.eventRow,
                index === events.length - 1 && { borderBottomWidth: 0, paddingBottom: 0 },
              ]}
            >
              <View style={[styles.eventIconBox, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>

              <View style={styles.eventContent}>
                <View style={styles.eventTopLine}>
                  <Text style={styles.eventTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.eventTime}>{item.time}</Text>
                </View>
                <Text style={styles.eventDetail}>{item.detail}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </View>
  );
}

export default function App() {
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [events, setEvents] = useState([]);

  const handleAddEvent = React.useCallback((newEvent) => {
    setEvents((prev) => [newEvent, ...prev].slice(0, 5));
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1D4ED8" barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.wrapper}>
          <View style={styles.header}>
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />
            <View style={styles.logoBadge}>
              <Ionicons name="hardware-chip-outline" size={26} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>DEVICE STATE APP</Text>
            <Text style={styles.subtitle}>Bài 03 - BT05 • AppState & NetInfo API</Text>
          </View>

          <View style={styles.content}>
            <TouchableOpacity
              style={[
                styles.toggleBtn,
                { backgroundColor: isMonitoring ? '#EFF6FF' : '#FEF2F2' },
              ]}
              onPress={() => setIsMonitoring((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={isMonitoring ? 'radio-button-on' : 'power'}
                size={18}
                color={isMonitoring ? '#2563EB' : '#DC2626'}
              />
              <Text
                style={[
                  styles.toggleBtnText,
                  { color: isMonitoring ? '#1D4ED8' : '#DC2626' },
                ]}
              >
                {isMonitoring
                  ? 'Đang bật theo dõi tự động (Nhấn để Unmount & hủy Listener)'
                  : 'Đã Unmount & hủy Listener (Nhấn để bật lại)'}
              </Text>
            </TouchableOpacity>

            {isMonitoring ? (
              <DeviceMonitor events={events} onAddEvent={handleAddEvent} />
            ) : (
              <View style={styles.unmountedCard}>
                <Ionicons name="close-circle-outline" size={44} color="#DC2626" />
                <Text style={styles.unmountedTitle}>Component đã bị Unmount</Text>
                <Text style={styles.unmountedDesc}>
                  Hàm cleanup trong useEffect đã chạy: đã hủy lắng nghe AppState và NetInfo
                  (cũng như listener online/offline trên Web).
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.footer}>React Native • Bài 03 - BT05 (DeviceStateApp)</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const cardShadow = Platform.select({
  web: { boxShadow: '0px 6px 20px rgba(15, 23, 42, 0.06)' },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: Platform.OS === 'web' ? 24 : 0,
    paddingHorizontal: Platform.OS === 'web' ? 16 : 0,
  },
  wrapper: {
    width: '100%',
    maxWidth: 520,
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: Platform.OS === 'web' ? 24 : 0,
    overflow: 'hidden',
    ...Platform.select({
      web: { boxShadow: '0px 16px 40px rgba(15, 23, 42, 0.1)' },
      default: {},
    }),
  },
  header: {
    backgroundColor: '#1D4ED8',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 24) + 18 : 34,
    paddingBottom: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  decorCircle1: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -60,
    right: -30,
  },
  decorCircle2: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -30,
    left: -20,
  },
  logoBadge: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  subtitle: {
    color: '#DBEAFE',
    fontSize: 13.5,
    marginTop: 5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
    gap: 8,
  },
  toggleBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    flexShrink: 1,
  },
  networkCard: {
    borderRadius: 18,
    padding: 18,
    borderWidth: 2,
    marginBottom: 16,
    ...cardShadow,
  },
  networkTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  networkIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  networkInfo: {
    flex: 1,
  },
  networkTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  networkTypeText: {
    fontSize: 13,
    color: '#334155',
    marginTop: 4,
  },
  boldText: {
    fontWeight: '700',
    color: '#0F172A',
  },
  networkBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  networkBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  netActionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  netActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 12,
    gap: 6,
  },
  netActionBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
    ...cardShadow,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.8,
  },
  countText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
  },
  stateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    gap: 5,
  },
  stateBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  timeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  timeBox: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  timeLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 6,
  },
  timeLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#475569',
  },
  timeValue: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  emptyBox: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
  },
  emptyText: {
    fontSize: 13,
    color: '#64748B',
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  eventIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  eventContent: {
    flex: 1,
  },
  eventTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  eventTitle: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  eventTime: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#64748B',
  },
  eventDetail: {
    fontSize: 12.5,
    color: '#475569',
    marginTop: 2,
  },
  unmountedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
    ...cardShadow,
  },
  unmountedTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#991B1B',
    marginTop: 10,
    marginBottom: 8,
  },
  unmountedDesc: {
    fontSize: 13.5,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    paddingVertical: 16,
    fontSize: 12,
    fontWeight: '500',
  },
});