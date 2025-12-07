import { Navbar } from "./components/Navbar";
import HeroScene from "./components/HeroScene";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Spotlight from "./components/Spotlight";

function App() {
  return (
    <>
      <Spotlight />
      <Navbar />
      <HeroScene />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Contact />
        
        <footer className="py-8 text-center text-gray-600 text-sm">
            <p>© {new Date().getFullYear()} Shri. All rights reserved.</p>
        </footer>
      </main>
    </>
  );
}

export default App;
