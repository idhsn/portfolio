import { useEffect, useState } from 'react';
import { Home, User, Code, Briefcase, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const sections = [
  { id: 'home', icon: Home, label: 'Start' },
  { id: 'about', icon: User, label: 'Profile' },
  { id: 'work', icon: Briefcase, label: 'Projects' },
  { id: 'skills', icon: Code, label: 'Arsenal' },
  { id: 'contact', icon: Mail, label: 'Connect' },
];

const RightNav = () => {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
            const viewportCenter = window.scrollY + (window.innerHeight / 2);
            let currentSectionId = activeId; // Default to current
            let minDistance = Infinity;

            // Query elements LIVE to ensure we always get them if they exist
            sections.forEach(({ id }) => {
                const element = document.getElementById(id);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    const sectionCenter = offsetTop + (offsetHeight / 2);
                    const distance = Math.abs(viewportCenter - sectionCenter);

                    // Logic: If this section is closer to center than previous best, pick it
                    if (distance < minDistance) {
                        minDistance = distance;
                        currentSectionId = id;
                    }
                }
            });

            if (currentSectionId !== activeId) {
                setActiveId(currentSectionId);
            }
            
            ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial check (delay slightly to ensure DOM is ready)
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeId]); // Re-bind if activeId changes to keep state fresh

  const scrollToSection = (id) => {
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-8">
      
      {/* VERTICAL LINE */}
      <div className="absolute right-[19px] top-2 bottom-2 w-[2px] -z-10">
          <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
             <path 
                d="M1,0 Q-2,50 1,100 T1,200 T1,300 T1,400 T1,500" 
                fill="none" 
                stroke="white" 
                strokeOpacity="0.15" 
                strokeWidth="2" 
                vectorEffect="non-scaling-stroke"
                strokeDasharray="4 4"
             />
          </svg>
      </div>

      {sections.map(({ id, icon: Icon, label }) => {
        const isActive = activeId === id;

        return (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className="relative group flex items-center justify-end"
            aria-label={label}
          >
            
            {/* LABEL */}
            <div className={`
                absolute right-12 transition-all duration-300 origin-right
                ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'}
            `}>
                <span className={`
                    font-display font-bold text-xl uppercase tracking-widest
                    ${isActive ? 'text-white' : 'text-gray-400'}
                `}>
                    {label}
                    {isActive && (
                         <motion.svg 
                            className="absolute -bottom-1 left-0 w-full h-2 overflow-visible"
                            viewBox="0 0 100 10"
                            preserveAspectRatio="none"
                         >
                            <motion.path 
                                d="M0,5 Q50,10 100,5" 
                                fill="none" 
                                stroke="#FF2800" 
                                strokeWidth="4" 
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                         </motion.svg>
                    )}
                </span>
            </div>

            {/* ICON & CIRCLE */}
            <div className="relative w-10 h-10 flex items-center justify-center">
                
                <Icon 
                    size={20} 
                    className={`relative z-10 transition-all duration-300 ${
                        isActive 
                        ? 'text-race-red scale-110' 
                        : 'text-gray-500 group-hover:text-white group-hover:scale-110'
                    }`} 
                />

                {isActive && (
                    <motion.svg 
                        initial={{ pathLength: 0, opacity: 0, rotate: -10 }}
                        animate={{ pathLength: 1, opacity: 1, rotate: 0 }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                        className="absolute inset-[-6px] w-[140%] h-[140%] pointer-events-none z-0"
                        viewBox="0 0 50 50"
                    >
                        <path 
                            d="M25,5 C38,5 45,15 45,25 C45,38 35,45 25,45 C12,45 5,35 5,25 C5,12 15,5 28,6" 
                            fill="none" 
                            stroke="#FF2800" 
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </motion.svg>
                )}

            </div>

          </button>
        );
      })}

    </div>
  );
};

export default RightNav;
