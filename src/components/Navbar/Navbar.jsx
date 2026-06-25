import { Link } from "react-router-dom";
import logo from "../../assets/LOGO.jpg";
import { FaRegBell } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

     <div className="navbar-logo">
  <div className="logo-circle">
    A
  </div>

  <h2>
    Drive<span>India</span>
  </h2>
</div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/cars">Find Cars</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className="navbar-right">
        <FaRegBell className="bell-icon" />

        <Link to="/login" className="login-btn">
          Log in
        </Link>

        <Link to="/signup" className="signup-btn">
          Sign up
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;