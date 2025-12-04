import { useState } from "react";
import { register } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      alert("Registered! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Create your account</h2>
        <p className="auth-subtitle">Get started with projects and tasks</p>
        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>Name</label>
            <input type="text" className="auth-input" placeholder="Your name" onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="auth-field">
            <label>Email</label>
            <input type="email" className="auth-input" placeholder="you@example.com" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div className="auth-field">
            <label>Password</label>
            <input type="password" className="auth-input" placeholder="••••••••" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button type="submit" className="auth-btn">
            Create account
          </button>
        </form>
        <p className="auth-alt">
          Already have an account? <Link to="/login" className="auth-link">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
