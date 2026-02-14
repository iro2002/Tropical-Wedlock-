import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  // 1. Text Outline Animation
  // This makes the text draw itself like a neon light
  const textDraw = {
    hidden: { strokeDasharray: 1000, strokeDashoffset: 1000, fill: "rgba(255, 255, 255, 0)" },
    visible: {
      strokeDashoffset: 0,
      fill: "rgba(255, 255, 255, 0)", // Keep it transparent (hollow) initially
      transition: {
        strokeDashoffset: { duration: 2.5, ease: "easeInOut" },
      },
    },
    filled: {
      fill: "rgba(255, 255, 255, 1)", // Fade in solid white fill at the end
      transition: { duration: 1, ease: "easeOut", delay: 0.5 } // Happens after drawing
    }
  };

  // 2. The Abstract Ribbon Line Animation
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 3, ease: "easeInOut", delay: 0.5 },
        opacity: { duration: 0.5 }
      }
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-neutral-900 flex items-center justify-center">
      
      {/* --- BACKGROUND IMAGE --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Dimmer overlay */}
        <motion.img 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2 }}
          // Use a landscape or fashion shot here. 
          src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D" 
          alt="Artistic Portrait"
          className="w-full h-full object-cover"
        />
      </div>

      {/* --- SVG LAYER (Z-Index 20) --- */}
      {/* We combine the text AND the ribbon line into one SVG for perfect coordination */}
      <div className="absolute inset-0 z-20 w-full h-full flex items-center justify-center pointer-events-none">
        <svg 
          viewBox="0 0 1366 768" 
          className="w-full h-full md:w-[90%] md:h-[90%]"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* A. The "Light Ribbon" - An abstract organic curve */}
          {/* This represents light trails in long exposure photography */}
          <motion.path
            d="M -100,600 C 200,600 300,200 683,200 C 1066,200 1100,600 1500,400"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            initial="hidden"
            animate="visible"
            variants={pathVariants}
            className="opacity-80 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          />
          
          {/* B. A secondary thinner line for balance (Subtle detail) */}
          <motion.path
            d="M -50,550 C 250,550 400,250 683,250 C 966,250 1100,500 1450,450"
            fill="none"
            stroke="white"
            strokeWidth="0.5"
            strokeLinecap="round"
            initial="hidden"
            animate="visible"
            variants={pathVariants}
            style={{ opacity: 0.4 }}
          />

          {/* C. The Main Title (HOLLOW TEXT EFFECT) */}
          {/* SVG Text allows us to animate the STROKE of the letters */}
          <motion.text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="140"
            fontFamily="'Playfair Display', serif" // Ensure you import a nice serif font
            fontWeight="bold"
            stroke="white"
            strokeWidth="2"
            letterSpacing="10"
            variants={textDraw}
            initial="hidden"
            animate={["visible", "filled"]}
            className="drop-shadow-2xl"
          >
            CAPTURED
          </motion.text>
          
          {/* Subtitle */}
          <motion.text
            x="50%"
            y="62%"
            textAnchor="middle"
            fontSize="24"
            fill="white"
            fontFamily="sans-serif"
            letterSpacing="8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1 }}
          >
            FINE ART PHOTOGRAPHY
          </motion.text>
        </svg>
      </div>

      {/* --- DECORATIVE GLOW --- */}
      {/* A soft glowing orb following the curve conceptually */}
      <motion.div 
        className="absolute w-[300px] h-[300px] bg-amber-500/20 rounded-full blur-[100px] z-10"
        animate={{ 
          x: [-100, 100, -100], 
          y: [-50, 50, -50], 
          opacity: [0.3, 0.6, 0.3] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      
    </div>
  );
};

export default Hero;