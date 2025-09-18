import { useState } from 'react';
// import './hello.css';
import List from './List'
function Item({name, isPacked}){
    return <li>{isPacked?name+'✅':name}</li>;
}
export default function Hello(){
    const [count, setCount]=useState(0);
    const [value, setValue]=useState("type here!");
    return(<>
    <ol>
        <Item name="flashlight" isPacked={true}/>
        <Item name="sunglasses"/>
        <Item name="towel" isPacked={true}/>
    </ol>
        <input type="text" value={value}
        onChange={event=>setValue(event.target.value)}/>
        <p>You type {value.length} chars</p>
        <p>{parseFloat(value)}$ equal to {(parseFloat(value)*31.81).toFixed(2)}
            <button onClick={()=>setCount(count-1)}>-</button>
            <botton onClick={()=>setCount(0)}>reset</botton>
            <botton onClick={()=>setCount(count+1)}>+</botton>
            <p>You click {count} times</p>
        </p>
    </>)
}