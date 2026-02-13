import "./Hero.css";
import Navbar from "../Navbar/Navbar";
import heroBg from "../../assets/Hero.jpg";

const Hero = () => {
    return (
        <section
            className="hero"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            {/* Navbar */}
            <Navbar />

            {/* Dark overlay */}
            <div className="hero-overlay"></div>

            {/* Hero content */}
            <div className="hero-content">
                <p className="hero-intro">Hi, I’m Manda Srihari Goud</p>

                <h1 className="hero-title">
                    Python Full Stack Developer (Django & REST APIs)
                </h1>

                <p className="hero-subtitle">
                    I am a Python Full Stack Developer who builds scalable, secure, and user-friendly web applications from front end to back end.
                    I specialize in Django, REST APIs, and modern JavaScript frameworks to deliver high-performance solutions.
                    I focus on clean code, responsive design, and seamless user experience across all devices.
                    If you want a reliable developer who turns ideas into production-ready applications, I’m the right choice.
                </p>
            </div>
        </section>
    );
};

export default Hero;
