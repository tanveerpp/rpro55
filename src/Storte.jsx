import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "./CounterSlice";
let Store=configureStore({
    reducer:{
        counter:CounterSlice.reducer
    }
})
export default Store