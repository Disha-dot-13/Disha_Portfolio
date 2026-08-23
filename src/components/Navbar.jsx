import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        DS
      </div>

      <div className="nav-links">

        <Link to="/">HOME</Link>

        <Link to="/about">ABOUT</Link>

        <Link to="/skills">SKILLS</Link>

        <Link to="/projects">PROJECTS</Link>

        <Link to="/contact">CONTACT</Link>

      </div>

      <a
        href="/resume.pdf"
        download
        className="resume-btn"
      >
        RESUME ↓
      </a>

    </nav>
  );
};

export default Navbar;