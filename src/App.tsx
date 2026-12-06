import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import { useReveal } from './hooks/useReveal';

export default function App() {
  useReveal();
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);

  return (
    <div className="min-h-screen bg-background text-on-background selection:bg-secondary/20">
      <Header onOpenContact={openContact} />
      <main className="pt-20">
        <Hero onOpenContact={openContact} />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Education />
      </main>
      <Footer onOpenContact={openContact} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
