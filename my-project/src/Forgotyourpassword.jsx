import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgotYourPassword.css";

export default function ForgotYourPassword() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert(`Reset password request sent for: ${form.email}`);
    navigate("/landing");
  };

  return (
   <div className="forgot-container">
  
  
  <section className="forgot-left">
    <h1 className="forgot-left-title forgot-left-title-1">
      Forgot your password?
    </h1>
    <h1 className="forgot-left-title forgot-left-title-2">
      Forgot your password?
    </h1>
    <h1 className="forgot-left-title forgot-left-title-3">
      Forgot your password?
    </h1>
        <img
          src="/my-image.jpg"
          alt="Forgot illustration"
          className="forgot-left-img"
        />
        <p className="forgot-left-text">
          No worries, we’ve got you covered!
          Just enter your email beside this message!
        </p>
      </section>

      
      <section className="forgot-right">
        <div className="forgot-card">

          {/* Card Header */}
          <div className="forgot-card-header">
            <h2 className="forgot-card-title">Reset your password</h2>
            <p className="forgot-card-subtitle">
              Please enter the email address you used to sign up.
            </p>
          </div>

          
          <form onSubmit={handleSubmit} className="forgot-form">

            
            <div className="form-group email-group">
              <label className="form-label email-label" htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input email-input"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            
            <div className="form-group new-password-group">
              <label className="form-label new-password-label" htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                className="form-input new-password-input"
                placeholder="Enter your new password"
                value={form.newPassword}
                onChange={handleChange}
                required
              />
            </div>

           
            <div className="form-group confirm-password-group">
              <label className="form-label confirm-password-label" htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="form-input confirm-password-input"
                placeholder="Please confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            
            <div className="form-button">
              <button type="submit" className="submit-btn">Submit</button>
            </div>

          </form>
        </div>
      </section>

    </div>
  );
}
