export interface Ring {
  id: string;
  name: string;
  meaning: string;
  description: string;
  price: number;
  material: string;
  size: string;
  weight: string;
  image: string;
  detailImages: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  ring: Ring;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (ring: Ring) => void;
  removeFromCart: (ringId: string) => void;
  updateQuantity: (ringId: string, quantity: number) => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  clearCart: () => void;
}