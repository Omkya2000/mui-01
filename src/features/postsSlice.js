import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";

import axios from "axios";

export const fetchPosts=createAsyncThunk('posts/fetchPosts',async()=>{
    const res=await axios.get("https://jsonplaceholder.typicode.com/posts?_limit=20");
    return res.data
})


const postsSlice=createSlice({
    name:'posts',
    initialState:{data:[],status:'idle'},
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchPosts.pending,(state)=>{
            state.status='loading'
        })
        .addCase(fetchPosts.fulfilled,(state,action)=>{
            state.status='succeeded';
            state.data=action.payload
        })
        .addCase(fetchPosts.rejected,(state)=>{
            state.status='failed'
        })
    }
})

export default postsSlice.reducer;