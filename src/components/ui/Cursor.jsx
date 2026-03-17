import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);

  useEffect(() => {
    const addEventListeners = () => {
      document.addEventListener("mousemove", mMove);
      document.addEventListener("mousedown", mDown);
      document.addEventListener("mouseup", mUp);
    };

    const removeEventListeners = () => {
      document.removeEventListener("mousemove", mMove);
      document.removeEventListener("mousedown", mDown);
      document.removeEventListener("mouseup", mUp);
    };

    const mMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Check if hovering over a clickable element
      const target = e.target;
      setLinkHovered(
        target.tagName === "A" || 
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      );
    };

    const mDown = () => setClicked(true);
    const mUp = () => setClicked(false);

    addEventListeners();
    return () => removeEventListeners();
  }, []);

  return (
    <>
      {/* Main Red Dot - Moves instantly */}
      <div
        className="fixed top-0 left-0 w-3 h-3 bg-race-red rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ 
          transform: `translate(${position.x - 6}px, ${position.y - 6}px)` 
        }}
      />
      
      {/* Lagging Ring - Follows smoothly */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-white rounded-full pointer-events-none z-[9998] mix-blend-difference"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: clicked ? 0.8 : linkHovered ? 1.5 : 1,
          opacity: linkHovered ? 0.5 : 1,
          borderColor: linkHovered ? '#FF2800' : '#ffffff'
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 0.1
        }}
      />
    </>
  );
};

export default Cursor;
