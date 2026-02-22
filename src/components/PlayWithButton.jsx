import { useState } from "react";
import Alert from "./Alert";
import Button from "./Button";



const PlayWithButton = () => {
    const [alertVisible,setAlertVisible]=useState(false);
    const handleClick=()=> console.log("Button clicked");
    return (
        <div>
            {alertVisible &&(<Alert onClose={()=>setAlertVisible(false)} >You clicked on this button</Alert>)}
            <Button handleClick={()=>setAlertVisible(true)} ></Button>            
        </div>
    );
};

export default PlayWithButton;