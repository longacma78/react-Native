import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import LiveLocationCard from './components/LiveLocationCard';
import TripHistoryCard from './components/TripHistoryCard';
import {
  calculateDistanceKm,
  formatDateTime,
  formatDistance,
  formatDuration,
  formatTimeOnly,
} from './utils/geoUtils';

const HISTORY_STORAGE_KEY = '@gps_app_trip_history_v1';
const ACTIVE_TRIP_STORAGE_KEY = '@gps_app_active_trip_v1';

export default function App() {
  const [permissionStatus, setPermissionStatus] = useState('undetermined');
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTrip, setActiveTrip] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [tripHistory, setTripHistory] = useState([]);
  const [statusBanner, setStatusBanner] = useState(
    'Khởi tạo ứng dụng theo dõi GPS...'
  );

  const watchSubscriptionRef = useRef(null);
  const demoIntervalRef = useRef(null);
  const demoPointRef = useRef({
    latitude: 10.776889,
    longitude: 106.700806,
    accuracy: 10,
    timestamp: Date.now(),
  });
  const appStateRef = useRef(AppState.currentState);
  const isTrackingRef = useRef(false);
  const isPausedRef = useRef(false);
  const isDemoModeRef = useRef(false);
  const activeTripRef = useRef(null);
  const pausedByBackgroundRef = useRef(false);

  useEffect(() => {
    isTrackingRef.current = isTracking;
  }, [isTracking]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    isDemoModeRef.current = isDemoMode;
  }, [isDemoMode]);

  useEffect(() => {
    activeTripRef.current = activeTrip;
  }, [activeTrip]);

  // Bộ đếm thời gian (tự dừng khi tạm dừng hành trình)
  useEffect(() => {
    if (!isTracking || !activeTrip || isPaused) return;
    const timer = setInterval(() => {
      const baseMs = activeTrip.accumulatedMs || 0;
      const runningMs = activeTrip.lastResumedAt
        ? Date.now() - activeTrip.lastResumedAt
        : 0;
      setElapsedSeconds(Math.max(0, Math.floor((baseMs + runningMs) / 1000)));
    }, 1000);
    return () => clearInterval(timer);
  }, [isTracking, activeTrip, isPaused]);

  // Dừng theo dõi vị trí (cả GPS thật & Demo Web)
  const stopLocationWatcher = useCallback(() => {
    if (watchSubscriptionRef.current) {
      watchSubscriptionRef.current.remove();
      watchSubscriptionRef.current = null;
    }
    if (demoIntervalRef.current) {
      clearInterval(demoIntervalRef.current);
      demoIntervalRef.current = null;
    }
  }, []);

  // Xử lý điểm tọa độ mới & cộng dồn quãng đường
  const processNewLocationPoint = useCallback(async (point) => {
    setCurrentLocation(point);

    if (
      isTrackingRef.current &&
      !isPausedRef.current &&
      activeTripRef.current
    ) {
      const prevTrip = activeTripRef.current;
      const lastPt = prevTrip.lastPoint;
      const segmentKm = calculateDistanceKm(
        lastPt.latitude,
        lastPt.longitude,
        point.latitude,
        point.longitude
      );

      const validDelta = segmentKm >= 0.001 ? segmentKm : 0;
      const updatedTrip = {
        ...prevTrip,
        totalDistanceKm: prevTrip.totalDistanceKm + validDelta,
        pointsCount: prevTrip.pointsCount + 1,
        lastPoint: validDelta > 0 ? point : lastPt,
        endCoords: point,
      };

      activeTripRef.current = updatedTrip;
      setActiveTrip(updatedTrip);
      await AsyncStorage.setItem(
        ACTIVE_TRIP_STORAGE_KEY,
        JSON.stringify(updatedTrip)
      );
    }
  }, []);

  // Bắt đầu theo dõi thay đổi vị trí liên tục
  const startLocationWatcher = useCallback(async () => {
    stopLocationWatcher();

    if (isDemoModeRef.current) {
      demoIntervalRef.current = setInterval(() => {
        if (!isTrackingRef.current || isPausedRef.current) return;
        const nextPoint = {
          latitude: demoPointRef.current.latitude + 0.00018,
          longitude: demoPointRef.current.longitude + 0.00015,
          accuracy: 8 + Math.floor(Math.random() * 6),
          timestamp: Date.now(),
        };
        demoPointRef.current = nextPoint;
        processNewLocationPoint(nextPoint);
      }, 2000);
      return;
    }

    const sub = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 2500,
        distanceInterval: 3,
      },
      async (location) => {
        const point = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          accuracy: location.coords.accuracy ?? 0,
          timestamp: location.timestamp || Date.now(),
        };
        await processNewLocationPoint(point);
      }
    );

    if (!isTrackingRef.current || isPausedRef.current) {
      sub.remove();
      return;
    }
    watchSubscriptionRef.current = sub;
  }, [stopLocationWatcher, processNewLocationPoint]);

  // Lấy tọa độ hiện tại
  const fetchCurrentPosition = useCallback(async () => {
    if (isDemoModeRef.current) {
      const point = {
        ...demoPointRef.current,
        timestamp: Date.now(),
      };
      demoPointRef.current = point;
      setCurrentLocation(point);
      setStatusBanner(
        `Đã cập nhật vị trí mô phỏng lúc ${formatTimeOnly(Date.now())}.`
      );
      return point;
    }

    try {
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const point = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        accuracy: loc.coords.accuracy ?? 0,
        timestamp: loc.timestamp || Date.now(),
      };
      setCurrentLocation(point);
      setStatusBanner(
        `Cập nhật vị trí thành công lúc ${formatTimeOnly(Date.now())}.`
      );
      return point;
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert('Không thể lấy vị trí trên trình duyệt.');
      } else {
        Alert.alert(
          'Không thể lấy vị trí',
          'Vui lòng kiểm tra và bật dịch vụ GPS trên thiết bị.'
        );
      }
      return null;
    }
  }, []);

  // Yêu cầu quyền truy cập vị trí
  const requestLocationPermission = useCallback(async () => {
    try {
      const { status, canAskAgain } =
        await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);

      if (status !== 'granted') {
        setStatusBanner('Người dùng đã từ chối cấp quyền vị trí.');
        if (Platform.OS === 'web') {
          window.alert(
            'Khung xem trước Web của Expo Snack đang chặn quyền GPS.\n\nBạn hãy quét mã QR bằng app Expo Go trên điện thoại để chạy GPS thật, hoặc bấm nút "Dùng GPS mô phỏng (Demo Web)" để test ngay trên trình duyệt.'
          );
        } else {
          Alert.alert(
            'Quyền vị trí bị từ chối',
            canAskAgain
              ? 'Ứng dụng cần quyền truy cập vị trí để ghi nhận tọa độ và tính quãng đường.'
              : 'Bạn đã từ chối quyền vị trí vĩnh viễn. Vui lòng mở Cài đặt để cấp quyền.',
            [
              { text: 'Đóng', style: 'cancel' },
              { text: 'Mở cài đặt', onPress: () => Linking.openSettings() },
            ]
          );
        }
        return false;
      }

      setStatusBanner('Đã cấp quyền truy cập vị trí.');
      await fetchCurrentPosition();
      return true;
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert('Không thể xin quyền GPS trên trình duyệt.');
      } else {
        Alert.alert('Lỗi quyền vị trí', 'Không thể yêu cầu quyền truy cập GPS.');
      }
      return false;
    }
  }, [fetchCurrentPosition]);

  // Bật chế độ mô phỏng GPS trên Web
  const handleEnableWebDemo = () => {
    setIsDemoMode(true);
    isDemoModeRef.current = true;
    setPermissionStatus('granted');
    const initPoint = {
      ...demoPointRef.current,
      timestamp: Date.now(),
    };
    demoPointRef.current = initPoint;
    setCurrentLocation(initPoint);
    setStatusBanner(
      'Đã bật GPS mô phỏng (Demo Web). Nhấn "Bắt đầu hành trình" để test.'
    );
  };

  // Khởi tạo ứng dụng
  useEffect(() => {
    const initApp = async () => {
      try {
        const [savedHistory, savedActiveTrip] = await Promise.all([
          AsyncStorage.getItem(HISTORY_STORAGE_KEY),
          AsyncStorage.getItem(ACTIVE_TRIP_STORAGE_KEY),
        ]);

        if (savedHistory) {
          setTripHistory(JSON.parse(savedHistory));
        }

        const granted = await requestLocationPermission();

        if (savedActiveTrip) {
          const restoredTrip = JSON.parse(savedActiveTrip);
          setActiveTrip(restoredTrip);
          activeTripRef.current = restoredTrip;

          const restoredPaused = Boolean(restoredTrip.isPaused);
          setIsPaused(restoredPaused);
          isPausedRef.current = restoredPaused;

          const baseMs = restoredTrip.accumulatedMs || 0;
          const runningMs =
            !restoredPaused && restoredTrip.lastResumedAt
              ? Date.now() - restoredTrip.lastResumedAt
              : 0;
          setElapsedSeconds(Math.max(0, Math.floor((baseMs + runningMs) / 1000)));

          if (granted) {
            setIsTracking(true);
            isTrackingRef.current = true;
            if (!restoredPaused) {
              await startLocationWatcher();
              setStatusBanner('Đã khôi phục hành trình đang theo dõi.');
            } else {
              setStatusBanner('Đã khôi phục hành trình ở trạng thái tạm dừng.');
            }
          }
        }
      } catch (e) {
        setStatusBanner('Lỗi khi khôi phục dữ liệu từ thiết bị.');
      }
    };

    initApp();

    return () => {
      stopLocationWatcher();
    };
  }, [requestLocationPermission, startLocationWatcher, stopLocationWatcher]);

  // Theo dõi AppState
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextAppState) => {
        if (nextAppState === 'background' || nextAppState === 'inactive') {
          if (
            isTrackingRef.current &&
            !isPausedRef.current &&
            activeTripRef.current
          ) {
            stopLocationWatcher();
            pausedByBackgroundRef.current = true;
            await AsyncStorage.setItem(
              ACTIVE_TRIP_STORAGE_KEY,
              JSON.stringify(activeTripRef.current)
            );
          }
        } else if (
          (appStateRef.current === 'background' ||
            appStateRef.current === 'inactive') &&
          nextAppState === 'active'
        ) {
          if (!isDemoModeRef.current) {
            const { status } = await Location.getForegroundPermissionsAsync();
            setPermissionStatus(status);
            if (status !== 'granted') return;
          }

          if (
            isTrackingRef.current &&
            !isPausedRef.current &&
            pausedByBackgroundRef.current
          ) {
            pausedByBackgroundRef.current = false;
            await startLocationWatcher();
            setStatusBanner(
              `Ứng dụng hoạt động trở lại — tiếp tục theo dõi GPS lúc ${formatTimeOnly(
                Date.now()
              )}.`
            );
          }
        }
        appStateRef.current = nextAppState;
      }
    );

    return () => subscription.remove();
  }, [startLocationWatcher, stopLocationWatcher]);

  // Bắt đầu hành trình
  const handleStartTrip = async () => {
    if (permissionStatus !== 'granted') {
      const granted = await requestLocationPermission();
      if (!granted) return;
    }

    const startPoint = await fetchCurrentPosition();
    if (!startPoint) return;

    const now = Date.now();
    const newTrip = {
      id: String(now),
      name: `Hành trình #${tripHistory.length + 1}`,
      startTime: now,
      accumulatedMs: 0,
      lastResumedAt: now,
      isPaused: false,
      totalDistanceKm: 0,
      pointsCount: 1,
      startCoords: startPoint,
      lastPoint: startPoint,
      endCoords: startPoint,
    };

    setActiveTrip(newTrip);
    activeTripRef.current = newTrip;
    setElapsedSeconds(0);
    setIsPaused(false);
    isPausedRef.current = false;
    setIsTracking(true);
    isTrackingRef.current = true;

    await AsyncStorage.setItem(
      ACTIVE_TRIP_STORAGE_KEY,
      JSON.stringify(newTrip)
    );
    await startLocationWatcher();
    setStatusBanner('Đang theo dõi hành trình trực tiếp...');
  };

  // Tạm dừng hành trình
  const handlePauseTrip = async () => {
    if (!activeTripRef.current || isPausedRef.current) return;

    stopLocationWatcher();
    pausedByBackgroundRef.current = false;

    const now = Date.now();
    const addedMs = activeTripRef.current.lastResumedAt
      ? now - activeTripRef.current.lastResumedAt
      : 0;

    const updatedTrip = {
      ...activeTripRef.current,
      accumulatedMs: (activeTripRef.current.accumulatedMs || 0) + addedMs,
      lastResumedAt: null,
      isPaused: true,
    };

    activeTripRef.current = updatedTrip;
    setActiveTrip(updatedTrip);
    setIsPaused(true);
    isPausedRef.current = true;
    setElapsedSeconds(
      Math.max(0, Math.floor(updatedTrip.accumulatedMs / 1000))
    );

    await AsyncStorage.setItem(
      ACTIVE_TRIP_STORAGE_KEY,
      JSON.stringify(updatedTrip)
    );
    setStatusBanner(`Đã tạm dừng hành trình lúc ${formatTimeOnly(now)}.`);
  };

  // Tiếp tục hành trình
  const handleResumeTrip = async () => {
    if (!activeTripRef.current || !isPausedRef.current) return;

    const now = Date.now();
    const updatedTrip = {
      ...activeTripRef.current,
      lastResumedAt: now,
      isPaused: false,
    };

    activeTripRef.current = updatedTrip;
    setActiveTrip(updatedTrip);
    setIsPaused(false);
    isPausedRef.current = false;

    await AsyncStorage.setItem(
      ACTIVE_TRIP_STORAGE_KEY,
      JSON.stringify(updatedTrip)
    );
    await startLocationWatcher();
    setStatusBanner(`Đã tiếp tục theo dõi hành trình lúc ${formatTimeOnly(now)}.`);
  };

  // Kết thúc hành trình
  const handleStopTrip = async () => {
    if (!activeTripRef.current) return;

    stopLocationWatcher();
    setIsTracking(false);
    isTrackingRef.current = false;
    setIsPaused(false);
    isPausedRef.current = false;
    pausedByBackgroundRef.current = false;

    const endTime = Date.now();
    const trip = activeTripRef.current;
    const runningMs =
      !trip.isPaused && trip.lastResumedAt ? endTime - trip.lastResumedAt : 0;

    const tripToSave = {
      ...trip,
      endTime,
      durationSeconds: Math.max(
        1,
        Math.floor(((trip.accumulatedMs || 0) + runningMs) / 1000)
      ),
    };

    const updatedHistory = [tripToSave, ...tripHistory];
    setTripHistory(updatedHistory);
    setActiveTrip(null);
    activeTripRef.current = null;
    setElapsedSeconds(0);

    await AsyncStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(updatedHistory)
    );
    await AsyncStorage.removeItem(ACTIVE_TRIP_STORAGE_KEY);

    setStatusBanner('Đã lưu hành trình vào lịch sử thiết bị.');
    const summaryMsg = `${tripToSave.name}\nQuãng đường: ${formatDistance(
      tripToSave.totalDistanceKm
    )}\nThời lượng: ${formatDuration(tripToSave.durationSeconds)}`;

    if (Platform.OS === 'web') {
      window.alert(`Hoàn thành hành trình\n\n${summaryMsg}`);
    } else {
      Alert.alert('Hoàn thành hành trình', summaryMsg);
    }
  };

  // Sao chép thông tin hành trình vào Clipboard
  const handleCopyTrip = async (trip) => {
    const shareText = [
      `📍 ${trip.name} (GPSApp)`,
      `🕒 Bắt đầu: ${formatDateTime(trip.startTime)}`,
      `🏁 Kết thúc: ${formatDateTime(trip.endTime)}`,
      `📏 Tổng quãng đường: ${formatDistance(trip.totalDistanceKm)}`,
      `⏱ Thời lượng: ${formatDuration(trip.durationSeconds)}`,
      `📌 Số tọa độ ghi nhận: ${trip.pointsCount}`,
      `🚩 Điểm đầu: ${trip.startCoords.latitude.toFixed(6)}, ${trip.startCoords.longitude.toFixed(6)}`,
      `🎯 Điểm cuối: ${trip.endCoords.latitude.toFixed(6)}, ${trip.endCoords.longitude.toFixed(6)}`,
    ].join('\n');

    await Clipboard.setStringAsync(shareText);
    setStatusBanner(`Đã sao chép thông tin "${trip.name}" để chia sẻ.`);
    if (Platform.OS === 'web') {
      window.alert('Đã sao chép thông tin hành trình vào Clipboard!');
    } else {
      Alert.alert(
        'Đã sao chép',
        'Thông tin hành trình đã được lưu vào Clipboard để chia sẻ.'
      );
    }
  };

  // Xóa 1 hành trình
  const performDeleteTrip = async (tripId, tripName) => {
    const updated = tripHistory.filter((item) => item.id !== tripId);
    setTripHistory(updated);
    await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
    setStatusBanner(`Đã xóa "${tripName}".`);
  };

  const handleDeleteTrip = (trip) => {
    if (Platform.OS === 'web') {
      if (window.confirm(`Bạn có chắc chắn muốn xóa "${trip.name}" không?`)) {
        performDeleteTrip(trip.id, trip.name);
      }
      return;
    }

    Alert.alert(
      'Xác nhận xóa hành trình',
      `Bạn có chắc chắn muốn xóa "${trip.name}" khỏi lịch sử không?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => performDeleteTrip(trip.id, trip.name),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F1F5F9" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.appTitle}>🛰 GPSApp - Theo dõi hành trình</Text>
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{statusBanner}</Text>
        </View>

        <LiveLocationCard
          permissionStatus={permissionStatus}
          isDemoMode={isDemoMode}
          currentLocation={currentLocation}
          isTracking={isTracking}
          isPaused={isPaused}
          activeTrip={activeTrip}
          elapsedSeconds={elapsedSeconds}
          onRequestPermission={requestLocationPermission}
          onOpenSettings={() => {
            if (Platform.OS === 'web') {
              window.alert(
                'Nút Mở cài đặt chỉ hỗ trợ trên điện thoại Android/iOS.'
              );
            } else {
              Linking.openSettings();
            }
          }}
          onEnableWebDemo={handleEnableWebDemo}
          onRefreshLocation={fetchCurrentPosition}
          onStartTrip={handleStartTrip}
          onPauseTrip={handlePauseTrip}
          onResumeTrip={handleResumeTrip}
          onStopTrip={handleStopTrip}
        />

        <View style={styles.historyHeader}>
          <Text style={styles.sectionTitle}>
            🗂 Lịch sử hành trình ({tripHistory.length})
          </Text>
          {tripHistory.length > 0 && (
            <TouchableOpacity
              onPress={() => {
                if (Platform.OS === 'web') {
                  if (window.confirm('Xóa toàn bộ lịch sử hành trình?')) {
                    setTripHistory([]);
                    AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
                  }
                  return;
                }
                Alert.alert(
                  'Xóa tất cả lịch sử',
                  'Bạn muốn xóa toàn bộ hành trình đã lưu?',
                  [
                    { text: 'Hủy', style: 'cancel' },
                    {
                      text: 'Xóa hết',
                      style: 'destructive',
                      onPress: async () => {
                        setTripHistory([]);
                        await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
                      },
                    },
                  ]
                );
              }}
            >
              <Text style={styles.clearAllText}>Xóa tất cả</Text>
            </TouchableOpacity>
          )}
        </View>

        {tripHistory.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              Chưa có hành trình nào được lưu. Nhấn "Bắt đầu hành trình" để ghi nhận quãng đường di chuyển.
            </Text>
          </View>
        ) : (
          tripHistory.map((trip) => (
            <TripHistoryCard
              key={trip.id}
              trip={trip}
              onCopy={handleCopyTrip}
              onDelete={handleDeleteTrip}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  appTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  statusBox: {
    backgroundColor: '#E0F2FE',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#0284C7',
  },
  statusText: {
    fontSize: 13,
    color: '#0369A1',
    fontWeight: '600',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  clearAllText: {
    fontSize: 13,
    color: '#DC2626',
    fontWeight: '600',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
  },
});