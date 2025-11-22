import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name:'counter',
    initialState:10,
    reducers:{
        increaseby1 : (state) => state+1,
        decreaseby1 : (state) => state-1,
        increasebyvalue : (state,action) => state+=action.payload
    }
})

export const {increaseby1 , decreaseby1, increasebyvalue} = counterSlice.actions;

export default counterSlice.reducer;