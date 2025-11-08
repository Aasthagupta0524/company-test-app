// src/App.js
import React from 'react';
import './App.css'; // Global styles

// Import your components
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Services from './Components/Services';
import Portfolio from './Components/Portfolio';
import Contact from './Components/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      
      {/* This is your single-page app.
        Each component is a "section" of the page.
      */}
      
      <Hero />
      <About />
      <Services />
      <Portfolio />
      
      {/* The Contact component you were assigned */}
      <Contact />
      
    </div>
  );
}

export default App;