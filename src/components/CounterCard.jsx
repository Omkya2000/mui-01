import {Card,Button,Typography} from "@mui/material";
import { useDispatch,useSelector } from "react-redux";
import { increment,decrement,reset } from "../features/counterSlice";


export default function CounterCard(){
    const counter=useSelector((state)=>state.counter.value);
    const dispatch=useDispatch()


    return(
    <Card sx={{p:2,mt:2}}>
        <Typography variant="h5">Counter:{counter}</Typography>
        <Button onClick={()=> dispatch(increment())}>+</Button>
        <Button onClick={()=>dispatch(decrement())}>-</Button>
        <Button onClick={()=>dispatch(reset())}>Reset</Button>
    </Card>
)
}


