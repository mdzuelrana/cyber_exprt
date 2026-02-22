
const Cart = ({cartItems,onClear,onRemove}) => {
    return (
        <div>
            <ul className="list-disc m-5">
                {cartItems.map((item,index)=>(
                    <li key={index} onClick={()=>onRemove(item)}>{item}</li>
                ))}
            </ul>
            <button onClick={onClear} className="px-3 py-2 rounded bg-blue-500 text-white">Clear Product</button>
        </div>
    );
};

export default Cart;