import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Keep loading for 3 seconds to let animation finish
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-race-black"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* NOISE TEXTURE (Consistent Vibe) */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay" 
               style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} 
          />

          <div className="relative">
             {/* THE SIGNATURE SVG */}
             <svg 
                width="300" 
                height="150" 
                viewBox="0 0 300 150" 
                className="fill-none stroke-white stroke-[3px] overflow-visible"
             >
                {/* 1. The Swish/Underline Animation */}
                <motion.path 
                    d="M40,100 C60,60 100,140 140,40 C160,20 180,100 220,80" 
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ 
                        duration: 1.5, 
                        ease: "easeInOut",
                        delay: 0.2 
                    }}
                />
                
                {/* 2. The Text Animation */}
                <motion.text 
                    x="50" 
                    y="130" 
                    fontFamily="cursive" 
                    fontSize="50" 
                    fill="white" 
                    stroke="none" 
                    className="font-hand"
                    initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ 
                        duration: 1, 
                        delay: 1.2, // Starts after the line is mostly done
                        ease: "easeOut" 
                    }}
                >
                    Hatim .
                </motion.text>
             </svg>

             {/* 3. Loading Percentage / Status Text (Optional Grunge Detail) */}
             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 font-mono text-xs text-race-red tracking-[0.5em] uppercase whitespace-nowrap"
             >
                Initializing
             </motion.div>
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
