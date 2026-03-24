import {useState} from "react"
export function Button(){
    const [count,setCount]=useState(0);
  function countHandler(){
   setCount(count+1);
  }


return(
<button onClick={countHandler}> click {count} times</button>
)
}