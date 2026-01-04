import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import { Linkedin, Github, Mail } from 'lucide-react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Resume from './components/Resume';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <CodingProfiles />
      <Contact />

      <footer className="py-12 bg-black border-t border-white/5 text-center">
        <div className="flex justify-center gap-6 mb-6">
          <a
            href="https://www.linkedin.com/in/kale-rakesh-68431b355/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors flex flex-col items-center gap-1 group"
          >
            <Linkedin size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">LinkedIn</span>
          </a>
          <a
            href="https://github.com/rakesh4030"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors flex flex-col items-center gap-1 group"
          >
            <Github size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">GitHub</span>
          </a>
          <a
            href="mailto:kalerakesh804@gmail.com"
            className="text-white/60 hover:text-white transition-colors flex flex-col items-center gap-1 group"
          >
            <Mail size={24} className="group-hover:scale-110 transition-transform" />
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Email</span>
          </a>
        </div>
        <p className="text-white/40 text-xs tracking-widest uppercase">
          By Rakesh
        </p>
      </footer>
    </>
  );
};

function App() {
  return (
    <Router>
      <div className="bg-primary min-h-screen text-gray-800 font-sans selection:bg-accent selection:text-white transition-colors duration-500">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
