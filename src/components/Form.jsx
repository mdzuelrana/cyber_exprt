import { useRef } from "react";


const Form = () => {
    const nameRef=useRef(null);
    const ageRef=useRef(null);
    const person={name:"",age:0};
    const handleSubmit=(event)=>{
        event.preventDefault();
        console.log("captured");
        if(nameRef.current!=null) person.name=nameRef.current.value;
        if(ageRef.current!=null) person.age=parseInt(ageRef.current.value);
    };
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="m-3">
                    <label className="block mb-2 text-gray-700 text-sm" htmlFor="name">Name:</label>
                    <input ref={nameRef} id="name" className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300" type="text" />
                    <label className="block mb-2 text-gray-700 text-sm" htmlFor="age">Age:</label>
                    <input ref={ageRef} id="age" className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300" type="number" />
            
                    <button className="px-3 py-2 bg-blue-500 text-white rounded">Submit</button>
                </div>
            </form>
        </div>
    );
};

export default Form;