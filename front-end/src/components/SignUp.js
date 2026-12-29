import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // ye ek hook h jo hme redirect karane ke kam me ata h



const SignUp = () => {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    // if user logged in h then wo sign up page open nhi kar sakta h 

    //ohk
    const Navigate= useNavigate();//This is a React Router DOM hook used to navigate from one page to another programmatically.

    useEffect(()=>{
        const auth =localStorage.getItem('user');
        if ( auth){
            Navigate('/')
        }

    })



    const collectData = async () => {
        console.warn(name, email, password)

        // integrating frontend with backend 

        let result = await fetch('http://localhost:5001/register', {  //(url, body)
            method: 'post',
            body: JSON.stringify({ name, email, password }),
            headers: {
                'Content-Type': 'application/json'
            },


        });
        result = await result.json()
        console.warn(result);

        // it does ki jaise hi sigup button ko click kara after filling the data other pages khul jayega without need of render
        if  ( result){
            Navigate('/')
        }

        // storing data in local storage in browser 
        localStorage.setItem("user",JSON.stringify(result));

        





    }





    return (
        <div className="register">

            <h1>Register</h1>
            <input className="inputBox" type="text"
                value={name} onChange={(e) => setName(e.target.value)}  //hook
                placeholder="Enter Name" />
            <input className="inputBox" type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter Email" />
            <input className="inputBox" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter Password" />

            <button className="appButton" type="button"
                onClick={collectData}  //usestate hook
            >SignUp</button>

        </div>
    )



}
export default SignUp;