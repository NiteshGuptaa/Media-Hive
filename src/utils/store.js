import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./appSlice";
import searchSlice from "./searchSlice";
import chatSlice from "./chatSlice";
import videoContentSlice from "./videoContentSlice";
import userSlice from "./userSlice"
import addToDashSlice from "./addToDashSlice";

const store = configureStore( {
    reducer : {
        app: appSlice,
        search : searchSlice,
        chat: chatSlice,
        videoContent : videoContentSlice,
        userSlice : userSlice,
        addToDashSlice : addToDashSlice,  // Added the slice for addToDash feature  // added this line to import the slice and add it to the store configuration.  // Important: The slice must be added to the root reducer to be accessible throughout the app.  // This is the equivalent of combining the slices in a single reducer.  // The state shape is determined by the union of all the slice states.  // The actions are dispatched to all slices.  //
    },
});

export default store;