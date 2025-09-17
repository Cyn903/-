import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import "./SignUp.css";

function SignUp() {
  const navigate = useNavigate(); // สำหรับ redirect หน้า
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    faculty: "",
    major: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", form);
    navigate("/"); 
  };

  return (
    <div className="signup-container">
      <section className="signup-left">
        <h1 className="signup-title">Welcome!</h1>
        <h2 className="signup-subtitle">Welcome!</h2>

        <p className="signup-text">
          Unlock knowledge. <br /> Create your account today.
        </p>

         <div className="signup-image-wrapper">
          <img className="signup-img" src="/12.jpg" alt="kids" />
        </div>
      </section>

      <section className="signup-right">
        <div className="signup-card">
          <form className="signup-form" onSubmit={handleSubmit}>
            <label>First Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              placeholder="Enter your last name"
              value={form.lastName}
              onChange={handleChange}
              required
            />

            <div className="row">
              <div className="column">
                <label>Faculty</label>
                <select
                  name="faculty"
                  value={form.faculty}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose Faculty</option>
                  <option>Engineering</option>
                  <option>Science</option>
                  <option>Arts</option>
                </select>
              </div>

              <div className="column">
                <label>Major</label>
                <select
                  name="major"
                  value={form.major}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose Major</option>
                  <option>Computer Science</option>
                  <option>Mathematics</option>
                  <option>Design</option>
                </select>
              </div>
            </div>

            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit" className="signup-btn">
              Sign Up
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default SignUp;
