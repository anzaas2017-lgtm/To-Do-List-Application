import React from 'react'
import "../styles/todoLogin.css"
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';


function TodoLogin() {
    const navigate=useNavigate();
     const [formData, setFormData] = useState({
        email: "",
        password: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = (e) => {
    e.preventDefault();
   
  // Get registered user from localStorage
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("No user registered!");
      return;
    }

    if (
      formData.email === user.email &&
      formData.password === user.password
    ) {
      alert("Login Successful");
      navigate("/todoform")
    } else {
      alert("Invalid Email or Password");
    }
  };

  
return (
    
    <div className="form-box">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input className='form-input' name="email" type="email" placeholder="Email" required  value={formData.email}
        onChange={handleChange}/>
        <input className='form-input' name="password" type="password" placeholder="Password" required  value={formData.password}
        onChange={handleChange}/>
        <button className='form-button' type="submit">Login</button>
        <p>Don't have an account?  <Link to="/register">Register</Link></p>
      </form>
    </div>
  )
}

export default TodoLogin