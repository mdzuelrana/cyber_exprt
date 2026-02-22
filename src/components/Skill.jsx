import { useState } from "react";


const Skill = () => {
    const [skills,setSkill]=useState(["java","c++"]);
    const handleClick=()=>{
        setSkill([...skills,"react"]);
        setSkill(skills.filter((item)=>item!="python"));
        setSkill(skills.map((item)=>(item=="javascript"?(item="react"):item)));
    }
    return (
        <div>
            <ul>
                {skills.map((skill)=>(
                <li key={skill}>{skill}</li>
                ))}
            </ul>
            <button onClick={handleClick}>Add Skill</button>
        </div>
    );
};

export default Skill;