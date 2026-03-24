
import{ChatMessage}from"./ChatMessage"
export function ChatMessages({chatMessages}){
  
  return(
    <div className="chat-messages">
      {chatMessages.map((msg)=>{
       return(
          <ChatMessage
              message={msg.message}
              sender={msg.role}
              key={msg.id}
            />
       )
      }
    
    )}
</div>
  );

}
