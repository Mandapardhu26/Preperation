
// import Chatbot from "react-chatbot-kit";
import {useState} from "react";

import { Chatbot } from "supersimpledev";

export function ChatInput({setChatMessage}){
   const [input,updateInput]=useState("");

   function setInput(event){

    updateInput(event.target.value);

   }
    function sendMessage() {
      const response=Chatbot.getResponse(input);
    setChatMessage(prev => [
    ...prev,
    {
      message: input,
      role: "user",
      id: crypto.randomUUID()
    },{
      message: response,
      role:"robot",
      id:crypto.randomUUID()
       
    }
  ]);
    updateInput("");
}
//     const response=Chatbot.getResponse(input);
//     setChatMessage(prev=>[
//       ...prev,
//       {
//         message:input,
//         role:"user",
//         id:crypto.ramdomUUID()
//     },{
//       message:response,
//       role:"robot",
//         id:crypto.ramdomUUID()
//     }
  
  
// ]);
//    updateInput("");
// }

   

    return(
        <>
        <input placeholder="something" onChange={setInput} value={input}/>
        <button onClick={sendMessage}>send</button>
        </>
    )

  }


