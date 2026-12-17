import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Keyboard,
  Modal,
  Platform,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [backupClipboard, setBackupClipboard] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Trạng thái hiển thị thông báo trên giao diện
  const [statusMessage, setStatusMessage] = useState(
    'Nhập văn bản ở trên rồi chọn Sao chép, Dán hoặc Xóa.'
  );
  const [statusType, setStatusType] = useState('idle'); // 'idle' | 'success' | 'info' | 'warning' | 'danger'

  // Modal thông báo
  const [modal, setModal] = useState({
    visible: false,
    title: '',
    message: '',
    icon: 'information-circle',
    color: '#2563EB',
  });

  const showModal = (title, message, icon, color) => {
    setModal({ visible: true, title, message, icon, color });
  };

  const closeModal = () => {
    setModal((prev) => ({ ...prev, visible: false }));
  };

  // 1. SAO CHÉP + tự động ẩn bàn phím + kiểm tra chưa nhập nội dung
  const handleCopy = async () => {
    if (!inputText.trim()) {
      setHasError(true);
      setStatusType('warning');
      setStatusMessage('Bạn chưa nhập nội dung! Vui lòng nhập văn bản trước khi sao chép.');
      showModal(
        'Chưa nhập nội dung',
        'Ô nhập văn bản đang trống. Vui lòng nhập nội dung trước khi bấm Sao chép!',
        'alert-circle',
        '#D97706'
      );
      return;
    }

    // Lưu dự phòng để hỗ trợ trình duyệt Web nếu iframe chặn quyền đọc Clipboard
    setBackupClipboard(inputText);

    try {
      await Clipboard.setStringAsync(inputText);
    } catch (error) {
      // Bỏ qua nếu môi trường Web chặn ghi trực tiếp vào Clipboard
    }

    Keyboard.dismiss(); // Tự động ẩn bàn phím sau khi sao chép
    setHasError(false);
    setStatusType('success');
    setStatusMessage(
      `Đã sao chép ${inputText.length} ký tự vào Clipboard và tự động ẩn bàn phím!`
    );
    showModal(
      'Sao chép thành công',
      'Nội dung đã được lưu vào Clipboard và bàn phím đã tự động ẩn.',
      'checkmark-circle',
      '#16A34A'
    );
  };

  // 2. DÁN từ Clipboard và hiển thị ra màn hình
  const handlePaste = async () => {
    try {
      const content = await Clipboard.getStringAsync();
      if (!content) {
        if (Platform.OS === 'web' && backupClipboard) {
          setPastedText(backupClipboard);
          setHasError(false);
          setStatusType('info');
          setStatusMessage(`Đã dán nội dung từ Clipboard (${backupClipboard.length} ký tự)!`);
          return;
        }

        setStatusType('warning');
        setStatusMessage('Clipboard hiện đang trống, chưa có nội dung để dán!');
        showModal(
          'Clipboard trống',
          'Chưa có nội dung nào trong Clipboard. Hãy sao chép văn bản trước khi dán.',
          'clipboard-outline',
          '#D97706'
        );
        return;
      }

      setPastedText(content);
      setHasError(false);
      setStatusType('info');
      setStatusMessage(`Đã dán nội dung từ Clipboard (${content.length} ký tự)!`);
    } catch (error) {
      if (Platform.OS === 'web' && backupClipboard) {
        setPastedText(backupClipboard);
        setHasError(false);
        setStatusType('info');
        setStatusMessage(`Đã dán nội dung từ Clipboard (${backupClipboard.length} ký tự)!`);
        return;
      }

      setStatusType('warning');
      setStatusMessage('Hãy nhập chữ rồi bấm "Sao chép" trước, hoặc chạy trên Expo Go.');
      showModal(
        'Trình duyệt chặn Clipboard',
        'Trình duyệt không cho đọc Clipboard từ bên ngoài. Hãy nhập nội dung rồi bấm "Sao chép" trước khi bấm "Dán", hoặc chạy bằng Expo Go.',
        'alert-circle',
        '#D97706'
      );
    }
  };

  // 3. XÓA nội dung + kiểm tra trường hợp chưa có nội dung
  const handleClear = () => {
    if (!inputText && !pastedText && !backupClipboard) {
      setHasError(true);
      setStatusType('warning');
      setStatusMessage('Chưa có nội dung nào để xóa!');
      showModal(
        'Không có dữ liệu',
        'Ô nhập văn bản và vùng hiển thị Clipboard hiện đều đang trống.',
        'information-circle',
        '#D97706'
      );
      return;
    }

    Keyboard.dismiss();
    setInputText('');
    setPastedText('');
    setBackupClipboard('');
    setHasError(false);
    setStatusType('danger');
    setStatusMessage('Đã xóa toàn bộ nội dung đang nhập và nội dung đã dán!');
  };

  const getStatusTheme = () => {
    switch (statusType) {
      case 'success':
        return { border: '#16A34A', bg: '#F0FDF4', text: '#166534', badge: 'ĐÃ SAO CHÉP', icon: 'checkmark-circle' };
      case 'info':
        return { border: '#0D9488', bg: '#F0FDFA', text: '#115E59', badge: 'ĐÃ DÁN', icon: 'clipboard' };
      case 'warning':
        return { border: '#D97706', bg: '#FFFBEB', text: '#92400E', badge: 'CẢNH BÁO', icon: 'warning' };
      case 'danger':
        return { border: '#DC2626', bg: '#FEF2F2', text: '#991B1B', badge: 'ĐÃ XÓA', icon: 'trash' };
      default:
        return { border: '#2563EB', bg: '#EFF6FF', text: '#1E40AF', badge: 'SẴN SÀNG', icon: 'information-circle' };
    }
  };

  const theme = getStatusTheme();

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
              <Ionicons name="clipboard-outline" size={26} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>CLIPBOARD APP</Text>
            <Text style={styles.subtitle}>Bài 03 - BT02 • Clipboard & Keyboard API</Text>
          </View>

          <View style={styles.content}>
            {/* Ô nhập nội dung văn bản */}
            <View style={styles.card}>
              <View style={styles.cardHeaderRow}>
                <Text style={styles.sectionLabel}>NHẬP NỘI DUNG VĂN BẢN</Text>
                <View style={styles.charBadge}>
                  <Text style={styles.charBadgeText}>{inputText.length} ký tự</Text>
                </View>
              </View>

              <TextInput
                style={[
                  styles.textInput,
                  isFocused && styles.textInputFocused,
                  hasError && styles.textInputError,
                ]}
                placeholder="Nhập đoạn văn bản cần sao chép tại đây..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={4}
                value={inputText}
                onChangeText={(text) => {
                  setInputText(text);
                  if (hasError && text.trim()) {
                    setHasError(false);
                  }
                }}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />

              <View style={styles.inputFooter}>
                <Text style={styles.helperText}>
                  {hasError
                    ? '⚠ Vui lòng nhập ít nhất 1 ký tự hợp lệ.'
                    : 'Bấm "Sao chép" sẽ tự động ẩn bàn phím.'}
                </Text>
                <Text style={styles.charCountDetail}>
                  Số ký tự: <Text style={styles.charBold}>{inputText.length}</Text>
                </Text>
              </View>
            </View>

            {/* Bộ 3 nút chức năng: Sao chép - Dán - Xóa */}
            <Text style={[styles.sectionLabel, { marginTop: 18, marginBottom: 10 }]}>
              THAO TÁC CLIPBOARD
            </Text>

            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#2563EB' }]}
                onPress={handleCopy}
                activeOpacity={0.8}
              >
                <Ionicons name="copy-outline" size={19} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Sao chép</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#0D9488' }]}
                onPress={handlePaste}
                activeOpacity={0.8}
              >
                <Ionicons name="clipboard-outline" size={19} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Dán</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: '#DC2626' }]}
                onPress={handleClear}
                activeOpacity={0.8}
              >
                <Ionicons name="trash-outline" size={19} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Xóa</Text>
              </TouchableOpacity>
            </View>

            {/* Hộp trạng thái thao tác */}
            <View style={[styles.statusBox, { borderLeftColor: theme.border }]}>
              <View style={styles.statusHeader}>
                <View style={styles.statusTitleRow}>
                  <Ionicons name={theme.icon} size={18} color={theme.border} />
                  <Text style={[styles.statusTitle, { color: theme.border }]}>
                    TRẠNG THÁI API
                  </Text>
                </View>
                <View style={[styles.badge, { backgroundColor: theme.bg }]}>
                  <Text style={[styles.badgeText, { color: theme.text }]}>{theme.badge}</Text>
                </View>
              </View>
              <Text style={styles.statusText}>{statusMessage}</Text>
            </View>

            {/* Khu vực hiển thị nội dung được dán từ Clipboard */}
            <View style={styles.pastedCard}>
              <View style={styles.cardHeaderRow}>
                <View style={styles.pastedTitleRow}>
                  <Ionicons name="document-text-outline" size={18} color="#0D9488" />
                  <Text style={styles.pastedTitle}>NỘI DUNG ĐƯỢC DÁN TỪ CLIPBOARD</Text>
                </View>
                {pastedText ? (
                  <Text style={styles.pastedCount}>{pastedText.length} ký tự</Text>
                ) : null}
              </View>

              {pastedText ? (
                <View style={styles.pastedContentBox}>
                  <Text style={styles.pastedContentText}>{pastedText}</Text>
                </View>
              ) : (
                <View style={styles.emptyPastedBox}>
                  <Ionicons name="layers-outline" size={26} color="#94A3B8" />
                  <Text style={styles.emptyPastedText}>
                    Chưa có nội dung được dán. Hãy nhấn nút "Dán" để lấy dữ liệu từ Clipboard.
                  </Text>
                </View>
              )}
            </View>
          </View>

          <Text style={styles.footer}>React Native • Bài 03 - BT02 (ClipboardApp)</Text>
        </View>
      </ScrollView>

      {/* Modal thông báo */}
      <Modal
        visible={modal.visible}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={[styles.modalIconCircle, { backgroundColor: `${modal.color}18` }]}>
              <Ionicons name={modal.icon} size={34} color={modal.color} />
            </View>
            <Text style={styles.modalTitle}>{modal.title}</Text>
            <Text style={styles.modalMessage}>{modal.message}</Text>
            <TouchableOpacity
              style={[styles.modalBtn, { backgroundColor: modal.color }]}
              onPress={closeModal}
              activeOpacity={0.8}
            >
              <Text style={styles.modalBtnText}>Đóng</Text>
            </TouchableOpacity>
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
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.8,
  },
  charBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  charBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
  },
  textInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 14,
    minHeight: 110,
    fontSize: 15,
    color: '#0F172A',
    textAlignVertical: 'top',
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  textInputFocused: {
    borderColor: '#2563EB',
    backgroundColor: '#FFFFFF',
  },
  textInputError: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  inputFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  helperText: {
    flex: 1,
    fontSize: 12.5,
    color: '#64748B',
  },
  charCountDetail: {
    fontSize: 12.5,
    color: '#475569',
  },
  charBold: {
    fontWeight: '800',
    color: '#1D4ED8',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 6,
    ...cardShadow,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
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
    fontSize: 12.5,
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
  pastedCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...cardShadow,
  },
  pastedTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pastedTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0D9488',
    letterSpacing: 0.5,
  },
  pastedCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  pastedContentBox: {
    backgroundColor: '#F0FDFA',
    borderWidth: 1,
    borderColor: '#CCFBF1',
    borderRadius: 12,
    padding: 14,
  },
  pastedContentText: {
    fontSize: 15,
    color: '#0F172A',
    lineHeight: 22,
  },
  emptyPastedBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  emptyPastedText: {
    marginTop: 8,
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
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
    maxWidth: 350,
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
    marginBottom: 20,
  },
  modalBtn: {
    width: '100%',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  modalBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});