"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  });

  // Load cart and address from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedAddress = localStorage.getItem('shippingAddress');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
      setCartCount(JSON.parse(savedCart).length);
    }
    if (savedAddress) {
      setShippingAddress(JSON.parse(savedAddress));
    }
  }, []);

  // Save cart and address to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
  }, [shippingAddress]);

  const addToCart = (product, size, color) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.id === product.id && item.size === size && item.color === color
      );

      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { ...product, quantity: 1, size, color }];
    });
    setCartCount(prev => prev + 1);
  };

  const removeFromCart = (productId, size, color) => {
    setCartItems(prevItems => {
      const itemToRemove = prevItems.find(
        item => item.id === productId && item.size === size && item.color === color
      );
      
      if (itemToRemove.quantity > 1) {
        return prevItems.map(item =>
          item.id === productId && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      
      return prevItems.filter(
        item => !(item.id === productId && item.size === size && item.color === color)
      );
    });
    setCartCount(prev => prev - 1);
  };

  const updateQuantity = (productId, size, color, quantity) => {
    setCartItems(prevItems => {
      return prevItems.map(item =>
        item.id === productId && item.size === size && item.color === color
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      );
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setCartCount(0);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.discountPrice.replace(/[^0-9]/g, ''));
      return total + (price * item.quantity);
    }, 0);
  };

  const updateShippingAddress = (address) => {
    setShippingAddress(address);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        shippingAddress,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        updateShippingAddress
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
} 