import { useEffect, useState } from "react";


const APIFetch = () => {
    const [users,setUsers]=useState([]);
    const [error,setError]=useState("");
    // useEffect(
    //     ()=>{
    //         fetch('https://jsonplaceholder.typicode.com/users')
    //         .then(res=>res.json())
    //         .then(data=>setUsers(data));
    //     },[]
    // );
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((data)=>setUsers(data.data))
        .catch((err)=>setError(err.message));
        
    },[]);
    return (
        <div>
            <ul>
                {error && <p>{error}</p>}
                {users.map((user)=>(
                    <li key={user.id}>{users.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default APIFetch;