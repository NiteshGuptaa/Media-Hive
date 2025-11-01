import { createSlice } from "@reduxjs/toolkit";

const videoContentSlice = createSlice({
    name : "videoContent",
    initialState : {
        videoName : "",
    },
    reducers : {
        addVideoName : (state, action)=>{
            state.videoName = action.payload;
        }
    }
})

export const {videoName, addVideoName} = videoContentSlice.actions;
export default videoContentSlice.reducer;