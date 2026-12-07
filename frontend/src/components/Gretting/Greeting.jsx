import {useState} from "react";
export default function Greeting() {
    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    const handleChange=()=>{localStorage.setItem("name", name);
        localStorage.setItem("age", age);
        alert("Data saved to local storage");
        setName("");
        setAge("");
    }
    return(
        <>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}
        placeholder="Enter your name"/>
        <input type="number" value={age} onChange={(e)=>setAge(Number(e.target.value))}
        placeholder="Enter your age"/>
        <button onClick={handleChange}>Save Data</button>
        </>
    );

}