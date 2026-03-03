import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    loadproduct: (state, action) => {
      state.product = action.payload;
    },

    loadlazyproduct: (state, action) => {
      const newProducts = action.payload;

      newProducts.forEach((p) => {
        const exists = state.product.find((item) => item.id === p.id);

        if (!exists) {
          state.product.push(p);
        }
      });
    },
    updateProduct: (state, action) => {
        state.product = state.product.map((p) =>
        p.id === action.payload.id ? action.payload : p,
      );
    },

    deleteProduct: (state, action) => {
      state.product = state.product.filter((p) => p.id !== action.payload);
    },
  },
});

export const { loadproduct, loadlazyproduct,updateProduct,deleteProduct } = productSlice.actions;
export default productSlice.reducer;
