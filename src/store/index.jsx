import { configureStore } from "@reduxjs/toolkit";
import  counterSlice  from "../app/counterSlice";

export default configureStore({
    reducer:{
        counter: counterSlice,
    },
})