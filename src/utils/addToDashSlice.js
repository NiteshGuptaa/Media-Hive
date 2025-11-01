import { createSlice } from "@reduxjs/toolkit";

const addToDahsSlice = createSlice({
    name: "addToDash",
    initialState: {
        watchLatter: [],
        likedVideos: [],
        history: [],
        playlists: [],
    },
    reducers:{
        addToWatchLatter: (state, action) => {
            if(state.watchLatter.find((ele)=> ele.id === action.payload.id) ){
                console.log("Video already in watch later");
                return;  // no need to add if video is already in the watch later list
            }
            state.watchLatter.push(action.payload);
        },
        addToLiked: (state, action) => {
            if(state.likedVideos.find((ele)=> ele.id === action.payload.id) ){
                console.log("Video already in liked list");
                return;  // no need to add if video is already in the liked list
            }
            state.likedVideos.push(action.payload);
            console.log("addToLiked after push", state.likedVideos)
        },
        addToHistory: (state, action) => {
            if(state.history.find((ele)=> ele.id === action.payload.id) ){
                console.log("Video already in history");
                return;  // no need to add if video is already in the history list
            }
            state.history.push(action.payload);
        },
        addToPlaylist: (state, action) => {
            if(state.playlists.find((ele)=> ele.id === action.payload.id) ){
                console.log("Video already in playlist");
                return;  // no need to add if video is already in the playlist list
            }
            state.playlists.push(action.payload);
        },
        removeFromWatchLatter: (state, action) => {
            console.log("removeFromWatchLatter action happen")
            console.log("action.payload.id =" + action.payload.id);
            state.watchLatter = state.watchLatter.filter((video) => video.id !== action.payload.id);
            console.log("removeFromWatchLatter after filter", state.watchLatter)

        },
        removeFromLiked: (state, action) => {
            state.likedVideos = state.likedVideos.filter((video) => video.id !== action.payload.id);
        },
        removeFromHistory: (state, action) => {
            state.history = state.history.filter((video) => video.id !== action.payload.id);
        },
        removeFromPlaylist: (state, action) => {
            state.playlists = state.playlists.filter((video) => video.id !== action.payload.id);
        }
       
    }

})

export const {addToWatchLatter, addToLiked, addToHistory, addToPlaylist, removeFromWatchLatter, removeFromLiked, removeFromHistory, removeFromPlaylist} = addToDahsSlice.actions;
export default addToDahsSlice.reducer;