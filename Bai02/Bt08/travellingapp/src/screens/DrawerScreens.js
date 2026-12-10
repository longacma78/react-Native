import React, { useState } from 'react';
import {
  View,
  Text,
  Switch,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

export function AboutScreen({ onBackHome }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.bigIcon}>🌏</Text>
        <Text style={styles.title}>TravellingApp v1.0</Text>
        <Text style={styles.desc}>
          Ứng dụng gợi ý và lưu trữ các địa điểm du lịch nổi tiếng tại Việt Nam,
          xây dựng bằng React Native kết hợp Tab Navigation, Drawer Navigation và Stack Navigation.
        </Text>
        <Pressable
          onPress={onBackHome}
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
        >
          <Text style={styles.primaryBtnText}>Quay về Trang chủ</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

export function SettingsScreen({ onBackHome }) {
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [promoEnabled, setPromoEnabled] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Cài đặt hệ thống</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingTextBox}>
            <Text style={styles.settingName}>Thông báo chuyến đi</Text>
            <Text style={styles.settingSub}>Nhận nhắc nhở lịch trình sắp tới</Text>
          </View>
          <Switch value={notifyEnabled} onValueChange={setNotifyEnabled} />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingTextBox}>
            <Text style={styles.settingName}>Ưu đãi & Khuyến mãi</Text>
            <Text style={styles.settingSub}>Cập nhật tour giảm giá mỗi tuần</Text>
          </View>
          <Switch value={promoEnabled} onValueChange={setPromoEnabled} />
        </View>

        <View style={[styles.settingRow, styles.lastRow]}>
          <View style={styles.settingTextBox}>
            <Text style={styles.settingName}>Lưu địa điểm ngoại tuyến</Text>
            <Text style={styles.settingSub}>Xem lại danh sách yêu thích khi mất mạng</Text>
          </View>
          <Switch value={offlineMode} onValueChange={setOfflineMode} />
        </View>
      </View>

      <Pressable
        onPress={onBackHome}
        style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
      >
        <Text style={styles.primaryBtnText}>Lưu & Về Trang chủ</Text>
      </Pressable>
    </ScrollView>
  );
}

export function ContactScreen({ onBackHome }) {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    setSent(true);
    setMessage('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Thông tin liên hệ</Text>
        <Text style={styles.contactLine}>🏢 Văn phòng: 123 Nguyễn Huệ, Q.1, TP.HCM</Text>
        <Text style={styles.contactLine}>📞 Hotline: 1900 6868</Text>
        <Text style={styles.contactLine}>📧 Email: support@travellingapp.vn</Text>

        <Text style={styles.inputLabel}>Gửi phản hồi nhanh</Text>
        <TextInput
          value={message}
          onChangeText={(text) => {
            setMessage(text);
            if (sent) setSent(false);
          }}
          placeholder="Nhập nội dung cần hỗ trợ..."
          placeholderTextColor="#94A3B8"
          multiline
          style={styles.input}
        />

        {sent ? (
          <Text style={styles.successMsg}>
            ✅ Đã gửi phản hồi! Chúng tôi sẽ liên hệ lại sớm nhất.
          </Text>
        ) : null}

        <Pressable
          onPress={handleSend}
          style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
        >
          <Text style={styles.primaryBtnText}>Gửi liên hệ</Text>
        </Pressable>

        <Pressable
          onPress={onBackHome}
          style={({ pressed }) => [styles.secondaryBtn, pressed && styles.pressed]}
        >
          <Text style={styles.secondaryBtnText}>Về Trang chủ</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    flexGrow: 1,
    backgroundColor: '#F1F5F9',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 14,
    elevation: 2,
  },
  bigIcon: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 10,
  },
  desc: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 14,
  },
  settingRow: {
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
  settingTextBox: {
    flex: 1,
    paddingRight: 12,
  },
  settingName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  settingSub: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  contactLine: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 14,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 12,
    minHeight: 88,
    textAlignVertical: 'top',
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 12,
  },
  successMsg: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803D',
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: '#0F766E',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryBtn: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
  },
  pressed: {
    opacity: 0.85,
  },
});