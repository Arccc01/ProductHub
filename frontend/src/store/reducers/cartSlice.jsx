import { createSlice } from "@reduxjs/toolkit";

const initialState ={
   cart:[]
}

const cartSlice = createSlice({
    name:"carts",
    initialState,
    reducers:{
        loadcart : (state,action)=>{
            state.cart = action.payload
        }
    },
})

export const {loadcart} = cartSlice.actions
export default cartSlice.reducer