import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearCart,
  selectCartItems,
  selectTotalPrice,
  selectTotalQuantity,
} from '../redux/cartSlice';
import { formatPrice } from '../data/productData';

export default function CheckoutScreen({ onBackToCart, onFinishHome }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalPrice = useSelector(selectTotalPrice);

  const [customerName, setCustomerName] = useState('Nguyễn Văn A');
  const [phone, setPhone] = useState('0901234567');
  const [address, setAddress] = useState('123 Đường Lê Lợi, TP.HCM');
  const [orderSuccess, setOrderSuccess] = useState(null);

  const handleConfirmOrder = () => {
    const orderCode = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setOrderSuccess({
      orderCode,
      customerName: customerName.trim() || 'Khách hàng',
      totalQuantity,
      totalPrice,
    });
    dispatch(clearCart());
  };

  if (orderSuccess) {
    return (
      <View style={styles.successWrapper}>
        <View style={styles.successCard}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successTitle}>Đặt hàng thành công!</Text>
          <Text style={styles.successSub}>
            Cảm ơn {orderSuccess.customerName} đã mua sắm tại ShoppingApp
          </Text>

          <View style={styles.orderBox}>
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Mã đơn hàng:</Text>
              <Text style={styles.orderValue}>{orderSuccess.orderCode}</Text>
            </View>
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Số lượng sản phẩm:</Text>
              <Text style={styles.orderValue}>
                {orderSuccess.totalQuantity} sản phẩm
              </Text>
            </View>
            <View style={styles.orderRow}>
              <Text style={styles.orderLabel}>Tổng thanh toán:</Text>
              <Text style={[styles.orderValue, { color: '#4F46E5' }]}>
                {formatPrice(orderSuccess.totalPrice)}
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.homeBtn} onPress={onFinishHome}>
            <Text style={styles.homeBtnText}>Tiếp tục mua sắm</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={onBackToCart}>
          <Text style={styles.backText}>← Giỏ hàng</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thanh toán</Text>
        <View style={{ width: 65 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Thông tin giao hàng</Text>

          <Text style={styles.inputLabel}>Họ và tên</Text>
          <TextInput
            style={styles.input}
            value={customerName}
            onChangeText={setCustomerName}
            placeholder="Nhập họ và tên"
          />

          <Text style={styles.inputLabel}>Số điện thoại</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            placeholder="Nhập số điện thoại"
          />

          <Text style={styles.inputLabel}>Địa chỉ nhận hàng</Text>
          <TextInput
            style={styles.input}
            value={address}
            onChangeText={setAddress}
            placeholder="Nhập địa chỉ"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Tóm tắt đơn hàng ({totalQuantity} sản phẩm)
          </Text>
          {items.map((item) => (
            <View key={item.id} style={styles.itemLine}>
              <Text style={styles.itemName} numberOfLines={1}>
                {item.name} x{item.quantity}
              </Text>
              <Text style={styles.itemPrice}>
                {formatPrice(item.price * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Tổng thanh toán</Text>
            <Text style={styles.totalPrice}>{formatPrice(totalPrice)}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.confirmBtn}
          onPress={handleConfirmOrder}
        >
          <Text style={styles.confirmText}>Xác nhận đặt hàng</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  backText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#4F46E5',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    marginBottom: 10,
  },
  itemLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 14,
    color: '#374151',
    flex: 1,
    marginRight: 8,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: '#4F46E5',
  },
  confirmBtn: {
    backgroundColor: '#059669',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  successWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  successIcon: {
    fontSize: 64,
    marginBottom: 10,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#059669',
  },
  successSub: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  orderBox: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  orderLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
  orderValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },
  homeBtn: {
    width: '100%',
    backgroundColor: '#4F46E5',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  homeBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});