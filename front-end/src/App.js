import './App.css';

import Nav from './components/Nav';
import { BrowserRouter } from "react-router-dom";
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Footer from './components/Footer';
import SignUp from './components/SignUp';
import PrivateComponent from './components/PrivateComponent';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Nav />
      <Routes>

        <Route element ={<PrivateComponent/>}>
        <Route path="/" element={<h1>product listing component</h1>}/> // "/" path pe ye browser page khulega
        <Route path="/add" element={<h1>Add Product component</h1>}/>
        <Route path="/update" element={<h1>update product component</h1>}/>
        <Route path="/profile" element={<h1>product profile component</h1>}/>
        <Route path="/logout" element={<h1> logout component</h1>}/>
        </Route>


        <Route path='/signup' element={<SignUp/> }/>// component is fed here 
      </Routes>
      </BrowserRouter>

      <Footer/>
    </div>
  );
}

export default App;


