import { createSlice } from "@reduxjs/toolkit";

const appslice = createSlice({
    name : "app",
    initialState: {
        isMenueOpen : false,
    },
    reducers:{
        toggleMenue : (state) =>{
            state.isMenueOpen = !state.isMenueOpen;
        },
        closeMenue : (state) =>{
            state.isMenueOpen = false;
        },
    },
});

export const {toggleMenue, closeMenue} = appslice.actions;
export default appslice.reducer;