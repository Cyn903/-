import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Signing in as: ${form.username}`);
  };

  const handleForgotPassword = () => {
    navigate("/forgot-password");
  };

  return (
    <div className="login-page">
      <section className="lp-left">
        <div className="lp-left-inner">
          <div className="wb-shadow-wrapper">
            <h1 className="wb-shadow" aria-hidden="true">Welcome back!</h1>
          </div>
          <div className="wb-main-wrapper">
            <h1 className="wb-main">Welcome back!</h1>
          </div>
          <div className="wb-mainn-wrapper">
            <h1 className="wb-mainn">Welcome back!</h1>
          </div>

          <div className="welcome-section">
            <img src="/my-image.jpg" alt="Welcome illustration" className="welcome-img" />
            <p className="lead">Enter your credentials to continue</p>
            <p className="tagline">A new chapter starts here !!!</p>
          </div>
        </div>
      </section>

      <section className="lp-right">
        <div className="card">
          <header className="card-head">
            <h2>LOGIN</h2>
            <p className="sub">Sign in to your account or create a new one</p>
          </header>

          <form className="form" onSubmit={handleSubmit}>
            <label className="label label-username" htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="Enter your username"
              value={form.username}
              onChange={handleChange}
              className="input input-username"
              required
            />

            <label className="label label-password" htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="input input-password"
              required
            />

            <button type="submit" className="btn btn-submit">Sign In</button>

            <button
              type="button"
              className="btn btn-google"
              onClick={() => alert("Google Sign-In clicked")}
            >
              <img src="/assets/Google__G__logo.svg" alt="Google" className="google-icon" />
              Continue with Google
            </button>

            <button
              type="button"
              className="link btn-forgot"
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
