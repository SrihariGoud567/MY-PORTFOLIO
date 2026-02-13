import "./About.css";
import aboutImg from "../../assets/about.jpeg";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Image */}
        <div className="about-image">
          <img src={aboutImg} alt="About Me" />
        </div>

        {/* Content */}
        <div className="about-content">
          <span className="about-tag">About Me</span>

          <h2>
            Creative Python Full Stack <br />
            Developer
          </h2>

          <p>
            Hi, I’m Srihari Goud, a Python Full Stack Developer with a strong interest in
            backend development and building reliable web applications using Python and
            Django.
          </p>

          <p>
            I have hands-on experience in developing backend logic, creating RESTful APIs,
            handling databases with MySQL, and implementing authentication and data
            validation. I focus on writing clean, structured code and understanding how
            real-world web applications work behind the scenes.
          </p>

          <p>
            Along with backend development, I have working knowledge of frontend
            technologies like HTML, CSS, JavaScript, and React, which helps me collaborate
            better and build complete, end-to-end applications. I am eager to learn,
            improve, and contribute to real projects as a growing developer.
          </p>

        </div>
      </div>
    </section>
  );
};

export default About;
