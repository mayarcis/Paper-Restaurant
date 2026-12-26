import { useState } from "react";
export const useUsers=()=>{
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")),
);
return{users}
}