import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';

// You must IMPORT the image if it's in the src folder
import hatimImage from '../assets/hatim.webp'; 

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={containerRef} id="home" className="h-screen w-full relative flex items-center justify-center overflow-hidden snap-center bg-transparent text-white selection:bg-race-red selection:text-white">
      
      {/* --- NOISE TEXTURE REMOVED --- */}

      {/* 2. SIGNATURE */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-12 left-6 md:left-16 z-20 pointer-events-none rotate-[-8deg] opacity-90"
      >
        <svg width="250" height="120" viewBox="0 0 300 150" className="fill-none stroke-white stroke-[3px]">
           <path d="M40,100 C60,60 100,140 140,40 C160,20 180,100 220,80" strokeLinecap="round" />
           <text x="50" y="130" fontFamily="cursive" fontSize="50" fill="white" stroke="none" className="font-hand">Hatim .</text>
        </svg>
      </motion.div>

      {/* 3. FLOATING LABELS */}
      <div className="absolute top-[25%] left-[65%] md:left-[55%] z-30 hidden md:block">
        <span className="font-hand text-xl text-race-red font-bold">The Architect</span>
        <svg className="absolute top-8 -left-6 w-10 h-16 stroke-white fill-none stroke-[2px]" viewBox="0 0 50 100">
           <path d="M40,0 Q10,50 30,90" />
           <path d="M25,80 L30,90 L35,80" />
        </svg>
      </div>

      <div className="absolute bottom-[20%] left-[5%] md:left-[15%] z-30 hidden sm:block">
        <span className="font-hand text-xl text-race-red font-bold">Pixel Perfect</span>
        <svg className="absolute -top-8 left-full w-20 h-10 stroke-white fill-none stroke-[2px]" viewBox="0 0 100 50">
           <path d="M0,40 Q50,50 90,10" />
        </svg>
      </div>

      <div className="absolute bottom-[25%] right-[5%] md:right-[15%] z-30 text-right hidden sm:block">
        <span className="font-hand text-xl text-race-red font-bold">Full Stack</span>
        <svg className="absolute top-4 -left-16 w-16 h-8 stroke-white fill-none stroke-[2px] rotate-180" viewBox="0 0 100 50">
           <path d="M0,40 Q50,50 90,10" />
        </svg>
      </div>

      {/* 4. "PORTFOLIO" TEXT */}
      <motion.div 
        style={{ y: yText }}
        className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
      >
        <h1 className="font-display font-black text-[22vw] leading-none text-race-red tracking-tighter mix-blend-difference opacity-100 scale-y-110">
      PORFOLIO
      </h1>
      </motion.div>

      {/* 5. YOUR PHOTO */}
      <motion.div 
        style={{ y: yImage }}
        className="relative z-20 h-[65vh] md:h-[85vh] aspect-[3/4] flex items-end justify-center mt-16 md:mt-24"
      >
        <div className="relative w-full h-full overflow-hidden">
             <img 
               src={hatimImage} 
               alt="Hatim" 
               fetchPriority="high"
               className="w-full h-full object-cover object-top grayscale contrast-125 brightness-90"
               style={{ 
                 maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                 WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' 
               }}
             />
        </div>
      </motion.div>

      {/* 6. YEAR */}
      <div className="absolute top-[32%] right-[5%] md:right-[15%] z-20 font-display font-bold text-white text-5xl md:text-8xl rotate-[-5deg] mix-blend-exclusion opacity-80">
        2026
      </div>

      {/* 7. SCROLL DOWN */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-white/50">
        <span className="font-hand text-xs">scroll down</span>
        <ArrowDown size={20} className="animate-bounce" />
      </div>

    </section>
  );
};

export default Hero;
