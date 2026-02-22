import { useForm } from "react-hook-form";


const HookForm = () => {
    
    
    const {register,handleSubmit,formState:{errors},}=useForm();
    const onSubmit=(data)=>{
        console.log(data);
    };
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="m-3">
                    <label className="block mb-2 text-gray-700 text-sm" htmlFor="name">Name:</label>
                    <input {...register("name",{required:true})} id="name" className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300" type="text" />
                    <label className="block mb-2 text-gray-700 text-sm" htmlFor="age">Age:</label>
                    <input {...register("age",{required:true})} id="age" className="px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300" type="number" />
                    {errors.name && <span>This field is required</span>}
                    <button className="px-3 py-2 bg-blue-500 text-white rounded">Submit</button>
                </div>
            </form>
        </div>
    );
};

export default HookForm;