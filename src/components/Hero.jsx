import resume from "../assets/resume.pdf";
import "./Hero.css";
function Hero() {
    return (
        <section className="hero">
            <h1> Kowsalya Swaminathan</h1>
            <h2> Full stack developer | Java & Backend Focused</h2>
            <p>
                Junior Full Stack Developer with strong foundations in Java, Spring Boot,
                 REST API's, and databases, focused on building clean, sclable backend - driven
                 applications.
            </p>

            <a href ={resume} download>
            <button>Download Resume</button>
            </a>
        </section>
    );
}
export default Hero;