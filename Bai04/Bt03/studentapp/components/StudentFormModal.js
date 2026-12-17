import React, { useEffect, useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function StudentFormModal({
  visible,
  editingStudent,
  classes,
  onClose,
  onSubmit,
}) {
  const [classId, setClassId] = useState(null);
  const [code, setCode] = useState('');
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [score, setScore] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setClassId(editingStudent.class_id);
      setCode(editingStudent.code);
      setFullname(editingStudent.fullname);
      setEmail(editingStudent.email);
      setPhone(editingStudent.phone);
      setScore(String(editingStudent.score));
    } else {
      setClassId(classes[0]?.id ?? null);
      setCode('');
      setFullname('');
      setEmail('');
      setPhone('');
      setScore('');
    }
  }, [editingStudent, classes, visible]);

  const handleSave = () => {
    onSubmit({
      class_id: classId,
      code,
      fullname,
      email,
      phone,
      score,
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>
              {editingStudent
                ? `✏️ Sửa sinh viên (${editingStudent.code})`
                : '➕ Thêm sinh viên mới'}
            </Text>

            <Text style={styles.label}>Lớp học</Text>
            <View style={styles.classGrid}>
              {classes.map((cls) => {
                const active = classId === cls.id;
                return (
                  <TouchableOpacity
                    key={cls.id}
                    style={[styles.classBtn, active && styles.classBtnActive]}
                    onPress={() => setClassId(cls.id)}
                  >
                    <Text
                      style={[
                        styles.classBtnText,
                        active && styles.classBtnTextActive,
                      ]}
                    >
                      {cls.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Mã sinh viên</Text>
            <TextInput
              style={styles.input}
              value={code}
              onChangeText={setCode}
              placeholder="VD: SV022"
              placeholderTextColor="#94A3B8"
              autoCapitalize="characters"
            />

            <Text style={styles.label}>Họ và tên</Text>
            <TextInput
              style={styles.input}
              value={fullname}
              onChangeText={setFullname}
              placeholder="Nhập họ tên sinh viên..."
              placeholderTextColor="#94A3B8"
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="VD: sinhvien@sv.edu.vn"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Số điện thoại</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="VD: 0901234567"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
            />

            <Text style={styles.label}>Điểm (0 – 10)</Text>
            <TextInput
              style={styles.input}
              value={score}
              onChangeText={setScore}
              placeholder="VD: 8.5"
              placeholderTextColor="#94A3B8"
              keyboardType="decimal-pad"
            />

            <View style={styles.footerRow}>
              <TouchableOpacity
                style={[styles.footerBtn, styles.cancelBtn]}
                onPress={onClose}
              >
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.footerBtn, styles.saveBtn]}
                onPress={handleSave}
              >
                <Text style={styles.saveText}>
                  {editingStudent ? 'Cập nhật' : 'Lưu sinh viên'}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    padding: 16,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    maxHeight: '88%',
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 4,
    marginTop: 8,
  },
  classGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  classBtn: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#F8FAFC',
  },
  classBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  classBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  classBtnTextActive: {
    color: '#FFFFFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  footerRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  footerBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#E2E8F0',
  },
  saveBtn: {
    backgroundColor: '#16A34A',
  },
  cancelText: {
    color: '#1E293B',
    fontWeight: '700',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});