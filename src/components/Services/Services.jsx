import "./Services.css";
import { FaCode, FaSyncAlt, FaChartLine } from "react-icons/fa";

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services-header">
        <span className="services-tag">Services</span>
        <h2>I’m Specialized In</h2>
        <p>
          Consultation and discovery meetings are required to determine
          project scope and final requirements.
        </p>
      </div>

      <div className="services-grid">
        {/* Card 1 */}
        <div className="service-card">
          <div className="icon">
            <FaCode />
          </div>
          <h3>Backend Development</h3>
          <p>
            I build secure, scalable backend systems using Python and Django
            tailored to real-world business needs.
          </p>
          <ul>
            <li>REST API Development</li>
            <li>Django & DRF</li>
            <li>Authentication & Authorization</li>
            <li>Database Design (MySQL)</li>
            <li>Performance Optimization</li>
          </ul>
        </div>

        {/* Card 2 */}
        <div className="service-card">
          <div className="icon">
            <FaSyncAlt />
          </div>
          <h3>Full Stack Development</h3>
          <p>
            End-to-end web application development with seamless frontend and
            backend integration.
          </p>
          <ul>
            <li>React Frontend Integration</li>
            <li>API Integration</li>
            <li>Responsive UI</li>
            <li>Code Refactoring</li>
            <li>Deployment Ready Apps</li>
          </ul>
        </div>

        {/* Card 3 */}
        <div className="service-card">
          <div className="icon">
            <FaChartLine />
          </div>
          <h3>Application Maintenance</h3>
          <p>
            Ongoing support and improvements to keep applications stable,
            secure, and up to date.
          </p>
          <ul>
            <li>Bug Fixing</li>
            <li>Performance Monitoring</li>
            <li>Feature Enhancements</li>
            <li>Security Updates</li>
            <li>Technical Support</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Services;
