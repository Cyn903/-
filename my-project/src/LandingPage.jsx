import React from "react";
import "./LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">GRADIE KU</div>
        <div className="nav-buttons-left">
          <a href="/login" className="btn login-btn">Login</a>
          <a href="/signup" className="btn signup-btn">Sign Up</a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main">
        {/* Left Section */}
        <section className="left">
          <h1 className="headline">
            <span className="bold">We</span> Make Your Study <br />
            Plan and <span className="highlight">Checking</span> <br />
            GPAs is Easy!
          </h1>

          <div className="message-box">
            <img
              src="/assets/7.jpg"
              alt="Funny icon"
              className="message-icon"
            />
            <div className="text-content">
              <p className="question">Worried about your grades aren't you?</p>
              <p className="subtitle">Why not give our website a try?</p>
            </div>
          </div>
        </section>

       
        <section className="right">
          <div className="illustration-wrapper">
            <img
              src="/assets/13.jpg"
              alt="Students working collaboratively"
              className="hero-image"
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
