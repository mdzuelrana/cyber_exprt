
import { useForm } from "react-hook-form";
import {Trash2} from "lucide-react";
import { useState } from "react";
const CartApp = () => {
    const {register,handleSubmit,formState:{errors},}=useForm();
    const [cart,setCart]=useState([]);
    const addItem=(data)=>{
        const existintItem=cart.find((item)=>item.name===data.name);
        if(existintItem){
            setCart(
                cart.map((item)=>item.name===data.name?{...item,quantity:item.quantity+1}:item)
            );
        }
        else{
            setCart([
            ...cart,{name:data.name,price:parseFloat(data.price),quantity:1},
        ]);
        }
    };
    const increaseQuantity=(name)=>{
        setCart(cart.map(item=>item.name===name?{...item,quantity:item.quantity+1}:item));
    };
    const decreaseQuantity=(name)=>{
        setCart(cart.map(item=>item.name===name?{...item,quantity:item.quantity-1}:item)).filter((item)=>item.quantity>0);
    };
    const removeItem=(name)=>{
        setCart(cart.filter((item)=>item.name!==name));
    };
    const totalPrice=cart.reduce((total,item)=>(total+item.price*item.quantity),0);
    return (
        <div className="w-2/3 rounded shadow-lg bg-gray-100 mx-auto p-6">
            <form onSubmit={handleSubmit(addItem)} className="mb-4 space-y-2">
                <input {...register("name",{required:true})} type="text" placeholder="Item Name" className="border w-full p-2 rounded"/>
                <input {...register("price",{required:true})} type="number" placeholder="Item Price" className="border w-full p-2 rounded"/>
                <button className="bg-blue-500 text-white rounded px-3 py-2 w-full">Add Item</button>
            </form>
            {
                cart.length>0? (
                    <div>
                        {cart.map((item)=>(
                            <div key={item.name} className="flex items-center justify-between bg-white rounded p-2 mb-2">
                                <p>{item.name}</p>
                                <p>{item.price}</p>
                                <button onClick={()=>decreaseQuantity(item.name)} className="bg-red-500 text-white py-1 px-2 rounded">-</button>
                                <span>1</span>
                                <button onClick={()=>increaseQuantity(item.name)} className="bg-green-500 text-white py-1 px-2 rounded">+</button>
                                <button onClick={()=>removeItem(item.name)}>
                                    <Trash2/>
                                </button>
                            </div>
                        ))}
                        <div className="mt-4 font-bold text-lg">
                            Total Price:{totalPrice.toFixed(2)}
                        </div>
                    </div>
                ):(
                    <p>No cart items</p>
                )
            }
            
        </div>
    );
};

export default CartApp;