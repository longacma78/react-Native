import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Modal,
  Keyboard,
  ActivityIndicator,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const STORAGE_KEY = '@student_profile_data';

export default function App() {
  // State các trường nhập liệu
  const [maSV, setMaSV] = useState('');
  const [hoTen, setHoTen] = useState('');
  const [lop, setLop] = useState('');
  const [email, setEmail] = useState('');
  const [soThich, setSoThich] = useState('');

  // State quản lý lỗi từng trường & focus
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  // State hồ sơ đã lưu trong AsyncStorage & trạng thái tải
  const [savedProfile, setSavedProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Trạng thái hiển thị thông báo
  const [statusMessage, setStatusMessage] = useState(
    'Hãy nhập đầy đủ thông tin sinh viên và bấm "Lưu hồ sơ".'
  );
  const [statusType, setStatusType] = useState('idle'); // 'idle' | 'success' | 'info' | 'warning' | 'danger'

  // State Modal thông báo & xác nhận xóa
  const [modal, setModal] = useState({
    visible: false,
    title: '',
    message: '',
    icon: 'information-circle',
    color: '#2563EB',
    confirmText: 'Đóng',
    cancelText: null,
    onConfirm: null,
    onCancel: null,
  });

  const closeModal = () => {
    setModal((prev) => ({ ...prev, visible: false }));
  };

  // Tự động đọc dữ liệu từ AsyncStorage khi mở lại ứng dụng
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (jsonValue !== null) {
          const data = JSON.parse(jsonValue);
          setSavedProfile(data);
          // Đổ dữ liệu lên form để có thể chỉnh sửa và cập nhật ngay
          setMaSV(data.maSV || '');
          setHoTen(data.hoTen || '');
          setLop(data.lop || '');
          setEmail(data.email || '');
          setSoThich(data.soThich === 'Chưa cập nhật' ? '' : data.soThich || '');
          setStatusType('info');
          setStatusMessage('Đã tự động đọc và khôi phục hồ sơ từ AsyncStorage!');
        }
      } catch (error) {
        setStatusType('danger');
        setStatusMessage('Không thể đọc dữ liệu từ AsyncStorage.');
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  // Kiểm tra dữ liệu bắt buộc trước khi lưu / cập nhật
  const validateForm = () => {
    const newErrors = {};

    if (!maSV.trim()) newErrors.maSV = 'Vui lòng nhập mã sinh viên.';
    if (!hoTen.trim()) newErrors.hoTen = 'Vui lòng nhập họ và tên.';
    if (!lop.trim()) newErrors.lop = 'Vui lòng nhập lớp.';

    if (!email.trim()) {
      newErrors.email = 'Vui lòng nhập email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Email không đúng định dạng (ví dụ: ten@gmail.com).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Lưu mới hoặc Cập nhật hồ sơ vào AsyncStorage
  const handleSaveOrUpdate = async () => {
    if (!validateForm()) {
      setStatusType('warning');
      setStatusMessage('Thiếu thông tin bắt buộc hoặc email chưa hợp lệ!');
      setModal({
        visible: true,
        title: 'Dữ liệu chưa hợp lệ',
        message: 'Vui lòng kiểm tra và điền đầy đủ các trường bắt buộc (*) trước khi lưu.',
        icon: 'alert-circle',
        color: '#D97706',
        confirmText: 'Kiểm tra lại',
        cancelText: null,
        onConfirm: closeModal,
        onCancel: null,
      });
      return;
    }

    const isUpdating = savedProfile !== null;
    const profileData = {
      maSV: maSV.trim(),
      hoTen: hoTen.trim(),
      lop: lop.trim(),
      email: email.trim(),
      soThich: soThich.trim() || 'Chưa cập nhật',
      updatedAt: new Date().toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
    };

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profileData));
      Keyboard.dismiss();
      setSavedProfile(profileData);
      setErrors({});
      setStatusType('success');
      setStatusMessage(
        isUpdating
          ? `Đã cập nhật hồ sơ của "${profileData.hoTen}" vào AsyncStorage!`
          : `Đã lưu hồ sơ của "${profileData.hoTen}" vào AsyncStorage!`
      );

      setModal({
        visible: true,
        title: isUpdating ? 'Cập nhật thành công' : 'Lưu hồ sơ thành công',
        message: isUpdating
          ? 'Thông tin hồ sơ mới đã được cập nhật vào bộ nhớ AsyncStorage.'
          : 'Hồ sơ sinh viên đã được lưu. Khi mở lại ứng dụng, dữ liệu sẽ tự động hiển thị.',
        icon: 'checkmark-circle',
        color: '#16A34A',
        confirmText: 'Đóng',
        cancelText: null,
        onConfirm: closeModal,
        onCancel: null,
      });
    } catch (error) {
      setStatusType('danger');
      setStatusMessage('Đã xảy ra lỗi khi lưu dữ liệu vào AsyncStorage.');
    }
  };

  // Thực hiện xóa hồ sơ khỏi AsyncStorage
  const executeDelete = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      Keyboard.dismiss();
      setSavedProfile(null);
      setMaSV('');
      setHoTen('');
      setLop('');
      setEmail('');
      setSoThich('');
      setErrors({});
      setStatusType('danger');
      setStatusMessage('Đã xóa hoàn toàn hồ sơ khỏi AsyncStorage!');
      closeModal();
    } catch (error) {
      setStatusType('danger');
      setStatusMessage('Lỗi khi xóa dữ liệu khỏi AsyncStorage.');
      closeModal();
    }
  };

  // Hiển thị hộp thoại xác nhận trước khi xóa
  const handleDelete = () => {
    const hasAnyInput =
      savedProfile || maSV.trim() || hoTen.trim() || lop.trim() || email.trim() || soThich.trim();

    if (!hasAnyInput) {
      setStatusType('warning');
      setStatusMessage('Hiện chưa có hồ sơ nào để xóa.');
      setModal({
        visible: true,
        title: 'Chưa có hồ sơ',
        message: 'Chưa có thông tin hồ sơ nào được lưu trong AsyncStorage.',
        icon: 'information-circle',
        color: '#2563EB',
        confirmText: 'Đóng',
        cancelText: null,
        onConfirm: closeModal,
        onCancel: null,
      });
      return;
    }

    setModal({
      visible: true,
      title: 'Xác nhận xóa hồ sơ',
      message: 'Bạn có chắc chắn muốn xóa toàn bộ hồ sơ sinh viên đã lưu khỏi AsyncStorage không?',
      icon: 'trash',
      color: '#DC2626',
      confirmText: 'Đồng ý xóa',
      cancelText: 'Hủy bỏ',
      onConfirm: executeDelete,
      onCancel: () => {
        setStatusType('warning');
        setStatusMessage('Bạn đã hủy thao tác xóa hồ sơ.');
        closeModal();
      },
    });
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const getStatusTheme = () => {
    switch (statusType) {
      case 'success':
        return { border: '#16A34A', bg: '#F0FDF4', text: '#166534', badge: 'ĐÃ LƯU', icon: 'checkmark-circle' };
      case 'info':
        return { border: '#0D9488', bg: '#F0FDFA', text: '#115E59', badge: 'TỰ ĐỘNG TẢI', icon: 'sync-circle' };
      case 'warning':
        return { border: '#D97706', bg: '#FFFBEB', text: '#92400E', badge: 'CẢNH BÁO', icon: 'warning' };
      case 'danger':
        return { border: '#DC2626', bg: '#FEF2F2', text: '#991B1B', badge: 'ĐÃ XÓA', icon: 'trash' };
      default:
        return { border: '#2563EB', bg: '#EFF6FF', text: '#1E40AF', badge: 'SẴN SÀNG', icon: 'information-circle' };
    }
  };

  const theme = getStatusTheme();

  // Lấy chữ cái đầu cho Avatar
  const getInitials = (name) => {
    if (!name) return 'SV';
    const parts = name.trim().split(/\s+/);
    return parts[parts.length - 1][0].toUpperCase();
  };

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
              <Ionicons name="id-card-outline" size={28} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>PROFILE APP</Text>
            <Text style={styles.subtitle}>Bài 03 - BT04 • Lưu trữ với AsyncStorage</Text>
          </View>

          {isLoading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color="#2563EB" />
              <Text style={styles.loadingText}>Đang đọc dữ liệu từ AsyncStorage...</Text>
            </View>
          ) : (
            <View style={styles.content}>
              {/* Form nhập thông tin sinh viên */}
              <View style={styles.card}>
                <Text style={styles.sectionLabel}>THÔNG TIN HỒ SƠ SINH VIÊN</Text>

                {/* Mã sinh viên */}
                <Text style={styles.fieldLabel}>
                  Mã sinh viên <Text style={styles.required}>*</Text>
                </Text>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'maSV' && styles.inputFocused,
                    errors.maSV && styles.inputError,
                  ]}
                >
                  <Ionicons name="barcode-outline" size={18} color="#64748B" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Ví dụ: 2151050001"
                    placeholderTextColor="#94A3B8"
                    value={maSV}
                    onChangeText={(text) => {
                      setMaSV(text);
                      clearError('maSV');
                    }}
                    onFocus={() => setFocusedField('maSV')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
                {errors.maSV && <Text style={styles.errorText}>{errors.maSV}</Text>}

                {/* Họ và tên */}
                <Text style={styles.fieldLabel}>
                  Họ và tên <Text style={styles.required}>*</Text>
                </Text>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'hoTen' && styles.inputFocused,
                    errors.hoTen && styles.inputError,
                  ]}
                >
                  <Ionicons name="person-outline" size={18} color="#64748B" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Ví dụ: Nguyễn Văn An"
                    placeholderTextColor="#94A3B8"
                    value={hoTen}
                    onChangeText={(text) => {
                      setHoTen(text);
                      clearError('hoTen');
                    }}
                    onFocus={() => setFocusedField('hoTen')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
                {errors.hoTen && <Text style={styles.errorText}>{errors.hoTen}</Text>}

                {/* Lớp */}
                <Text style={styles.fieldLabel}>
                  Lớp <Text style={styles.required}>*</Text>
                </Text>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'lop' && styles.inputFocused,
                    errors.lop && styles.inputError,
                  ]}
                >
                  <Ionicons name="school-outline" size={18} color="#64748B" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Ví dụ: DH22IT01"
                    placeholderTextColor="#94A3B8"
                    value={lop}
                    onChangeText={(text) => {
                      setLop(text);
                      clearError('lop');
                    }}
                    onFocus={() => setFocusedField('lop')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
                {errors.lop && <Text style={styles.errorText}>{errors.lop}</Text>}

                {/* Email */}
                <Text style={styles.fieldLabel}>
                  Email <Text style={styles.required}>*</Text>
                </Text>
                <View
                  style={[
                    styles.inputWrapper,
                    focusedField === 'email' && styles.inputFocused,
                    errors.email && styles.inputError,
                  ]}
                >
                  <Ionicons name="mail-outline" size={18} color="#64748B" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Ví dụ: an.nguyen@gmail.com"
                    placeholderTextColor="#94A3B8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      clearError('email');
                    }}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
                {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

                {/* Sở thích */}
                <Text style={styles.fieldLabel}>Sở thích</Text>
                <View
                  style={[
                    styles.inputWrapper,
                    styles.textAreaWrapper,
                    focusedField === 'soThich' && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="heart-outline"
                    size={18}
                    color="#64748B"
                    style={[styles.inputIcon, { marginTop: 12 }]}
                  />
                  <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Ví dụ: Lập trình mobile, nghe nhạc, đá bóng..."
                    placeholderTextColor="#94A3B8"
                    multiline
                    numberOfLines={3}
                    value={soThich}
                    onChangeText={setSoThich}
                    onFocus={() => setFocusedField('soThich')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
              </View>

              {/* Nút chức năng */}
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={[
                    styles.actionBtn,
                    { backgroundColor: savedProfile ? '#2563EB' : '#16A34A' },
                  ]}
                  onPress={handleSaveOrUpdate}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={savedProfile ? 'create-outline' : 'save-outline'}
                    size={20}
                    color="#FFFFFF"
                  />
                  <Text style={styles.actionBtnText}>
                    {savedProfile ? 'Cập nhật hồ sơ' : 'Lưu hồ sơ'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: '#DC2626' }]}
                  onPress={handleDelete}
                  activeOpacity={0.8}
                >
                  <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.actionBtnText}>Xóa hồ sơ</Text>
                </TouchableOpacity>
              </View>

              {/* Hộp trạng thái */}
              <View style={[styles.statusBox, { borderLeftColor: theme.border }]}>
                <View style={styles.statusHeader}>
                  <View style={styles.statusTitleRow}>
                    <Ionicons name={theme.icon} size={18} color={theme.border} />
                    <Text style={[styles.statusTitle, { color: theme.border }]}>
                      TRẠNG THÁI ASYNCSTORAGE
                    </Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: theme.bg }]}>
                    <Text style={[styles.badgeText, { color: theme.text }]}>{theme.badge}</Text>
                  </View>
                </View>
                <Text style={styles.statusText}>{statusMessage}</Text>
              </View>

              {/* Thẻ hiển thị hồ sơ đã lưu */}
              <View style={styles.profileSection}>
                <Text style={styles.sectionLabel}>HỒ SƠ ĐÃ LƯU TRONG BỘ NHỚ</Text>

                {savedProfile ? (
                  <View style={styles.profileCard}>
                    <View style={styles.profileTop}>
                      <View style={styles.avatarCircle}>
                        <Text style={styles.avatarText}>{getInitials(savedProfile.hoTen)}</Text>
                      </View>
                      <View style={styles.profileHeaderInfo}>
                        <Text style={styles.profileName}>{savedProfile.hoTen}</Text>
                        <Text style={styles.profileId}>MSSV: {savedProfile.maSV}</Text>
                      </View>
                      <View style={styles.classBadge}>
                        <Text style={styles.classBadgeText}>{savedProfile.lop}</Text>
                      </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.detailRow}>
                      <Ionicons name="mail-outline" size={16} color="#2563EB" />
                      <Text style={styles.detailLabel}>Email:</Text>
                      <Text style={styles.detailValue}>{savedProfile.email}</Text>
                    </View>

                    <View style={styles.detailRow}>
                      <Ionicons name="heart-outline" size={16} color="#DC2626" />
                      <Text style={styles.detailLabel}>Sở thích:</Text>
                      <Text style={styles.detailValue}>{savedProfile.soThich}</Text>
                    </View>

                    <Text style={styles.updatedTime}>
                      Cập nhật lần cuối: {savedProfile.updatedAt}
                    </Text>
                  </View>
                ) : (
                  <View style={styles.emptyBox}>
                    <Ionicons name="person-circle-outline" size={34} color="#94A3B8" />
                    <Text style={styles.emptyText}>
                      Chưa có hồ sơ nào được lưu trong AsyncStorage.
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          <Text style={styles.footer}>React Native • Bài 03 - BT04 (ProfileApp)</Text>
        </View>
      </ScrollView>

      {/* Modal thông báo & xác nhận xóa */}
      <Modal
        visible={modal.visible}
        transparent
        animationType="fade"
        onRequestClose={modal.onCancel || closeModal}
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
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  subtitle: {
    color: '#DBEAFE',
    fontSize: 13.5,
    marginTop: 5,
  },
  loadingBox: {
    padding: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginTop: 10,
    marginBottom: 6,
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
  },
  textAreaWrapper: {
    alignItems: 'flex-start',
  },
  inputFocused: {
    borderColor: '#2563EB',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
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
    minHeight: 72,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  errorText: {
    fontSize: 12,
    color: '#DC2626',
    marginTop: 4,
    marginLeft: 4,
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    ...cardShadow,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  statusBox: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
    borderLeftWidth: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 12,
    fontWeight: '800',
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
  statusText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    fontWeight: '500',
  },
  profileSection: {
    marginTop: 20,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  profileHeaderInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  profileId: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
    fontWeight: '600',
  },
  classBadge: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  classBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#15803D',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 14,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  detailLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#475569',
  },
  detailValue: {
    flex: 1,
    fontSize: 13.5,
    color: '#0F172A',
  },
  updatedTime: {
    marginTop: 8,
    fontSize: 12,
    color: '#94A3B8',
    fontStyle: 'italic',
    textAlign: 'right',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
  },
  emptyText: {
    marginTop: 8,
    fontSize: 13.5,
    color: '#64748B',
    textAlign: 'center',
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
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 19,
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
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  modalCancelBtn: {
    flex: 1,
    backgroundColor: '#F1F5F9',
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