import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [nhap, setNhap] = useState('');
  const [ketQua, setKetQua] = useState('Chưa lưu nội dung');

  const xuLyLuu = () => {
    const chuoi = nhap.trim();
    if (chuoi !== '') {
      setKetQua('Nội dung đã lưu: ' + chuoi);
    }
  };

  const xuLyXoa = () => {
    setNhap('');
    setKetQua('Chưa lưu nội dung');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center' }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6 }}
        placeholder="Nhập nội dung..."
        value={nhap}
        onChangeText={setNhap}
      />

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Button title="Lưu" onPress={xuLyLuu} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title="Xóa" color="#e53935" onPress={xuLyXoa} />
        </View>
      </View>

      <Text style={{ fontSize: 16, padding: 12, backgroundColor: '#f2f2f2', borderRadius: 6 }}>
        {ketQua}
      </Text>
    </View>
  );
}