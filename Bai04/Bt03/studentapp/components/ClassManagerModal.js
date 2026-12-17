import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ClassManagerModal({
  visible,
  classes,
  onClose,
  onAddClass,
  onUpdateClass,
  onDeleteClass,
}) {
  const [nameInput, setNameInput] = useState('');
  const [editingClass, setEditingClass] = useState(null);

  const handleSave = async () => {
    const success = editingClass
      ? await onUpdateClass(editingClass.id, nameInput)
      : await onAddClass(nameInput);

    if (success) {
      setNameInput('');
      setEditingClass(null);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <View style={styles.header}>
            <Text style={styles.title}>🏫 Quản lý danh sách lớp học</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeText}>Đóng ✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={nameInput}
              onChangeText={setNameInput}
              placeholder={
                editingClass
                  ? `Sửa tên lớp "${editingClass.name}"...`
                  : 'Nhập tên lớp mới (VD: CNTT K19A)...'
              }
              placeholderTextColor="#94A3B8"
            />
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>
                {editingClass ? 'Lưu' : 'Thêm'}
              </Text>
            </TouchableOpacity>
          </View>

          {editingClass && (
            <TouchableOpacity
              onPress={() => {
                setEditingClass(null);
                setNameInput('');
              }}
              style={styles.cancelEdit}
            >
              <Text style={styles.cancelEditText}>Hủy chỉnh sửa lớp</Text>
            </TouchableOpacity>
          )}

          <FlatList
            data={classes}
            keyExtractor={(item) => String(item.id)}
            style={styles.list}
            renderItem={({ item }) => (
              <View style={styles.classRow}>
                <View style={styles.classInfo}>
                  <Text style={styles.className}>{item.name}</Text>
                  <Text style={styles.classMeta}>
                    Mã lớp: {item.id} • {item.studentCount} SV • ĐTB:{' '}
                    {Number(item.avgScore).toFixed(2)}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.iconBtn}
                  onPress={() => {
                    setEditingClass(item);
                    setNameInput(item.name);
                  }}
                >
                  <Text style={styles.editText}>Sửa</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.iconBtn, styles.delBtn]}
                  onPress={() => onDeleteClass(item)}
                >
                  <Text style={styles.delText}>Xóa</Text>
                </TouchableOpacity>
              </View>
            )}
          />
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
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  closeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  saveBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    borderRadius: 10,
    justifyContent: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  cancelEdit: {
    marginBottom: 8,
  },
  cancelEditText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  list: {
    marginTop: 4,
  },
  classRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 6,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  classMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  iconBtn: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  delBtn: {
    backgroundColor: '#FEE2E2',
  },
  editText: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 12,
  },
  delText: {
    color: '#B91C1C',
    fontWeight: '700',
    fontSize: 12,
  },
});