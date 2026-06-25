import "./Footer.css";
import logo from "../../assets/LOGO.jpg";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaGlobe,
  FaClock,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-col">
          {/* <div className="footer-logo">
            <img src={logo} alt="DriveIndia" />
          </div> */}

          <p>
            India's most trusted car rental platform.
            Drive your way across 100+ cities with
            zero hassle.
          </p>

          <div className="social-icons">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Find Cars</li>
            <li>Dashboard</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Car Categories</h3>
          <ul>
            <li>Hatchback</li>
            <li>Sedan</li>
            <li>SUV</li>
            <li>Luxury</li>
            <li>Electric</li>
            <li>MPV</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Get in Touch</h3>

          <p><FaPhoneAlt /> +91 1800-123-4567</p>
          <p><MdEmail /> support@driveindia.in</p>
          <p><FaGlobe /> www.driveindia.in</p>
          <p><FaClock /> 24/7 Support Available</p>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2026 DriveIndia. All rights reserved.</p>

        <div className="footer-policy">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Cookie Policy</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;