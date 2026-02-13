import "./Resume.css";
import {
  FaPython,
  FaServer,
  FaDatabase,
  FaCode,
  FaCheckCircle,
  FaDownload,
} from "react-icons/fa";

const Resume = () => {
  return (
    <section className="resume" id="resume">
      {/* ===== TOP: PLATFORM / TOOLS ===== */}
      <div className="resume-header">
        <span className="resume-tag">My Resume</span>
        <h2>What technologies do I use?</h2>
        <p>
          I use modern and reliable technologies to build secure, scalable,
          and high-performance backend and full stack web applications.
        </p>
      </div>

      <div className="resume-cards">
        <div className="resume-card">
          <div className="resume-icon">
            <FaPython />
          </div>
          <h3>Python & Django</h3>
        </div>

        <div className="resume-card">
          <div className="resume-icon">
            <FaServer />
          </div>
          <h3>REST API Development</h3>
        </div>

        <div className="resume-card">
          <div className="resume-icon">
            <FaDatabase />
          </div>
          <h3>Database Management</h3>
        </div>

        <div className="resume-card">
          <div className="resume-icon">
            <FaCode />
          </div>
          <h3>Frontend Integration</h3>
        </div>
      </div>

      {/* ===== MIDDLE: SKILLS LIST ===== */}
      <div className="skills-section">
        <span className="resume-tag">Skills</span>
        <h2>I build scalable backend solutions</h2>

        <div className="skills-list">
          <div className="skill-item">
            <FaCheckCircle />
            <p>Strong knowledge of Python, Django & Django REST Framework</p>
          </div>

          <div className="skill-item">
            <FaCheckCircle />
            <p>Building secure RESTful APIs with authentication & validation</p>
          </div>

          <div className="skill-item">
            <FaCheckCircle />
            <p>Database design and optimization using MySQL</p>
          </div>

          <div className="skill-item">
            <FaCheckCircle />
            <p>Frontend integration with React, HTML, CSS & JavaScript</p>
          </div>

          <div className="skill-item">
            <FaCheckCircle />
            <p>Version control using Git & GitHub</p>
          </div>

          <div className="skill-item">
            <FaCheckCircle />
            <p>Basic deployment knowledge and API testing</p>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM: DOWNLOAD RESUME ===== */}
      <div className="resume-download">
        <span className="resume-tag">Resume</span>
        <h3>Feel free to download my resume</h3>

        <a href="\Srihari Goud Resume.pdf" download className="resume-btn">
          <FaDownload />
          Download My Resume
        </a>
      </div>
    </section>
  );
};

export default Resume;
