import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Modal,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  // State cho ô nhập thông tin
  const [hoTen, setHoTen] = useState('');
  const [soDienThoai, setSoDienThoai] = useState('');
  const [ghiChu, setGhiChu] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  // State lưu danh sách dữ liệu & kết quả
  const [danhSachLuu, setDanhSachLuu] = useState([]);
  const [ketQua, setKetQua] = useState('Hãy nhập thông tin ở trên rồi bấm "Lưu thông tin".');
  const [trangThai, setTrangThai] = useState('idle'); // 'idle' | 'success' | 'danger' | 'warning'

  // State điều khiển Modal thông báo
  const [modal, setModal] = useState({
    visible: false,
    title: '',
    message: '',
    icon: 'information-circle',
    color: '#2563EB',
    confirmText: 'Đồng ý',
    cancelText: null,
    onConfirm: null,
    onCancel: null,
  });

  const dongModal = () => {
    setModal((prev) => ({ ...prev, visible: false }));
  };

  // Chức năng lưu thông tin
  const handleSave = () => {
    if (!hoTen.trim()) {
      setModal({
        visible: true,
        title: 'Thiếu thông tin',
        message: 'Vui lòng nhập "Họ và tên" trước khi lưu!',
        icon: 'alert-circle',
        color: '#D97706',
        confirmText: 'Đã hiểu',
        cancelText: null,
        onConfirm: () => {
          setKetQua('Lưu thất bại: Bạn chưa nhập Họ và tên.');
          setTrangThai('warning');
          dongModal();
        },
        onCancel: null,
      });
      return;
    }

    const duLieuMoi = {
      id: Date.now(),
      hoTen: hoTen.trim(),
      soDienThoai: soDienThoai.trim() || 'Chưa cung cấp',
      ghiChu: ghiChu.trim() || 'Không có ghi chú',
      thoiGian: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setModal({
      visible: true,
      title: 'Thông báo',
      message: `Lưu thông tin của "${duLieuMoi.hoTen}" thành công!`,
      icon: 'checkmark-circle',
      color: '#16A34A',
      confirmText: 'Đóng',
      cancelText: null,
      onConfirm: () => {
        setDanhSachLuu((prev) => [duLieuMoi, ...prev]);
        setKetQua(`Đã lưu thông tin của "${duLieuMoi.hoTen}" lúc ${duLieuMoi.thoiGian}.`);
        setTrangThai('success');
        // Xóa trống form sau khi lưu
        setHoTen('');
        setSoDienThoai('');
        setGhiChu('');
        dongModal();
      },
      onCancel: null,
    });
  };

  // Chức năng xóa toàn bộ dữ liệu
  const handleDelete = () => {
    const coDuLieu =
      danhSachLuu.length > 0 || hoTen.trim() || soDienThoai.trim() || ghiChu.trim();

    if (!coDuLieu) {
      setModal({
        visible: true,
        title: 'Thông báo',
        message: 'Hiện tại chưa có dữ liệu nào để xóa.',
        icon: 'information-circle',
        color: '#2563EB',
        confirmText: 'Đóng',
        cancelText: null,
        onConfirm: () => {
          setKetQua('Không có dữ liệu nào để xóa.');
          setTrangThai('idle');
          dongModal();
        },
        onCancel: null,
      });
      return;
    }

    setModal({
      visible: true,
      title: 'Xác nhận xóa',
      message: 'Bạn có chắc chắn muốn xóa toàn bộ thông tin đang nhập và dữ liệu đã lưu không?',
      icon: 'trash',
      color: '#DC2626',
      confirmText: 'Đồng ý xóa',
      cancelText: 'Hủy bỏ',
      onConfirm: () => {
        setHoTen('');
        setSoDienThoai('');
        setGhiChu('');
        setDanhSachLuu([]);
        setKetQua('Bạn đã xóa toàn bộ dữ liệu thành công!');
        setTrangThai('danger');
        dongModal();
      },
      onCancel: () => {
        setKetQua('Bạn đã hủy thao tác xóa dữ liệu.');
        setTrangThai('warning');
        dongModal();
      },
    });
  };

  // Chức năng thoát
  const handleExit = () => {
    setModal({
      visible: true,
      title: 'Xác nhận thoát',
      message: 'Bạn có chắc chắn muốn kết thúc phiên làm việc hiện tại?',
      icon: 'log-out',
      color: '#475569',
      confirmText: 'Kết thúc',
      cancelText: 'Ở lại',
      onConfirm: () => {
        setKetQua('Bạn đã xác nhận kết thúc phiên làm việc!');
        setTrangThai('warning');
        dongModal();
      },
      onCancel: () => {
        setKetQua('Bạn đã hủy thao tác thoát.');
        setTrangThai('idle');
        dongModal();
      },
    });
  };

  const getStatusTheme = () => {
    switch (trangThai) {
      case 'success':
        return { border: '#16A34A', bg: '#F0FDF4', text: '#166534', badge: 'THÀNH CÔNG', icon: 'checkmark-circle' };
      case 'danger':
        return { border: '#DC2626', bg: '#FEF2F2', text: '#991B1B', badge: 'ĐÃ XÓA', icon: 'alert-circle' };
      case 'warning':
        return { border: '#D97706', bg: '#FFFBEB', text: '#92400E', badge: 'LƯU Ý', icon: 'warning' };
      default:
        return { border: '#2563EB', bg: '#EFF6FF', text: '#1E40AF', badge: 'CHỜ THAO TÁC', icon: 'information-circle' };
    }
  };

  const statusTheme = getStatusTheme();

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1D4ED8" barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.wrapper}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.decorCircle1} />
            <View style={styles.decorCircle2} />
            <View style={styles.logoBadge}>
              <Ionicons name="person-add-outline" size={26} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>ALERT APP</Text>
            <Text style={styles.subtitle}>Nhập & quản lý thông tin cá nhân</Text>
          </View>

          <View style={styles.content}>
            {/* Khu vực nhập thông tin */}
            <View style={styles.formCard}>
              <Text style={styles.sectionLabel}>NHẬP THÔNG TIN MỚI</Text>

              <Text style={styles.inputLabel}>
                Họ và tên <Text style={styles.required}>*</Text>
              </Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedField === 'hoTen' && styles.inputFocused,
                ]}
              >
                <Ionicons name="person-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  placeholderTextColor="#94A3B8"
                  value={hoTen}
                  onChangeText={setHoTen}
                  onFocus={() => setFocusedField('hoTen')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>

              <Text style={styles.inputLabel}>Số điện thoại</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedField === 'sdt' && styles.inputFocused,
                ]}
              >
                <Ionicons name="call-outline" size={18} color="#64748B" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Ví dụ: 0912 345 678"
                  placeholderTextColor="#94A3B8"
                  keyboardType="phone-pad"
                  value={soDienThoai}
                  onChangeText={setSoDienThoai}
                  onFocus={() => setFocusedField('sdt')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>

              <Text style={styles.inputLabel}>Ghi chú thông tin</Text>
              <View
                style={[
                  styles.inputWrapper,
                  styles.textAreaWrapper,
                  focusedField === 'ghiChu' && styles.inputFocused,
                ]}
              >
                <Ionicons
                  name="document-text-outline"
                  size={18}
                  color="#64748B"
                  style={[styles.inputIcon, { marginTop: 12 }]}
                />
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Nhập địa chỉ, email hoặc ghi chú thêm..."
                  placeholderTextColor="#94A3B8"
                  multiline
                  numberOfLines={3}
                  value={ghiChu}
                  onChangeText={setGhiChu}
                  onFocus={() => setFocusedField('ghiChu')}
                  onBlur={() => setFocusedField(null)}
                />
              </View>
            </View>

            {/* Các nút chức năng */}
            <Text style={[styles.sectionLabel, { marginTop: 18 }]}>CHỨC NĂNG</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: '#16A34A' }]}
                onPress={handleSave}
                activeOpacity={0.8}
              >
                <Ionicons name="save-outline" size={20} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>Lưu thông tin</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.primaryBtn, { backgroundColor: '#DC2626' }]}
                onPress={handleDelete}
                activeOpacity={0.8}
              >
                <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
                <Text style={styles.primaryBtnText}>Xóa dữ liệu</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.exitBtn}
              onPress={handleExit}
              activeOpacity={0.75}
            >
              <Ionicons name="exit-outline" size={19} color="#475569" />
              <Text style={styles.exitBtnText}>Thoát phiên làm việc</Text>
            </TouchableOpacity>

            {/* Hộp kết quả thao tác */}
            <View style={[styles.resultBox, { borderLeftColor: statusTheme.border }]}>
              <View style={styles.resultHeader}>
                <View style={styles.resultTitleRow}>
                  <Ionicons name={statusTheme.icon} size={19} color={statusTheme.border} />
                  <Text style={[styles.resultTitle, { color: statusTheme.border }]}>
                    KẾT QUẢ THAO TÁC
                  </Text>
                </View>
                <View style={[styles.badge, { backgroundColor: statusTheme.bg }]}>
                  <Text style={[styles.badgeText, { color: statusTheme.text }]}>
                    {statusTheme.badge}
                  </Text>
                </View>
              </View>
              <Text style={styles.resultText}>{ketQua}</Text>
            </View>

            {/* Danh sách thông tin đã lưu */}
            <View style={styles.savedSection}>
              <View style={styles.savedHeader}>
                <Text style={styles.sectionLabel}>
                  DỮ LIỆU ĐÃ LƯU ({danhSachLuu.length})
                </Text>
              </View>

              {danhSachLuu.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Ionicons name="folder-open-outline" size={28} color="#94A3B8" />
                  <Text style={styles.emptyText}>Chưa có thông tin nào được lưu.</Text>
                </View>
              ) : (
                danhSachLuu.map((item) => (
                  <View key={item.id} style={styles.savedCard}>
                    <View style={styles.savedCardTop}>
                      <Text style={styles.savedName}>{item.hoTen}</Text>
                      <Text style={styles.savedTime}>{item.thoiGian}</Text>
                    </View>
                    <Text style={styles.savedMeta}>SĐT: {item.soDienThoai}</Text>
                    <Text style={styles.savedMeta}>Ghi chú: {item.ghiChu}</Text>
                  </View>
                ))
              )}
            </View>
          </View>

          <Text style={styles.footer}>React Native & Web • Bài thực hành 03</Text>
        </View>
      </ScrollView>

      {/* Custom Alert Modal */}
      <Modal
        visible={modal.visible}
        transparent
        animationType="fade"
        onRequestClose={modal.onCancel || dongModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={[styles.modalIconCircle, { backgroundColor: `${modal.color}18` }]}>
              <Ionicons name={modal.icon} size={34} color={modal.color} />
            </View>

            <Text style={styles.modalTitle}>{modal.title}</Text>
            <Text style={styles.modalMessage}>{modal.message}</Text>

            <View style={styles.modalActions}>
              {modal.cancelText && (
                <TouchableOpacity
                  style={[styles.modalBtn, styles.modalCancelBtn]}
                  onPress={modal.onCancel}
                  activeOpacity={0.8}
                >
                  <Text style={styles.modalCancelText}>{modal.cancelText}</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: modal.color, flex: 1 }]}
                onPress={modal.onConfirm}
                activeOpacity={0.8}
              >
                <Text style={styles.modalConfirmText}>{modal.confirmText}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    maxWidth: 500,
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
    paddingTop: Platform.OS === 'android' ? 40 : 32,
    paddingBottom: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },
  decorCircle1: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -50,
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
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 2,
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
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 12,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
    marginTop: 6,
  },
  required: {
    color: '#DC2626',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  textAreaWrapper: {
    alignItems: 'flex-start',
  },
  inputFocused: {
    borderColor: '#2563EB',
    backgroundColor: '#FFFFFF',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14.5,
    color: '#0F172A',
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  textArea: {
    minHeight: 74,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
  },
  primaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    ...cardShadow,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  exitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E2E8F0',
    paddingVertical: 13,
    borderRadius: 14,
    gap: 8,
  },
  exitBtnText: {
    color: '#334155',
    fontSize: 14.5,
    fontWeight: '700',
  },
  resultBox: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
    borderLeftWidth: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resultTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginLeft: 6,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  resultText: {
    fontSize: 14.5,
    color: '#334155',
    lineHeight: 21,
    fontWeight: '500',
  },
  savedSection: {
    marginTop: 20,
  },
  savedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
  },
  emptyText: {
    marginTop: 8,
    fontSize: 13.5,
    color: '#64748B',
  },
  savedCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 10,
  },
  savedCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  savedName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  savedTime: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  savedMeta: {
    fontSize: 13.5,
    color: '#475569',
    marginTop: 2,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    paddingVertical: 16,
    fontSize: 12,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    ...Platform.select({
      web: { boxShadow: '0px 20px 50px rgba(0,0,0,0.25)' },
      default: { elevation: 10 },
    }),
  },
  modalIconCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 22,
  },
  modalActions: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  modalBtn: {
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCancelBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    marginRight: 10,
  },
  modalCancelText: {
    color: '#475569',
    fontWeight: '700',
    fontSize: 15,
  },
  modalConfirmText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});