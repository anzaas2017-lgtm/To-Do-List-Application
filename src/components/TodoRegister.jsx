import React, { useState } from 'react'
import "../styles/todoLogin.css"
import { Link, useNavigate } from 'react-router-dom';


function TodoRegister() {
    const navigate=useNavigate();

     const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  }); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
     localStorage.setItem("user", JSON.stringify(formData));

    alert("Registered Successfully!");
    navigate("/");

    setFormData({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };


  return (
      <div className="container_box">
    <div className="form-box">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input className='form-input' name="username" type="text" placeholder="Full Name" value={formData.username}
            onChange={handleChange} required />
        <input className='form-input' name="email"  type="email" placeholder="Email" value={formData.email}
            onChange={handleChange} required  />
        <input className='form-input' name="password" type="password" placeholder="Password" value={formData.password}
            onChange={handleChange} required />
        <input className='form-input'  name="confirmPassword" type="password" placeholder="Confirm Password" value={formData.confirmPassword}
            onChange={handleChange} required/>
        <button className='form-button' type="submit">Register</button> 
        <p>Already have an account?  <Link to="/">Login</Link></p>
      </form>
    </div>
  </div>
  )
}

export default TodoRegister