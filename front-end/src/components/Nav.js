//here headers will be created

import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Nav=()=>{
    const auth =localStorage.getItem('user');

    // jab bhi navigation ke andar kuch bhi change hoga to ye khud hi rerender kar deta h -->navigation hook
    const navigate = useNavigate();
    const logout=()=>{
      localStorage.clear();
      navigate('/signup')

    }



    return (
       <div>
         <img 
         alt="logo"
         className="logo"
         src="data:image/png;base64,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"></img>
        { auth ? <ul className="nav-ul">

            <li><Link to="/">Products</Link></li>
            <li><Link to="/add">Add Product</Link></li>
            <li><Link to="/update">update Product</Link></li>
            <li><Link to="/profile">Profile </Link></li>
            {/* If the user is logged in, show Logout instead of Signin */}
            <li><Link onClick={logout} to="/signup">Logout({JSON.parse(auth).name})</Link></li>

            
          
</ul>
:
<ul  className="nav-ul nav-right ">
     <li><Link to="/signup">Sign Up</Link></li>
   <li><Link to="/login">Login</Link></li>
   
   
</ul>



       
        }
       </div>

    )
}

export default Nav;



