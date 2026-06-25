import { useState } from "react";
import { Link } from "react-router-dom";
import "./Signup.css";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import logo from "../../assets/LOGO.jpg";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) {
      alert("Please enter your name");
      return;
    }

    if (!email) {
      alert("Please enter email");
      return;
    }

    if (!mobile) {
      alert("Please enter mobile number");
      return;
    }

    if (!password) {
      alert("Please enter password");
      return;
    }

    if (!confirmPassword) {
      alert("Please confirm password");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Registration Successful");
  };

  return (
    <div className="signup-container">
      <div className="signup-left"></div>

      <div className="signup-right">
        <div className="signup-card">
       {/* <div className="logo-container">
  <img src={logo} alt="DriveIndia Logo" className="logo-img" />
</div> */}

        <h1>Create account</h1>
        <p>Start your journey with DriveIndia today</p>

        <div className="social-buttons">
          <button type="button">
            <FcGoogle size={20} />
            Google
          </button>

          <button type="button">
            <FaFacebookF color="#1877F2" />
            Facebook
          </button>
        </div>

        <div className="divider">
          <span>or sign up with email</span>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>{" "}
          <input
            type="text"
            placeholder="Arjun Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />{" "}
          <label>Email Address</label>{" "}
          <input
            type="email"
            placeholder="arjun@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />{" "}
          <label>Phone Number</label>{" "}
          <input
            type="tel"
            placeholder="+91 98765 43210"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />{" "}
          <label>Password</label>{" "}
          <div className="password-field">
            {" "}
            <input
              type="password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />{" "}
            <FaEye className="eye-icon" />{" "}
          </div>{" "}
          <p className="terms">
            {" "}
            By signing up, you agree to our <span>
              {" "}
              Terms of Service{" "}
            </span> and <span> Privacy Policy</span>{" "}
          </p>{" "}
          <button type="submit" className="signup-btn">
            {" "}
            Create Account{" "}
          </button>{" "}
        </form>

        <p className="login-link">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
    </div>
  );
};

export default Signup;
