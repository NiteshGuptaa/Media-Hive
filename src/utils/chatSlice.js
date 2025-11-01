import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
   name : "chat",
   initialState :{
      massages : [],
   },
   reducers : {
     addChat: (state, action)=>{
        if(state.massages.length >= 20 ){
         state.massages.shift();
        }
        state.massages.push(action.payload);
     },
   }

})

export const{addChat} = chatSlice.actions;
export default chatSlice.reducer;