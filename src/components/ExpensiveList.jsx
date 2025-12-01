
import React,{useMemo} from "react";

const ExpensiveList=({items})=>{
    const sorted=useMemo(()=>{
        console.log('Heavy sort running');
        return [...items].sort((a,b)=>a.localeCompare(b));
        
    },[items])

    return sorted.map((i)=> <p key={i}>{i}</p>)
}

export default React.memo(ExpensiveList)