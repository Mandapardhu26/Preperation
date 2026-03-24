import{useState} from"react";

function Login(){
  const [user,updateUser]=useState("");
   const [password,updatePassword]=useState("");
   const[showPass,updatepassShow]=useState(false);
function setUser(event){
    updateUser(event.target.value);
}
function setPassword(event){
    updatePassword(event.target.value);
}
function Reset(){
     updateUser("");
     updatePassword("");

}
function setShow(){
     if(!showPass){
        updatepassShow(true);
     }else{
        updatepassShow(false);
     }
}

    return(
        <>
          <input placeholder="hello" onChange={setUser} />
          <p>{user}</p>
          <input type={showPass===true?"password":"text"} placeholder="passsword" onChange={setPassword} />
            <p>{password}</p>
          <button onClick={Reset}>login</button>

          <button onClick={setShow}>show password</button>
        </>
    );

}
export default Login;
