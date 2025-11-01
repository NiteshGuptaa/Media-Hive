import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {},         
                             // "key" : [result1, result2, result3, ,,,]
    reducers : {
        cacheResults : (state, action)=>{
            state = Object.assign(state, action.payload);
        },
    },
});

export const {cacheResults} = searchSlice.actions;
export default searchSlice.reducer;