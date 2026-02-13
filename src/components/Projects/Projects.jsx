import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      {/* Section Header */}
      <div className="projects-header">
        <span className="projects-tag">Projects</span>
        <h2>Some Things I’ve Built</h2>
        <p>
          A mix of real client work and personal projects focused on backend and
          full stack development.
        </p>
      </div>

      {/* ================= CLIENT WORK ================= */}
      <div className="projects-group">
        <h3 className="projects-group-title">Client Work</h3>

        <div className="projects-cards">
          <div className="project-card active">
            <h4>BagharaKhana</h4>
            <p>
              A fully responsive restaurant website built with modern UI,
              optimized performance, and mobile-first design.
            </p>
            <div className="project-links">
              <a href="#" aria-label="Live Demo">
                <FaExternalLinkAlt />
              </a>
            </div>
          </div>

          <div className="project-card">
            <h4>Hospital Management Application</h4>
            <p>
              A full stack hospital management system with patient records,
              appointments, and admin control features.
            </p>
            <div className="project-links">
              <a href="#" aria-label="GitHub">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= PERSONAL PROJECTS ================= */}
      <div className="projects-group">
        <h3 className="projects-group-title">Personal Projects</h3>

        <div className="projects-cards">
          <div className="project-card">
            <h4>Movie Ticketing Portal</h4>
            <p>
              A BookMyShow-like application built using Django, REST APIs, React,
              and MySQL.
            </p>
            <div className="project-links">
              <a href="#"><FaGithub /></a>
            </div>
          </div>

          <div className="project-card">
            <h4>Personal Portfolio Website</h4>
            <p>
              A modern, responsive portfolio built using React and Vite with a
              backend-focused developer approach.
            </p>
            <div className="project-links">
              <a href="#"><FaGithub /></a>
              <a href="#"><FaExternalLinkAlt /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
