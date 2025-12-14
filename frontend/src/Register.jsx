import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { 
      await register(name, email, password); 
      navigate("/"); 
    } 
    catch (err) { 
      console.error(err); 
      alert("Registration Failed"); 
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          {/* 1. Name Input */}
          <input 
            type="text" 
            className="form-control" 
            placeholder="Full Name" 
            onChange={e => setName(e.target.value)} 
            required 
          />
          
          {/* 2. Email Input */}
          <input 
            type="email" 
            className="form-control" 
            placeholder="Enter your email" 
            onChange={e => setEmail(e.target.value)} 
            required 
          />

          {/* 3. Password Input */}
          <input 
            type="password" 
            className="form-control" 
            placeholder="Create password" 
            onChange={e => setPassword(e.target.value)} 
            required 
          />

          {/* New Gradient Button */}
          <button className="btn btn-primary">Sign Up</button>
        </form>
        <p style={{marginTop: '15px', color: 'white'}}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}