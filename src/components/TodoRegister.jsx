import React from 'react'
import "../styles/todoLogin.css"
import { Link, useNavigate } from 'react-router-dom';


function TodoRegister() {
    const navigate=useNavigate();
  return (
      <div className="container_box">
    <div className="form-box">
      <h2>Create Account</h2>
      <form>
        <input className='form-input' type="text" placeholder="Full Name" required />
        <input className='form-input' type="email" placeholder="Email" required />
        <input className='form-input' type="password" placeholder="Password" required />
        <input className='form-input' type="password" placeholder="Confirm Password" required />
        <button className='form-button' type="submit" onClick={()=>navigate("/")}>Register</button>
        <p>Already have an account?  <Link to="/">Login</Link></p>
      </form>
    </div>
  </div>
  )
}

export default TodoRegister