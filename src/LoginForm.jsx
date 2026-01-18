import React, { useState } from "react";
import axios from "axios";
import "./LoginForm.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/signin", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      alert("Login successful ✅");

    } catch (error) {
      alert(
        error.response?.data?.message || "Login failed ❌"
      );
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-heading">
          <h1>LifeBox NextGen</h1>
          <p>Secure Login Portal</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@lifebox.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <button type="submit">Login</button>
        </form>

        <p className="login-footer">© 2026 LifeBox NextGen</p>
      </div>
    </div>
  );
}
