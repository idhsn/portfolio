// src/App.jsx
import { ReactLenis } from 'lenis/react';
import { Suspense, lazy } from 'react';
import RightNav from './components/ui/RightNav'; 
import Hero from './sections/Hero';
import Cursor from './components/ui/Cursor';
import Preloader from './components/ui/Preloader';
import GlobalBackground from './components/ui/GlobalBackground';

// Lazy Load Sections
const About = lazy(() => import('./sections/About'));
const RoadmapProjects = lazy(() => import('./sections/RoadmapProjects'));
const Skills = lazy(() => import('./sections/Skills'));
const Contact = lazy(() => import('./sections/Contact'));

function App() {
  return (
    <ReactLenis root>
       <Preloader />
       <Cursor />
       <GlobalBackground />
       <RightNav />

       <main className="relative z-10">
         {/* Hero usually has ID inside it, but let's be safe */}
         <section id="home">
            <Hero />
         </section>
         
         <Suspense fallback={<div className="min-h-screen bg-race-black" />}>
           
           {/* WRAP SECTIONS IN ID DIVS TO GUARANTEE SCROLL TARGETS */}
           <section id="about">
             <About />
           </section>

           <section id="work">
             <RoadmapProjects />
           </section>

           <section id="skills">
             <Skills />
           </section>

           <section id="contact">
             <Contact />
           </section>

         </Suspense>
       </main>
    </ReactLenis>
  );
}

export default App;
