// it is a wrapper

import React from "react";
import{Navigate,Outlet} from 'react-router-dom'





// ye ek wrapper h ,  jo ki on use ,  components  ko private kar deta h
const PrivateComponent=()=>{

// checking ki user logged in h ya nhi through local storage
const auth =localStorage.getItem('user');

return auth?<Outlet/>:<Navigate to ="/signup"/> // agr auth me kuch h to outlet show karo otherwise signup page pe land kar do 
// don't show any other pages

   
}

export default PrivateComponent;

