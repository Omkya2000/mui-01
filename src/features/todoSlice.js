import { createSlice } from "@reduxjs/toolkit";


const todosSlice=createSlice({
    name:"todos",
    initialState:{items:[]},
    reducers:{
        addTodo:(state,action)=>{state.items.push({id:Date.now(),title:action.payload})}
    },
    deleteTodo:(state,action)=>{
        state.items=state.items.filter((t)=>t.id!==action.payload)
    }
})

export const {addTodo,deleteTodo}=todosSlice.actions
export default todosSlice.reducer