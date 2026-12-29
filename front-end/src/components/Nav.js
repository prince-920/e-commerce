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
         <ul className="nav-ul">

            <li><Link to="/">Products</Link></li>
            <li><Link to="/add">Add Product</Link></li>
            <li><Link to="/update">update Product</Link></li>
            <li><Link to="/profile">Profile </Link></li>
            {/* If the user is logged in, show Logout instead of Signin */}

            <li>{auth?<Link onClick={logout} to="/signup">Logout</Link>:
                <Link to ="/signup">SignUp</Link>}
                </li>
          
             <li><Link to="/login">Login page</Link></li>


        </ul>
     
       </div>

    )
}

export default Nav;



  