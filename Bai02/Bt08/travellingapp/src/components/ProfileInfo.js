import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function ProfileInfo({
  profile,
  favoriteCount,
  onNavigateDrawer,
}) {
  return (
    <View style={styles.wrapper}>
      {/* Thẻ Avatar & Tên */}
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>🧳</Text>
        </View>
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.subInfo}>
          MSSV: {profile.studentId} • 📍 {profile.city}
        </Text>

        {/* Thống kê bằng Flexbox */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{profile.tripsCount}</Text>
            <Text style={styles.statLabel}>Chuyến đi</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{favoriteCount}</Text>
            <Text style={styles.statLabel}>Yêu thích</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{profile.reviewsCount}</Text>
            <Text style={styles.statLabel}>Đánh giá</Text>
          </View>
        </View>
      </View>

      {/* Thông tin liên lạc cá nhân */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Thông tin cá nhân</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📧 Email</Text>
          <Text style={styles.infoValue}>{profile.email}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>📱 Điện thoại</Text>
          <Text style={styles.infoValue}>{profile.phone}</Text>
        </View>

        <Text style={styles.bioLabel}>📝 Giới thiệu bản thân</Text>
        <Text style={styles.bioText}>{profile.bio}</Text>
      </View>

      {/* Liên kết nhanh đến các mục trong Drawer */}
      <View style={styles.menuCard}>
        <Text style={styles.sectionTitle}>Tiện ích & Hỗ trợ</Text>

        <Pressable
          onPress={() => onNavigateDrawer('AboutScreen')}
          style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}
        >
          <Text style={styles.menuText}>ℹ️ Giới thiệu TravellingApp</Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <Pressable
          onPress={() => onNavigateDrawer('SettingsScreen')}
          style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}
        >
          <Text style={styles.menuText}>⚙️ Cài đặt ứng dụng</Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <Pressable
          onPress={() => onNavigateDrawer('ContactScreen')}
          style={({ pressed }) => [
            styles.menuRow,
            styles.lastRow,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.menuText}>📞 Liên hệ hỗ trợ</Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 16,
    paddingBottom: 28,
  },
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#CCFBF1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 36,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  subInfo: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    marginBottom: 18,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F766E',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#CBD5E1',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  infoLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 13,
    color: '#0F172A',
    fontWeight: '700',
  },
  bioLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 4,
  },
  bioText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 20,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    elevation: 2,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  pressed: {
    opacity: 0.7,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  arrow: {
    fontSize: 16,
    color: '#0F766E',
    fontWeight: '700',
  },
});