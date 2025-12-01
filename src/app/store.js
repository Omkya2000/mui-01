import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counterSlice"
import todosReducer from "../features/todoSlice"
import postsReducer from '../features/postsSlice'


export const store=configureStore({
    reducer:{
        counter:counterReducer,
        todos:todosReducer,
        posts:postsReducer
    }
})