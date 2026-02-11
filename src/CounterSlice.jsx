import { createSlice } from "@reduxjs/toolkit";

let CounterSlice=createSlice({
    name:'counterslice',
    initialState:5,
    reducers:{
        square:(state)=>state**2,
        cube:(state)=>state**3,
        getapi:(state,payload)=>{
            console.log(payload)
            return state=payload.payload
        }
    }
})
export let {square,cube,getapi}=CounterSlice.actions
export default CounterSlice
