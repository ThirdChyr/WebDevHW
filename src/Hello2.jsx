import { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
export default function Hello(){
    const {n,m} = useParams();
    const ulString = new URLSearchParams(useLocation().search);
    const name = ulString.get("name");
    const lname = ulString.get("lname");
    return(<>
    <h1>Hello</h1>
    <p>Your name is {n} {m} {name} {lname}</p>
    </>);
}