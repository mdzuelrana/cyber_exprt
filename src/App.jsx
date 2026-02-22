// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { useState } from 'react';
import './App.css'
import Assignment1 from './components/Aassignment1';
// import Alert from './components/Alert';
// import Button from './components/Button';
// import Cart from './components/Cart';
// import List from './components/List'
// import Navbar from './components/Navbar';
// import Person from './components/Person';

function App() {
// const handleClick=()=> console.log("clicked");
// const fruits=['apple','banana','pineapple','jackfruit','guava'];
// const cities=['dhaka','khulna','sylhet','rangpur','jashore'];
// const [cartItems,setCartItems]=useState(["product1","product2"]);
// const handleRemoveProduct=(item)=>{
//   setCartItems(cartItems.filter((product)=>product!=item));
// };
  return (
    <>
      {/* <List items={fruits} heading="Fruits"/>
      <List items={cities} heading="Cities"/> */}
      {/* <Button handleClick={handleClick} color="success"/>
      <Alert color="info">You clicked on this button<Alert/> */}
      {/* <Person></Person> */}
      {/* <Navbar cartItemsCount={cartItems.length}/>
      <Cart cartItems={cartItems} onClear={()=> setCartItems([])} onRemove={handleRemoveProduct}/> */}
      <Assignment1/>
    </>
  )
}

export default App
