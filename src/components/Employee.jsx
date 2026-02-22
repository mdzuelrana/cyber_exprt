import { useState } from "react";


const Employee = () => {
    
    const employeeArr=[
        {name:"rahim",age:20},
        {name:"john",age:30},
    ];
    const [employee,setEmployee]=useState(employeeArr)
    const handleClick=()=>{
        setEmployee(
            employee.map((emp)=>(emp.name==="john" ? {...emp,age:40}:emp))
        );
    };
    return (
        <div>
            <ul className="list-disc m-5">
                {
                    employee.map((emp,index)=>(
                        <li key={index}>Name:{emp.name}  Age:{emp.age}</li>
                    ))
                }
            </ul>
            <button onClick={handleClick} className="rounded bg-blue-500 text-white">Click to Update Age</button>
            
        </div>
    );
};

export default Employee;