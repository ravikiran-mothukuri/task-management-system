import axios from "axios";
import {Link,useNavigate } from "react-router-dom";
import "../styles/auth.css";
import { useState } from "react";

export default function Login() {

  const [email,setEmail]= useState("");
  const [password,setPassword]= useState("");

  const navigate= useNavigate();

  const handleLogin= async(e)=>{
    e.preventDefault();

    const data= {email,password};

    try{
      const res= await axios.post("http://localhost:8080/auth/login",data);
      const token= res.data;
      localStorage.setItem("token",token);
      alert("Login Successfully.");
      navigate("/dashboard")
    }catch(err){
      alert(err.response?.data || "Login Failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back 👋</h2>
        <p className="auth-subtitle">Login to continue</p>

        <form className="auth-form" onSubmit={handleLogin}>

          <input 
            type="email" 
            placeholder="Email" 
            required 
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
            />

          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            required 
            />

          <button className="auth-btn" type="submit">Login</button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
