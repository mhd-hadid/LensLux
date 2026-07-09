import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../services/db';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [voucherCode, setVoucherCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [courier, setCourier] = useState('jne'); // jne, tiki, pos
  const [shippingAddress, setShippingAddress] = useState(null);

  // Load cart from localStorage on init or user change
  useEffect(() => {
    const key = user ? `lenslux_cart_${user.id}` : 'lenslux_cart_guest';
    const saved = localStorage.getItem(key);
    if (saved) {
      setCartItems(JSON.parse(saved));
    } else {
      setCartItems([]);
    }
    setVoucherCode('');
    setDiscount(0);
  }, [user]);

  // Persist cart to localStorage
  const saveCart = (items) => {
    setCartItems(items);
    const key = user ? `lenslux_cart_${user.id}` : 'lenslux_cart_guest';
    localStorage.setItem(key, JSON.stringify(items));
  };

  const addToCart = (product, quantity = 1) => {
    const existingIdx = cartItems.findIndex(item => item.product_id === product.id);
    let newItems = [...cartItems];

    if (existingIdx > -1) {
      const newQty = newItems[existingIdx].quantity + quantity;
      // Clamp to stock
      if (newQty > product.stock) {
        newItems[existingIdx].quantity = product.stock;
      } else {
        newItems[existingIdx].quantity = newQty;
      }
    } else {
      newItems.push({
        id: Math.random().toString(36).substring(2, 9),
        product_id: product.id,
        product_name: product.name,
        // If discount price is active, use it!
        product_price: product.discount_price || product.price,
        image: product.images[0],
        quantity: Math.min(quantity, product.stock),
        stock: product.stock
      });
    }
    saveCart(newItems);
  };

  const removeFromCart = (itemId) => {
    const filtered = cartItems.filter(item => item.id !== itemId);
    saveCart(filtered);
  };

  const updateQuantity = (itemId, quantity) => {
    const idx = cartItems.findIndex(item => item.id === itemId);
    if (idx === -1) return;

    let newItems = [...cartItems];
    const target = newItems[idx];
    
    // Clamp to stock & positive numbers
    const finalQty = Math.max(1, Math.min(quantity, target.stock));
    newItems[idx].quantity = finalQty;
    
    saveCart(newItems);
  };

  const clearCart = () => {
    saveCart([]);
    setVoucherCode('');
    setDiscount(0);
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product_price * item.quantity), 0);
  const tax = subtotal * 0.11; // 11% tax

  // Simulated shipping cost based on courier
  const getShippingCost = () => {
    if (cartItems.length === 0) return 0;
    switch (courier) {
      case 'jne': return 15.00;
      case 'tiki': return 12.00;
      case 'pos': return 8.00;
      default: return 10.00;
    }
  };
  const shippingCost = getShippingCost();

  // Apply Voucher code simulation
  const applyVoucher = (code) => {
    const cleaned = code.trim().toUpperCase();
    if (cleaned === 'LENSLUX10') {
      setVoucherCode(cleaned);
      setDiscount(subtotal * 0.10); // 10% discount on items
      return { success: true, message: "Voucher LENSLUX10 applied! 10% discount subtracted." };
    } else if (cleaned === 'WELCOME5') {
      setVoucherCode(cleaned);
      setDiscount(Math.min(5.00, subtotal)); // $5 off
      return { success: true, message: "Welcome Voucher applied! $5 discount subtracted." };
    } else {
      return { success: false, message: "Invalid voucher code." };
    }
  };

  const removeVoucher = () => {
    setVoucherCode('');
    setDiscount(0);
  };

  const grandTotal = Math.max(0, subtotal + tax + shippingCost - discount);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Simulated Checkout payment processing
  const processCheckout = async (checkoutForm) => {
    if (!user) return { success: false, error: "Authentication required to checkout." };
    if (cartItems.length === 0) return { success: false, error: "Your shopping cart is empty." };

    try {
      const transactionId = `TX-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      
      const orderPayload = {
        user_id: user.id,
        customer_name: checkoutForm.name,
        phone: checkoutForm.phone,
        shipping_address: `${checkoutForm.addressLine}, ${checkoutForm.city}, ${checkoutForm.province}, ${checkoutForm.postalCode}`,
        shipping_details: {
          province: checkoutForm.province,
          city: checkoutForm.city,
          postal_code: checkoutForm.postalCode,
          courier: courier
        },
        subtotal: subtotal,
        shipping_cost: shippingCost,
        tax: tax,
        discount: discount,
        grand_total: grandTotal,
        payment_method: checkoutForm.paymentMethod, // qris, bank_transfer, cod, virtual_account
        payment_status: 'paid', // simulated checkout is auto paid or cod is pending/paid
        order_status: 'paid',
        transaction_id: transactionId,
        items: cartItems.map(item => ({
          product_id: item.product_id,
          product_name: item.product_name,
          product_price: item.product_price,
          quantity: item.quantity,
          total: item.product_price * item.quantity
        }))
      };

      const createdOrder = await db.orders.create(orderPayload);
      clearCart();
      return { success: true, order: createdOrder };
    } catch (e) {
      console.error(e);
      return { success: false, error: e.message };
    }
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      subtotal,
      tax,
      shippingCost,
      discount,
      grandTotal,
      itemCount,
      voucherCode,
      applyVoucher,
      removeVoucher,
      courier,
      setCourier,
      shippingAddress,
      setShippingAddress,
      processCheckout
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
