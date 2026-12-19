
import { useState } from "react";
import api from "../services/api";

import { useNavigate } from "react-router-dom";
import {Link}from  "react-router-dom" ;
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      console.log("Login Response:", response.data);
      console.log("Token value:", response.data.token);
     console.log("Token type:", typeof response.data.token);





localStorage.setItem("token", response.data.token);

const savedToken = localStorage.getItem("token");

console.log("Token type:", typeof savedToken);
console.log("Token exists:", !!savedToken);
console.log("Token preview:", savedToken?.slice(0, 15));

      if (response.data.role === "admin") {
        navigate("/home");
      } 
      else if (response.data.role === "student") {
        navigate("/user-dashboard");
      } 
      else {
        console.log("Role not matched:", response.data.role);
      }

    } catch (err) {
      console.log("Status:", err.response?.status);
      console.log("Backend Message:", err.response?.data);
      console.log("Error:", err.message);
    }
  };

  return (
    <>
    <form className="container mt-5" onSubmit={handleSubmit}>
      <h2 className="mb-4">Login</h2>

      <div className="mb-3">
        <label>Email</label>
        <input
          type="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label>Password</label>
        <input
          type="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

        <div className="mb-3 text-end">
        <Link to="/forgot-password">
          Forgot Password?
        </Link>
      </div>

      <button type="submit" className="btn btn-primary">
        Login
      </button>
    </form>
    <p>
    Don't have an account?
    <Link to="/register"> Register</Link>
</p>
</>
  );
}

export default Login;
