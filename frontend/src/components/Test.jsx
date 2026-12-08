
import{useState} from "react";
function Test(){
    const [number,setNumber]=useState(0);
    const style = {
        button: {backgroundColor: "blue", color: "white", padding: "10px",margin: "10px"},};

    const handleAdd =()=>{
        setNumber((c)=>c+1);};
    const handleSubtract =()=>{
        setNumber((c)=>c-1);};
    const resetzero =()=>{
        setNumber((c)=>0);};    

    const handleAddtan =()=>{
        setNumber((c)=>c+10);};
    const handleSubtracttan =()=>{
        setNumber((c)=>c-10);};    
    const resethand =()=>{
        setNumber((c)=>100);};




    return (
        <div>
            <p>Number: {number}</p>
            <button style={style.button} onClick={handleAdd}>+1</button>
            <button style={style.button} onClick={handleSubtract}>-1</button>
            <button style={style.button} onClick={resetzero}>Reset0</button>

            <button style={style.button} onClick={handleAddtan}>+10</button>
            <button style={style.button} onClick={handleSubtracttan}>-10</button>
            <button style={style.button} onClick={resethand}>Reset100</button>
            
        </div>
    );
}

export default Test;