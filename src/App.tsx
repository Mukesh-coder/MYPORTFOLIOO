/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Import Custom Modular Sub-components
import AmbientBackground from './components/AmbientBackground';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      {/* Precision Custom Mouse Pointer and Rings (hidden on touch screens) */}
      <CustomCursor />

      {/* Cybernetic Grid & Ambient Aurora Lighting Background */}
      <AmbientBackground />

      <AnimatePresence mode="wait">
        {!loaded ? (
          /* Developer Compiler Loading Terminal Screen */
          <Loader key="loader-view" onComplete={() => setLoaded(true)} />
        ) : (
          /* Main Portfolio Viewport Layout Structure */
          <motion.div
            key="portfolio-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative flex flex-col min-h-screen text-white select-none overflow-hidden"
          >
            {/* Sticky/Blur Glass Navigation Rail Menu & Scroll Progress */}
            <Navbar />

            {/* Individual Structural Sections */}
            <main className="flex-grow">
              
              {/* hero section viewport (100vh) */}
              <Hero onOpenResume={() => setIsResumeOpen(true)} />

              {/* biography segment split */}
              <About onOpenResume={() => setIsResumeOpen(true)} />

              {/* tech categories checklist */}
              <Skills />

              {/* chronological timeline trackers */}
              <Experience />

              {/* 3D tilt custom cards collection */}
              <Projects />

              {/* shiny credential badges */}
              <Certifications />

              {/* statistics telemetry optimized metrics */}
              <Achievements />

              {/* validated locator communication form */}
              <Contact />

            </main>

            {/* Copyright & scroll-up anchors */}
            <Footer />

            <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
