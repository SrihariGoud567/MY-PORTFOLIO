import "./Footer.css";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <span className="footer-tag">Get In Touch</span>

        <h2 className="footer-title">
          Let’s build a successful <br /> website together
        </h2>

        <a href="mailto:mandasriharigoud@gmail.com" className="footer-btn">
          Let’s Talk
        </a>

        <div className="footer-socials">
          <a
            href="mailto:mandasriharigoud@gmail.com"
            aria-label="Gmail"
          >
            <MdEmail />
          </a>

          <a
            href="https://www.linkedin.com/in/srihari-manda"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com/SrihariGoud567" 
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Srihari Goud. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
