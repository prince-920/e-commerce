// creating login ui interface

import React from "react";




// done backend+ frontend of login page
const Login =()=>{
    const [email,setEmail]=React.useState('');
    const [password,setPassword]=React.useState('');
const handleLogin=()=>{
    console.warn(email,password);
}


    return(
        <div className="login">
            <h1>Login </h1>



       <input  className="inputBox" type="email" name="Enter email" placeholder="Enter Email" onChange={(e)=>setEmail(e.target.value)} value={email}/>
       <input   className="inputBox" type="password" name="Enter password" placeholder="Enter Password" onChange={(e)=>setPassword(e.target.value)} value={password}/>
       <button onClick={handleLogin} className="appButton" type="button">SignUp</button>





        </div>
    )

    
}
export default Login;