import { ReactLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import CommandPalette from "./components/CommandPalette";
import ChatBot from "./components/ChatBot";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeTicker from "./components/MarqueeTicker";
import About from "./components/About";
import CoreExpertise from "./components/CoreExpertise";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // No preloader: the site renders immediately.
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2, smoothWheel: true }}>
      <MotionConfig reducedMotion="user">
      <div className="noise-overlay" />
      <ScrollProgress />
      <CustomCursor />
      <CommandPalette />
      <ChatBot />

      <div>
        <Navbar />
        <main>
          <Hero loaded />
          <MarqueeTicker />
          <About />
          <CoreExpertise />
          <TechStack />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
      </MotionConfig>
    </ReactLenis>
  );
}

export default App;
