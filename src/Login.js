import React, { useState } from "react";
import "./Login.css";

function Login({ setPage, formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (formData.email && formData.password) {
      setPage("spinner");
    } else {
      alert("Please enter a valid email and password.");
    }
  };

  const handleSignUp = () => {
    if (formData.name && formData.dob && formData.email && formData.password) {
      setPage("login");
      alert("Sign up successful! Please login.");
    } else {
      alert("Please fill all the fields correctly.");
    }
  };

  return (
    <div className="container">
      {formData && formData.page === "login" && (
        <div>
          <h2>Sign In</h2>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email || ""}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password || ""}
            onChange={handleChange}
          />
          <button className="button login-button" onClick={handleLogin}>
            Login
          </button>
          <p>
            Don't have an account?{" "}
            <span onClick={() => setPage("signup")} className="link">
              Sign Up
            </span>
          </p>
        </div>
      )}
      {formData && formData.page === "signup" && (
        <div>
          <h2>Sign Up</h2>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name || ""}
            onChange={handleChange}
          />
          <input
            type="date"
            name="dob"
            value={formData.dob || ""}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email || ""}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password || ""}
            onChange={handleChange}
          />
          <button className="button" onClick={handleSignUp}>
            Sign Up
          </button>
          <p>
            Already have an account?{" "}
            <span onClick={() => setPage("login")} className="link">
              Sign In
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default Login;
