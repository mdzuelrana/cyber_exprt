import { useState } from "react";


const Person = () => {
    const [person,setPerson]=useState({
        firstName:"af",
        lastName:"dd",
        email:"user@gmail.com",
        address:{
            city:"mirpur",
            state:"dhaka",
        }
    });
    const handleClick=()=>{
        const newPerson={
            ...Person,
            address:{
                ...Person.address,
                city:"dhanmondi",
            }
        }
        setPerson(newPerson);
    };
    return (
        <div>
            <button onClick={handleClick} className="px-3 py-2 rounded-sm bg-blue-500 text-white">Click Me</button>
        </div>
    );
};

export default Person;