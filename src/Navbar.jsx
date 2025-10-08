import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { userinfo } from "./context/Cont_u";
import "./Navbar.css";

function Navbar() {
  const { currentuser, setcurrentuser } = useContext(userinfo);

  const handleLogout = () => setcurrentuser(null);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">Dev@Deakin</span>
      </div>

      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="nav-right">
        {currentuser ? (
          <>
            <span className="user-email">{currentuser.email || currentuser}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link className="login-btn" to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
