// src/components/ui/GlobalBackground.jsx
import { useEffect, useRef } from 'react';

const GlobalBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth; // Use window for global
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
        mouseRef.current = { x: e.clientX, y: e.clientY };
    });
    
    resize();

    const symbols = ['+', 'x', 'o', '·', '///', '->'];
    const items = [];
    const itemCount = 50; // Increased count for full screen

    for (let i = 0; i < itemCount; i++) {
      items.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        size: Math.random() * 15 + 10,
        rotation: Math.random() * Math.PI * 2,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      items.forEach((item) => {
        item.x += item.speedX;
        item.y += item.speedY;
        item.rotation += 0.005;

        if (item.x < -50) item.x = canvas.width + 50;
        if (item.x > canvas.width + 50) item.x = -50;
        if (item.y < -50) item.y = canvas.height + 50;
        if (item.y > canvas.height + 50) item.y = -50;

        const dx = mouseRef.current.x - item.x;
        const dy = mouseRef.current.y - item.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const activeRange = 250;

        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rotation);

        if (dist < activeRange) {
            const intensity = 1 - dist / activeRange;
            ctx.fillStyle = `rgba(255, 40, 0, ${intensity})`; 
            ctx.shadowColor = '#FF2800';
            ctx.shadowBlur = 10 * intensity;
        } else {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
            ctx.shadowBlur = 0;
        }

        ctx.font = `bold ${item.size}px "Courier New", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.symbol, 0, 0);

        ctx.restore();
      });

      if (mouseRef.current.x > 0) {
        const gradient = ctx.createRadialGradient(
            mouseRef.current.x, mouseRef.current.y, 0, 
            mouseRef.current.x, mouseRef.current.y, 300
        );
        gradient.addColorStop(0, 'rgba(255, 40, 0, 0.05)'); 
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)'); 

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', () => {});
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1]">
       <div className="absolute inset-0 bg-race-black" />
       <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
       <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default GlobalBackground;
