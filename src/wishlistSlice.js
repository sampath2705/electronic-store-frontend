import { createSlice } from "@reduxjs/toolkit";
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { items: JSON.parse(localStorage.getItem("volt-wishlist") || "[]") },
  reducers: {
    toggleWishlist(state, action) {
      const id = String(action.payload);
      const exists = state.items.includes(id);
      state.items = exists ? state.items.filter(item => item !== id) : [...state.items, id];
      localStorage.setItem("volt-wishlist", JSON.stringify(state.items));
    }
  }
});
export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;