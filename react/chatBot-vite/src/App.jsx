// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
 import './App.css'
import { ChatInput } from "./assets/components/ChatInput.jsx";
import { ChatMessages } from "./assets/components/ChatMessages.jsx";
import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  
  return (
       <div className="app">
      <ChatMessages  
      chatMessages={messages}
      />
      <ChatInput
      
        setChatMessage={setMessages}
      />
    </div>
    
  );
}

export default App;
