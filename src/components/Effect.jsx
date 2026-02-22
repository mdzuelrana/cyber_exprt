import { useEffect, useState } from "react";

let count=0;

const Effect = () => {
    const [users,setUsers]=useState([]);
    const [dependencyA,setDependencyA]=useState(0);
    const [dependencyB,setDependencyB]=useState(0);
    useEffect(()=>{
        console.log("occured");
    },[dependencyA,dependencyB]);
    return (
        <div>
            <h1>userlist{++count}</h1>
            <button onClick={()=>setDependencyA(Math.random())} className="m-5 rounded bg-blue-500 text-white">Dependency A</button>
            <button onClick={()=>setDependencyB(Math.random())} className="rounded bg-blue-500 text-white m-5">Dependency B</button>
        </div>
    );
};

export default Effect;