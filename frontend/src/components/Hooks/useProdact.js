import { useState } from "react";
export const useProdacts=()=>{
  const [prodadct, setProdacts] = useState(
    JSON.parse(localStorage.getItem("users")),
);
return{prodadct}
}