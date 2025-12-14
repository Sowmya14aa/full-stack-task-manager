import { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { 
      await login(email, password); 
      navigate("/"); 
    } 
    catch (err) { 
      console.error(err);
      alert("Login Failed"); 
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          {/* Email Input - Same style as Register */}
          <input 
            type="email" 
            className="form-control" 
            placeholder="Enter your email" 
            onChange={e => setEmail(e.target.value)} 
            required 
          />

          {/* Password Input - Same style as Register */}
          <input 
            type="password" 
            className="form-control" 
            placeholder="Enter your password" 
            onChange={e => setPassword(e.target.value)} 
            required 
          />

          {/* Login Button - Same style as Register */}
          <button className="btn btn-primary">Login</button>
        </form>

        {/* Link - Perfect spacing from CSS */}
        <p>
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}