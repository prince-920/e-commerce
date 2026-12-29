// creating login ui interface

import React, { useEffect ,useState} from "react";

import { useNavigate } from "react-router-dom";





// done backend+ frontend of login page
const Login =()=>{
    const [email,setEmail]=React.useState('');
    const [password,setPassword]=React.useState('');
    const Navigate =useNavigate();

    // ye solve karta h ki agr data localstorage se delete ho gya h then ap url se login nhi kar sakte 
        useEffect(()=>{
            const auth =localStorage.getItem('user');
            if ( auth){
                Navigate('/')
            }
    
        })


const handleLogin= async()=>{
    console.warn("email,password" ,email,password);

    let result=await fetch('http://localhost:5001/login',{
        method:'post',
        body:JSON.stringify({email,password}),
        headers:{
            'content-type':'application/json'
        }
    });
    result = await result.json();
        console.warn(result)
        if ( result.name){
            // local storage me stringify karke set karte h
            localStorage.setItem("user",JSON.stringify(result));// need to make navige now for navigation
Navigate("/")
        }
        else{
            alert("please enter correct details ☹️")
        }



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