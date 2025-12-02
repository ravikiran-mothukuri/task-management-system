import axios from "axios";
import { Link,useNavigate } from "react-router-dom";
import "../styles/auth.css";
import { useState } from "react";

export default function Register() {
  const [name,setName]= useState("");
  const [email,setEmail]= useState("");
  const [password,setPassword]= useState("");
  const role= "USER";
  const navigate= useNavigate();

  const handleRegister= async(e)=>{
    e.preventDefault();


    const user= {name,email,password,role};
    try{
      const res= await axios.post("http://localhost:8080/auth/register",user);
      alert(res.data);
      navigate('/');
      
    }catch(err){
      alert(err.response?.data || "Something went wrong.");
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account ✨</h2>
        <p className="auth-subtitle">Join our quick delivery service</p>

        <form className="auth-form" onSubmit={handleRegister}>

          <input 
            type="text" 
            placeholder="Full Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required />

          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
            required />

          <input 
            type="password" 
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
            placeholder="Password" 
            required />

          <button className="auth-btn" type="submit">Register</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}
