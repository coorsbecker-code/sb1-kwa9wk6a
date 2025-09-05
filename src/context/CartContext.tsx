import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, CartContextType, Ring } from '../types';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (ring: Ring) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.ring.id === ring.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.ring.id === ring.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ring, quantity: 1 }];
    });
  };

  const removeFromCart = (ringId: string) => {
    setItems(prevItems => prevItems.filter(item => item.ring.id !== ringId));
  };

  const updateQuantity = (ringId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(ringId);
      return;
    }
    setItems(prevItems =>
      prevItems.map(item =>
        item.ring.id === ringId ? { ...item, quantity } : item
      )
    );
  };

  const getTotalPrice = (): number => {
    return items.reduce((total, item) => total + item.ring.price * item.quantity, 0);
  };

  const getTotalItems = (): number => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        getTotalItems,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};