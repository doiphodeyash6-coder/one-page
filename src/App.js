import './App.css';
import { useEffect } from 'react';
import AOS from 'aos';

import Header from './components/Header';
import Hero from './components/Hero';
import Content from './components/Content';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <Content />
      <Contact />
      <Footer />
    </>
  );
}

export default App;