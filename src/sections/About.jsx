import { motion } from 'framer-motion';

import hatimImage2 from '../assets/hatim_again.webp'; 
const About = () => {
  return (
    <section id="about" className="h-screen w-full relative flex items-center justify-center overflow-hidden snap-center bg-transparent">
      
      {/* Container: Vertically Centered & Constrained */}
      <div className="max-w-6xl w-full mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center justify-center">
        
        {/* Left: Photo - Sized nicely */}
        <motion.div 
          initial={{ opacity: 0, x: -50, rotate: -5 }}
          whileInView={{ opacity: 1, x: 0, rotate: -2 }}
          viewport={{ once: true }}
          className="relative max-w-[380px] w-full mx-auto"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-yellow-100/20 rotate-3 backdrop-blur-sm shadow-sm z-20" />
          
          <div className="bg-white p-4 pb-16 transform rotate-[-2deg] shadow-2xl border border-gray-400">
            <div className="aspect-[4/5] bg-gray-200 grayscale contrast-125 flex items-center justify-center overflow-hidden relative group">
               <img src={hatimImage2} alt="Hatim" className="object-cover w-full h-full mix-blend-multiply opacity-80" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            
            <div className="mt-4 font-hand text-2xl text-black text-center -rotate-1">
              " The Architect "
            </div>
          </div>
        </motion.div>

        {/* Right: Bio - Standard Sizes, just good spacing */}
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="flex flex-col justify-center"
        >
          <div className="inline-block bg-race-red text-white px-3 py-1 font-mono text-xs w-fit mb-4">
            CONFIDENTIAL // READ ONLY
          </div>

          <h2 className="text-5xl md:text-7xl font-display font-black text-white mb-8 leading-tight">
            WHO IS <br/> <span className="text-transparent text-outline-white">HATIM?</span>
          </h2>

          <div className="space-y-6 font-mono text-gray-400 leading-relaxed text-base md:text-lg">
            <p>
              <span className="text-race-red font-bold">>> ORIGIN:</span> Tangier, Morocco.
            </p>
            <p>
              <span className="text-race-red font-bold">>> MISSION:</span> Obsessed with breaking the web and rebuilding it better. Currently training at <span className="text-white border-b border-white/20">YouCode</span>.
            </p>
            <p>
              <span className="text-race-red font-bold">>> ATTRIBUTES:</span> 
              <br/>
              - Sleeps less than an API request.
              <br/>
              - Turns coffee into clean architecture.
            </p>
          </div>

          <div className="mt-10 opacity-70">
            <span className="font-hand text-4xl text-white -rotate-6 inline-block">
              Hatim Ibourki .
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
