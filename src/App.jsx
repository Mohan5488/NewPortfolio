import React from 'react';
import Home from './pages/Home';
import './index.css'
import Skills from './components/skills/Skills';
import Education from './components/Education/Education';
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects';
import ContactForm from './pages/ContactForm';
import Footer from './components/Footer/Footer';
function App() {
  return (
    <>
        <Home/>
        <Experience />
        <Skills/>
        <Education/>
        <Projects/>
        <ContactForm/>
        <Footer/>
    </>
  );
}

export default App;