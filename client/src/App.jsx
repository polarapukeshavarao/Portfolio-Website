import { useEffect, useState } from 'react';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';

function App() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [about, setAbout] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/projects')
      .then((res) => res.json())
      .then(setProjects)
      .catch(console.error);

    fetch('http://localhost:5000/api/skills')
      .then((res) => res.json())
      .then(setSkills)
      .catch(console.error);

    fetch('http://localhost:5000/api/about')
      .then((res) => res.json())
      .then(setAbout)
      .catch(console.error);
  }, []);

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="logo">Portfolio</div>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <Hero about={about} />
        <Projects projects={projects} />
        <Skills skills={skills} />
        <Contact about={about} />
      </main>

      <footer className="site-footer">Built with React, Express, and MongoDB</footer>
    </div>
  );
}

export default App;
