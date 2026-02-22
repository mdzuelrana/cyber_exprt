import { useState } from "react";


const FormState = () => {
    
    const personobj={name:"",age:0};
    const [person,setPerson]=useState(personobj);
    const handleSubmit=(event)=>{
        event.preventDefault();
        
    };
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="m-3">
                    <label className="block mb-2 text-gray-700 text-sm" htmlFor="name">Name:</label>
                    <input onChange={(event) =>setPerson({...person,name:event.target.value})} id="name" className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300" type="text" />
                    <label className="block mb-2 text-gray-700 text-sm" htmlFor="age">Age:</label>
                    <input onChange={(event) =>setPerson({...person,age:event.target.value})} id="age" className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300" type="number" />
            
                    <button className="px-3 py-2 bg-blue-500 text-white rounded">Submit</button>
                </div>
            </form>
        </div>
    );
};

export default FormState;