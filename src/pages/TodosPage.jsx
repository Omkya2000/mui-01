import { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import{addTodo,deleteTodo} from '../features/todoSlice'
import {Card,TextField,Button,Typography} from '@mui/material'


export default function TodosPage(){
    const todos=useSelector((s)=> s.todos?.items??[]);
    const dispatch=useDispatch();
    const [title,setTitle]=useState('');


    return(
        <Card sx={{p:2}}>
            <TextField label='Add Todo' value={title} onChange={(e)=> setTitle(e.target.value)}/>
                <Button onClick={()=>{dispatch(addTodo(title));setTitle('')}}>Add</Button>
                {
                    todos.map((t)=>{
                        <Typography key={t.id} onClick={()=>dispatch(deleteTodo(t.id))}>
                            {t.title}
                        </Typography>
                    })
                }
        </Card>
    )
}