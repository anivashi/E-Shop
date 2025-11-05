import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity++;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }

      state.totalQuantity++;
      state.totalPrice += product.price;
    },

    increaseQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        item.quantity++;
        state.totalQuantity++;
        state.totalPrice += item.price;
      }
    },

    decreaseQty: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;

      if (item.quantity === 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        item.quantity--;
      }

      state.totalQuantity--;
      state.totalPrice -= item.price;
    },
    removeFromCart: (state, action) => {
  const id = action.payload;
  const item = state.items.find((i) => i.id === id);

  if (!item) return;

  // subtract totals before removing
  state.totalQuantity -= item.quantity;
  state.totalPrice -= item.price * item.quantity;

  // remove item
  state.items = state.items.filter((i) => i.id !== id);
},
clearCart: (state) => {
  state.items = [];
  state.totalQuantity = 0;
  state.totalPrice = 0;
}


  },
});

export const { addToCart, increaseQty, decreaseQty, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
