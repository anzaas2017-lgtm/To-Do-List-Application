import React from 'react'
import "../styles/todoLogin.css"
import { Link, useNavigate } from 'react-router-dom';


function TodoLogin() {
const navigate=useNavigate();
  
return (
    
    <div className="form-box">
      <h2>Login</h2>
      <form>
        <input className='form-input' type="email" placeholder="Email" required/>
        <input className='form-input' type="password" placeholder="Password" required/>
        <button className='form-button' type="submit" onClick={()=>navigate("/todoform")}>Login</button>
        <p>Don't have an account?  <Link to="/register">Register</Link></p>
      </form>
    </div>
  )
}

export default TodoLogin