import "./Login.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter email");
      return;
    }

    if (!password) {
      alert("Please enter password");
      return;
    }

    alert("Login Successful");
  };
  return (
    <div className="login-container">
      <div className="login-left"></div>

      <div className="login-right">
        <h1>Welcome back</h1>
<p>Sign in to your DriveIndia account</p>
       <div className="social-buttons">
  <button>
    <FcGoogle size={24} />
    Google
  </button>

  <button>
    <FaFacebook size={24} color="#1877F2" />
    Facebook
  </button>
</div>

        <div className="divider">
          <span>--------------- or sign in with email ---------------</span>
        </div>

     <form onSubmit={handleSubmit}>
  <label>Email Address</label>
  <input
    type="email"
    placeholder="arjun@example.com"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <label>Password</label>
  <input
    type="password"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <button type="submit" className="signin-btn">
    Sign In
  </button>
</form>

<p className="signup-text">
  Don't have an account?
  <Link to="/signup"> Sign Up</Link>
</p>

<p className="forgot-text">
  <Link to="/forgot-password">Forgot Password?</Link>
</p>
      </div>
    </div>
  );
};

export default Login;