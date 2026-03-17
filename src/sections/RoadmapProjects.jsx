import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useRef, useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Bankly V2",
    desc: "Fintech Architecture",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=1000&auto=format&fit=crop",
    year: "2025",
    rotate: "rotate-2",
    note: "Security First!",
    tech: ["PHP", "MySQL", "Tailwind"]
  },
  {
    title: "Minerva Platform",
    desc: "AI E-Learning",
    img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=1000&auto=format&fit=crop",
    year: "2025",
    rotate: "-rotate-3",
    note: "Vue.js Magic",
    tech: ["Laravel", "Vue.js", "Docker"]
  },
  {
    title: "Athena Dashboard",
    desc: "Data Visualization",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    year: "2026",
    rotate: "rotate-1",
    note: "Big Data",
    tech: ["React", "D3.js", "Firebase"]
  },
  {
    title: "Portfolio V1",
    desc: "Creative Dev",
    img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    year: "2026",
    rotate: "-rotate-2",
    note: "It begins...",
    tech: ["Framer", "Three.js", "Vite"]
  }
];

const RoadmapProjects = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} id="work" className="relative h-[400vh] bg-transparent">
      
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        
        {/* Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="font-display font-black text-[20vw] leading-[0.8] text-white/5 text-center select-none">
            WORK
            <br/>
            FLOW
          </div>
        </div>

        {/* Title */}
        <div className="absolute top-16 md:top-24 left-0 w-full text-center z-20 pointer-events-none">
          <h2 className="text-5xl md:text-8xl font-display font-black text-white uppercase tracking-tight">
            Project <span className="text-transparent text-outline-white">Timeline</span>
          </h2>
          <p className="font-hand text-2xl text-race-red -rotate-2 mt-2 inline-block">
            ( my journey so far... )
          </p>
        </div>

        {/* Cards Container */}
        <div className="relative w-full max-w-4xl h-full flex items-center justify-center z-30 pointer-events-none">
          {projects.map((project, i) => {
            const start = i * 0.25;
            const end = start + 0.35;
            return (
              <ZCard 
                key={i} 
                project={project} 
                progress={scrollYProgress} 
                range={[start, end]} 
                index={i}
              />
            );
          })}
        </div>

      </div>

    </section>
  );
};

const ZCard = ({ project, progress, range, index }) => {
  const [isInteractive, setIsInteractive] = useState(false);
  const isEven = index % 2 === 0;
  
  useMotionValueEvent(progress, "change", (latest) => {
    const activeStart = range[0] + 0.05; 
    const activeEnd = range[1] - 0.05;   
    if (latest >= activeStart && latest <= activeEnd) {
      setIsInteractive(true);
    } else {
      setIsInteractive(false);
    }
  });

  // Animation Transforms
  const scale = useTransform(progress, range, [0.5, 1]);
  const opacity = useTransform(progress, [range[0], range[0] + 0.1, range[1] - 0.1, range[1]], [0, 1, 1, 0]);
  const xOutput = isEven ? ["-100%", "-50%"] : ["0%", "-50%"]; 
  const x = useTransform(progress, range, xOutput);
  const rotate = useTransform(progress, range, isEven ? [-10, 2] : [10, -3]);
  const zIndex = useTransform(progress, range, [10, 50]);

  return (
    <motion.div
      style={{ scale, opacity, x, rotate, zIndex, y: "-50%" }}
      className={`absolute top-[60%] left-1/2 w-[300px] md:w-[450px] origin-center group transition-none ${isInteractive ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* SIDE INFO POP-OUT */}
      <div className={`absolute top-10 ${isEven ? '-left-40' : '-right-40'} w-auto min-w-[140px] hidden md:block opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 ${isEven ? 'translate-x-4' : '-translate-x-4'}`}>
         <div className="bg-race-red text-white p-4 rotate-3 shadow-[4px_4px_0px_rgba(0,0,0,1)] border-2 border-white relative z-50">
           {/* Speech Bubble Triangle */}
           <div className={`absolute top-4 ${isEven ? '-right-2' : '-left-2'} w-4 h-4 bg-race-red rotate-45 border-r-2 border-t-2 border-white ${isEven ? '' : 'border-r-0 border-t-0 border-l-2 border-b-2'}`} />
           
           <p className="font-display text-sm mb-2 underline decoration-black underline-offset-2">TECH STACK:</p>
           <ul className="text-sm font-mono space-y-1">
             {project.tech.map(t => (
               <li key={t} className="whitespace-nowrap flex items-center gap-2">
                 <span className="w-1.5 h-1.5 bg-black rounded-full" /> {t}
               </li>
             ))}
           </ul>
         </div>
      </div>


      {/* The Polaroid Card */}
      <div className="bg-white p-4 pb-12 shadow-2xl transform transition-transform duration-300 group-hover:scale-105 border border-gray-300 relative">
        
        {/* Tape Effect */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-yellow-200/40 backdrop-blur-sm -rotate-1 shadow-sm z-20 pointer-events-none" />

        {/* Image Area with Overlay */}
        <div className="aspect-video bg-gray-800 overflow-hidden relative border-2 border-black group/image">
          <img 
            src={project.img} 
            alt={project.title} 
            loading="lazy"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          
          {/* HOVER OVERLAY: BUTTONS */}
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm z-10">
             <button className="bg-white text-black font-display text-lg px-6 py-2 hover:bg-race-red hover:text-white transition-colors flex items-center gap-2 transform hover:-rotate-2 cursor-pointer shadow-lg border-2 border-transparent">
               <ExternalLink size={16} /> DEMO
             </button>
             <button className="border-2 border-white text-white font-mono text-sm px-6 py-2 hover:bg-white hover:text-black transition-colors flex items-center gap-2 transform hover:rotate-2 cursor-pointer shadow-lg">
               <Github size={16} /> REPO
             </button>
          </div>
        </div>

        {/* Content */}
        <div className="mt-4 relative px-2">
          <div className="flex justify-between items-center border-b-2 border-black pb-2 mb-2">
             <h3 className="font-display font-bold text-3xl text-black uppercase tracking-tighter">
              {project.title}
            </h3>
            <span className="font-mono font-bold text-xs bg-black text-white px-2 py-1">
              {project.year}
            </span>
          </div>
          
          <p className="font-hand text-gray-600 text-lg leading-tight">
            {project.desc}
          </p>

          {/* Note Sticker */}
          <div className="absolute -bottom-8 -right-2 rotate-[-10deg]">
             <span className="font-hand text-race-red text-xl font-bold bg-white px-2 border border-race-red shadow-[2px_2px_0px_#ff0000]">
               {project.note}
             </span>
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default RoadmapProjects;
