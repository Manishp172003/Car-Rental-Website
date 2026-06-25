import { useState } from "react";
import { Link } from "react-router-dom";
import './ForgotPassword.css'
const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter email");
      return;
    }

    alert("Password reset link sent successfully");
  };

  return (
  <div className="forgot-container">
    <div className="forgot-card">
      <h1>Forgot Password</h1>

      <p>Enter your email to receive a password reset link</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit" className="reset-btn">
          Send Reset Link
        </button>
      </form>

      <Link to="/login" className="back-login">
        Back to Login
      </Link>
    </div>
  </div>
);}

export default ForgotPassword;