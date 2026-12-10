import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
import HomeScreen from './src/screens/HomeScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import CartScreen from './src/screens/CartScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';

function ShoppingNavigator() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openDetail = (product) => {
    setSelectedProduct(product);
    setCurrentScreen('Detail');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      {currentScreen === 'Home' && (
        <HomeScreen
          onSelectProduct={openDetail}
          onOpenCart={() => setCurrentScreen('Cart')}
        />
      )}

      {currentScreen === 'Detail' && selectedProduct && (
        <ProductDetailScreen
          product={selectedProduct}
          onBack={() => setCurrentScreen('Home')}
          onOpenCart={() => setCurrentScreen('Cart')}
        />
      )}

      {currentScreen === 'Cart' && (
        <CartScreen
          onBack={() => setCurrentScreen('Home')}
          onCheckout={() => setCurrentScreen('Checkout')}
        />
      )}

      {currentScreen === 'Checkout' && (
        <CheckoutScreen
          onBackToCart={() => setCurrentScreen('Cart')}
          onFinishHome={() => setCurrentScreen('Home')}
        />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShoppingNavigator />
    </Provider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});