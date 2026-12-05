import { useState } from "react";
export default function Greeting(){
    const [name, setName] = useState("Mayar");
    const [age, setAge] = useState(10);
    const [email, setEmail] = useState("mayar@gmail.com");
    const handleSubmit = (e) => {localStorage.setItem("name", name);
        localStorage.setItem("age", age);
        localStorage.setItem("email", email);
        alert("Data saved to local storage!")
        setName("");
        setAge(10);
        setEmail("");
    };

    return(
        <>
        <input type="text" value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Enter your name" />

        <input type="number" value={age} 
        onChange={(e) => setAge(Number(e.target.value))} 
        placeholder="Enter your age" />

        <input type="email" value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        placeholder="Enter your email" />

        <button onClick={handleSubmit}>Submit</button>
        </>
    );
}