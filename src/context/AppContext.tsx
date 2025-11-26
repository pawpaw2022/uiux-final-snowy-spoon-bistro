import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Order, MenuItem, OrderStatus } from '../types';
import { menuItems } from '../data/menu';

interface AppState {
  cart: CartItem[];
  orders: Order[];
  menuItems: MenuItem[];
  isOwner: boolean;
  toast: { message: string; visible: boolean } | null;
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { dishId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { orderId: string; status: OrderStatus } }
  | { type: 'UPDATE_MENU_ITEM'; payload: MenuItem }
  | { type: 'TOGGLE_OWNER_MODE' }
  | { type: 'SHOW_TOAST'; payload: string }
  | { type: 'HIDE_TOAST' }
  | { type: 'REORDER'; payload: CartItem[] };

const initialState: AppState = {
  cart: [],
  orders: [],
  menuItems: menuItems,
  isOwner: false,
  toast: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIndex = state.cart.findIndex(
        item => 
          item.dish.id === action.payload.dish.id &&
          item.size === action.payload.size &&
          item.spiceLevel === action.payload.spiceLevel
      );
      
      if (existingIndex >= 0) {
        const newCart = [...state.cart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + action.payload.quantity
        };
        return { ...state, cart: newCart };
      }
      
      return { ...state, cart: [...state.cart, action.payload] };
    }
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.dish.id !== action.payload)
      };
    
    case 'UPDATE_CART_QUANTITY': {
      const { dishId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(item => item.dish.id !== dishId)
        };
      }
      return {
        ...state,
        cart: state.cart.map(item =>
          item.dish.id === dishId ? { ...item, quantity } : item
        )
      };
    }
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'PLACE_ORDER':
      return {
        ...state,
        orders: [action.payload, ...state.orders],
        cart: []
      };
    
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        )
      };
    
    case 'UPDATE_MENU_ITEM':
      return {
        ...state,
        menuItems: state.menuItems.map(item =>
          item.id === action.payload.id ? action.payload : item
        )
      };
    
    case 'TOGGLE_OWNER_MODE':
      return { ...state, isOwner: !state.isOwner };
    
    case 'SHOW_TOAST':
      return { ...state, toast: { message: action.payload, visible: true } };
    
    case 'HIDE_TOAST':
      return { ...state, toast: null };
    
    case 'REORDER':
      return { ...state, cart: action.payload };
    
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addToCart: (item: CartItem) => void;
  removeFromCart: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateMenuItem: (item: MenuItem) => void;
  toggleOwnerMode: () => void;
  showToast: (message: string) => void;
  reorder: (items: CartItem[]) => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addToCart = (item: CartItem) => {
    dispatch({ type: 'ADD_TO_CART', payload: item });
    dispatch({ type: 'SHOW_TOAST', payload: `Added ${item.dish.name} to cart 🎄` });
    setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 3000);
  };

  const removeFromCart = (dishId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: dishId });
  };

  const updateQuantity = (dishId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { dishId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const placeOrder = (order: Order) => {
    dispatch({ type: 'PLACE_ORDER', payload: order });
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    dispatch({ type: 'UPDATE_ORDER_STATUS', payload: { orderId, status } });
  };

  const updateMenuItem = (item: MenuItem) => {
    dispatch({ type: 'UPDATE_MENU_ITEM', payload: item });
  };

  const toggleOwnerMode = () => {
    dispatch({ type: 'TOGGLE_OWNER_MODE' });
  };

  const showToast = (message: string) => {
    dispatch({ type: 'SHOW_TOAST', payload: message });
    setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 3000);
  };

  const reorder = (items: CartItem[]) => {
    dispatch({ type: 'REORDER', payload: items });
  };

  const getCartTotal = () => {
    return state.cart.reduce((total, item) => {
      let itemPrice = item.dish.price;
      if (item.size && item.dish.sizes) {
        const sizeOption = item.dish.sizes.find(s => s.name === item.size);
        if (sizeOption) {
          itemPrice += sizeOption.priceModifier;
        }
      }
      return total + (itemPrice * item.quantity);
    }, 0);
  };

  const getCartItemCount = () => {
    return state.cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        placeOrder,
        updateOrderStatus,
        updateMenuItem,
        toggleOwnerMode,
        showToast,
        reorder,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

