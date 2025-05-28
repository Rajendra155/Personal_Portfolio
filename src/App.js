import Navbar from "./components/navbar/navbar"
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from "./components/Experience/Experience"
import Contact from "./components/Contact/Contact"
import './App.css';

function App() {
  return (
    <div className="App">

      <div className="navigation-bar">
      <Navbar />
       </div>

     <div className="Hero-section" id="hero">
     <Hero />
     </div>

     <div className="About-section" id="about">
        <About />
     </div>

     <div className="Skillset-section" id="skills">
      <Skills />
     </div>

     <div className="Projects-section" id="project">
      <Projects />
     </div>

     <div className="Experience-section" id="experience">
          <Experience />
     </div>

    <div className="contact-section" id="contact">
          <Contact />
    </div>

     <div className="footer">
      <p>Copyright © 2023 Rajendra. All Rights Reserved.</p>
    </div>

   
        
    </div>
  );
}

export default App;
