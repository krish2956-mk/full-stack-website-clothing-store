"use client";

import { useState } from "react";
import Navbar from './components/Navbar';
import Hero from "./components/Hero";
import Photos from "./components/photos";
import Categories from "./components/Categories";
import Newsletter from "./components/Newsletter";
import Men from "./components/men";
import { motion, AnimatePresence } from "framer-motion";
import "./globals.css";

export default function Home() {
  const [showMenSection, setShowMenSection] = useState(false);
  const [direction, setDirection] = useState(0);

  const handleMenClick = () => {
    setDirection(1);
    setShowMenSection(true);
  };

  const handleBackClick = () => {
    setDirection(-1);
    setShowMenSection(false);
  };

  const pageVariants = {
    enter: (direction) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }
    })
  };

  const pageTransition = {
    type: "spring",
    stiffness: 50,
    damping: 25,
    mass: 1.2,
    duration: 0.8
  };

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Navbar 
        showMenSection={showMenSection} 
        setShowMenSection={handleMenClick}
        onBack={handleBackClick}
      />
      <main className="flex-grow pt-16 relative">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          {!showMenSection ? (
            <motion.div
              key="home"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={pageTransition}
              className="absolute inset-0"
            >
              <Hero />
              <Photos />
              <Categories />
              <Newsletter />
            </motion.div>
          ) : (
            <motion.div
              key="men"
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={pageTransition}
              className="absolute inset-0"
            >
              <Men onBack={handleBackClick} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
    </div>
  );
}
