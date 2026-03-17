import { motion } from 'framer-motion';

// --- SKILL DATA ---
const mainSkills = [
  { name: "PHP", type: "sticker-red", rotate: "rotate-2" },
  { name: "Laravel", type: "sticker-white", rotate: "-rotate-3" },
  { name: "React", type: "sticker-cyan", rotate: "rotate-1" },
  { name: "MySQL", type: "tape", rotate: "-rotate-2" },
  { name: "Vue.js", type: "badge", rotate: "rotate-3" },
  { name: "Tailwind", type: "sticker-white", rotate: "-rotate-1" },
  { name: "Three.js", type: "sticker-black", rotate: "rotate-2" },
  { name: "Docker", type: "tape", rotate: "-rotate-3" },
  { name: "Git", type: "sticker-red", rotate: "rotate-1" },
  { name: "Figma", type: "badge", rotate: "-rotate-2" },
  { name: "Next.js", type: "sticker-cyan", rotate: "rotate-2" },
  { name: "Node.js", type: "sticker-white", rotate: "-rotate-1" },
];

const Skills = () => {
  return (
    // REMOVED internal BG component
    // ADDED 'bg-transparent' (or remove bg class entirely if parent handles it)
    <section id="skills" className="relative w-full py-32 overflow-hidden flex flex-col items-center justify-center min-h-screen bg-transparent">
      
      {/* 1. HUGE BACKGROUND TEXT (Absolute, Z-0) */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0">
          <span className="font-display font-black text-white/5 text-[20vw] leading-none tracking-tighter block scale-150">
            ARSENAL
          </span>
      </div>

      {/* 2. CONTENT CONTAINER (Relative, Z-10) */}
      <div className="relative z-10 w-full max-w-[1200px] px-4 flex flex-col items-center gap-16">
        
        {/* HEADER */}
        <div className="relative text-center">
            {/* Tape Decoration */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-48 h-10 bg-[#ffffcc] rotate-1 shadow-sm z-0 mask-tape opacity-90" />
            
            <h2 className="relative z-10 text-7xl md:text-9xl font-display font-black text-white mix-blend-normal tracking-tighter drop-shadow-2xl">
                TOOLKIT
            </h2>
            
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-black px-4 py-1 rotate-[-2deg] border border-race-red shadow-[4px_4px_0px_#ff0000]">
                <p className="font-hand text-race-red text-xl md:text-2xl whitespace-nowrap">
                    ( stuff i break daily )
                </p>
            </div>
        </div>

        {/* SKILLS GRID */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 w-full mt-10">
            {mainSkills.map((skill, i) => (
            <motion.div
                key={i}
                initial={{ opacity: 0, y: 50, rotate: Math.random() * 10 - 5 }}
                whileInView={{ opacity: 1, y: 0, rotate: skill.rotate }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ scale: 1.1, rotate: 0, zIndex: 50 }}
                className="relative group cursor-pointer"
            >
                {/* Visual Logic */}
                {skill.type === 'sticker-red' && (
                <div className="bg-race-red text-white font-display font-bold text-2xl md:text-4xl px-6 py-3 shadow-lg border-2 border-white/20 skew-x-[-5deg]">
                    {skill.name}
                </div>
                )}
                
                {skill.type === 'sticker-white' && (
                <div className="bg-white text-black font-display font-black text-2xl md:text-4xl px-6 py-3 shadow-xl rotate-1 border-b-4 border-r-4 border-gray-400">
                    {skill.name}
                </div>
                )}
                
                {skill.type === 'sticker-cyan' && (
                <div className="bg-cyan-400 text-black font-display font-bold text-2xl md:text-4xl px-6 py-3 shadow-lg -rotate-2 border-2 border-black">
                    {skill.name}
                </div>
                )}
                
                {skill.type === 'sticker-black' && (
                <div className="bg-gray-900 text-white font-mono text-xl md:text-2xl px-5 py-3 border border-gray-600 rounded-md shadow-2xl flex items-center gap-2">
                    <span className="text-green-500">$</span> {skill.name}
                </div>
                )}
                
                {skill.type === 'tape' && (
                <div className="bg-[#e0e0e0] text-black font-hand font-bold text-2xl md:text-3xl px-8 py-2 shadow-md relative">
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-8 bg-white/40 rotate-12 blur-[1px]" />
                    {skill.name}
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-8 bg-white/40 -rotate-12 blur-[1px]" />
                </div>
                )}

                {skill.type === 'badge' && (
                <div className="bg-black/40 backdrop-blur-md border-2 border-dashed border-white/40 text-white font-mono text-xl md:text-2xl px-6 py-2 rounded-full">
                    {skill.name}
                </div>
                )}

            </motion.div>
            ))}
        </div>

      </div>

      {/* 3. MARQUEE TAPE (Absolute Bottom) */}
      <div className="absolute bottom-10 left-0 w-full rotate-1 border-y border-yellow-500/20 bg-yellow-500/5 py-3 overflow-hidden select-none z-20">
           <div className="flex gap-8 font-mono text-sm text-yellow-500/80 animate-marquee w-max">
              {[...Array(20)].map((_,i) => (
                  <span key={i}>
                      /// SYSTEM OPTIMIZED FOR CHAOS ///
                  </span>
              ))}
           </div>
      </div>

    </section>
  );
};

export default Skills;
