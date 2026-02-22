// import React from 'react';

import { useState } from "react";

const List = ({items=[]},heading) => {
    
    const [selectIndex,setSelectedIndex]=useState(-1);
    // const handleItemPrint=(index)=> {selectIndex=index;}
    return (
        <div>
            <h1 className="font-bold">{heading}</h1>
            <ul className="list-decimal font-bold">
                {items.map((fruit,index) =>  {
                    return <li className={selectIndex=== index? 'bg-blue-500' :'' } onClick={()=>setSelectedIndex(index)} key={index}>{fruit}</li>
                })}
            </ul>
        </div>
    );
};

export default List;