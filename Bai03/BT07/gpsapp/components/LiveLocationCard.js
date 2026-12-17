import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatDateTime, formatDistance, formatDuration } from '../utils/geoUtils';

export default function LiveLocationCard({
  permissionStatus,
  isDemoMode,
  currentLocation,
  isTracking,
  isPaused,
  activeTrip,
  elapsedSeconds,
  onRequestPermission,
  onOpenSettings,
  onEnableWebDemo,
  onRefreshLocation,
  onStartTrip,
  onPauseTrip,
  onResumeTrip,
  onStopTrip,
}) {
  const isGranted = permissionStatus === 'granted';

  const getBadgeStyle = () => {
    if (isTracking && isPaused) return styles.badgePaused;
    if (isTracking) return styles.badgeTracking;
    return styles.badgeIdle;
  };

  const getBadgeLabel = () => {
    if (isTracking && isPaused) return 'Đang tạm dừng';
    if (isTracking) return 'Đang ghi hành trình';
    if (isDemoMode) return 'Demo Web';
    return 'Chờ bắt đầu';
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>📍 Vị trí & Theo dõi hành trình</Text>
        <View style={[styles.badge, getBadgeStyle()]}>
          <Text style={styles.badgeText}>{getBadgeLabel()}</Text>
        </View>
      </View>

      {!isGranted ? (
        <View style={styles.permissionBox}>
          <Text style={styles.permissionTitle}>
            Quyền truy cập vị trí chưa được cấp
          </Text>
          <Text style={styles.permissionDesc}>
            Ứng dụng cần quyền GPS để hiển thị tọa độ hiện tại và tính quãng đường di chuyển.
          </Text>
          <View style={styles.rowButtons}>
            <TouchableOpacity
              style={[styles.btn, styles.btnPrimary]}
              onPress={onRequestPermission}
            >
              <Text style={styles.btnText}>Cấp quyền vị trí</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary]}
              onPress={onOpenSettings}
            >
              <Text style={styles.btnSecondaryText}>Mở cài đặt</Text>
            </TouchableOpacity>
          </View>

          {Platform.OS === 'web' && (
            <TouchableOpacity
              style={[styles.btn, styles.btnDemo]}
              onPress={onEnableWebDemo}
            >
              <Text style={styles.btnText}>
                🧪 Dùng GPS mô phỏng (Demo Web)
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Vĩ độ (Latitude)</Text>
              <Text style={styles.infoValue}>
                {currentLocation ? currentLocation.latitude.toFixed(6) : '---'}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Kinh độ (Longitude)</Text>
              <Text style={styles.infoValue}>
                {currentLocation ? currentLocation.longitude.toFixed(6) : '---'}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Độ chính xác</Text>
              <Text style={styles.infoValue}>
                {currentLocation?.accuracy != null
                  ? `±${Math.round(currentLocation.accuracy)} m`
                  : '---'}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Thời gian ghi nhận</Text>
              <Text style={styles.infoValueSmall}>
                {currentLocation ? formatDateTime(currentLocation.timestamp) : '---'}
              </Text>
            </View>
          </View>

          {isTracking && activeTrip && (
            <View
              style={[
                styles.tripLiveBox,
                isPaused && styles.tripPausedBox,
              ]}
            >
              <View style={styles.tripStat}>
                <Text style={styles.tripStatLabel}>Quãng đường</Text>
                <Text style={styles.tripStatValue}>
                  {formatDistance(activeTrip.totalDistanceKm)}
                </Text>
              </View>
              <View style={styles.tripStat}>
                <Text style={styles.tripStatLabel}>Thời gian</Text>
                <Text style={styles.tripStatValue}>
                  {formatDuration(elapsedSeconds)}
                </Text>
              </View>
              <View style={styles.tripStat}>
                <Text style={styles.tripStatLabel}>Điểm GPS</Text>
                <Text style={styles.tripStatValue}>{activeTrip.pointsCount}</Text>
              </View>
            </View>
          )}

          <View style={styles.rowButtons}>
            {!isTracking ? (
              <>
                <TouchableOpacity
                  style={[styles.btn, styles.btnSuccess]}
                  onPress={onStartTrip}
                >
                  <Text style={styles.btnText}>▶ Bắt đầu hành trình</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.btn, styles.btnSecondary]}
                  onPress={onRefreshLocation}
                >
                  <Text style={styles.btnSecondaryText}>↻ Cập nhật GPS</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                {!isPaused ? (
                  <TouchableOpacity
                    style={[styles.btn, styles.btnWarning]}
                    onPress={onPauseTrip}
                  >
                    <Text style={styles.btnText}>⏸ Tạm dừng</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={[styles.btn, styles.btnSuccess]}
                    onPress={onResumeTrip}
                  >
                    <Text style={styles.btnText}>▶ Tiếp tục</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={[styles.btn, styles.btnDanger]}
                  onPress={onStopTrip}
                >
                  <Text style={styles.btnText}>■ Kết thúc</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeTracking: {
    backgroundColor: '#DCFCE7',
  },
  badgePaused: {
    backgroundColor: '#FEF3C7',
  },
  badgeIdle: {
    backgroundColor: '#E2E8F0',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },
  permissionBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 12,
    padding: 12,
  },
  permissionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#B91C1C',
    marginBottom: 4,
  },
  permissionDesc: {
    fontSize: 13,
    color: '#7F1D1D',
    marginBottom: 12,
    lineHeight: 18,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  infoItem: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  infoValueSmall: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },
  tripLiveBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  tripPausedBox: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  tripStat: {
    alignItems: 'center',
    flex: 1,
  },
  tripStatLabel: {
    fontSize: 12,
    color: '#1D4ED8',
    marginBottom: 2,
  },
  tripStatValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPrimary: {
    backgroundColor: '#2563EB',
  },
  btnSuccess: {
    backgroundColor: '#16A34A',
  },
  btnWarning: {
    backgroundColor: '#D97706',
  },
  btnDanger: {
    backgroundColor: '#DC2626',
  },
  btnSecondary: {
    backgroundColor: '#E2E8F0',
  },
  btnDemo: {
    backgroundColor: '#7C3AED',
    marginTop: 10,
    flex: 0,
  },
  btnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  btnSecondaryText: {
    color: '#1E293B',
    fontWeight: '700',
    fontSize: 14,
  },
});