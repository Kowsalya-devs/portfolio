import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero";
 import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
 import Contact from "./components/Contact.jsx";
 //import "./Navbar.css";
 //import "./Hero.css";
function App() {
  return (
    <div> 
      <Navbar />
      <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Navbar />
        <Hero />
       </div>
  );
}
export default App;