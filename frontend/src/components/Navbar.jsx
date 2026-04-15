import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom"; 
import "../style.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const handleClick = (e) => {
      if(menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <nav className="navbar" ref={menuRef}>
      <div className="logo">TaskManager</div>

      <div className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
        <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
        <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
      </div>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>
    </nav>
  );
};

export default Navbar;