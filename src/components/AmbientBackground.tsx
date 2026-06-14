import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function AmbientBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth springs for cursor-following glowing blobs
  const springConfig = { damping: 30, stiffness: 60 };
  const springX = useSpring(useMotionValue(0), springConfig);
  const springY = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Normalized coords from -0.5 to 0.5
      const rx = (e.clientX - rect.left) / rect.width - 0.5;
      const ry = (e.clientY - rect.top) / rect.height - 0.5;
      
      setMousePos({ x: rx, y: ry });
      
      // Coords in pixels relative to container for the cursor light ball
      springX.set(e.clientX - rect.left);
      springY.set(e.clientY - rect.top);
    };

    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [springX, springY]);

  // Generate deterministic/stable styling offsets for 12 floating particle nodes
  const particles = [
    { x: '10%', y: '15%', size: 4, dur: 12, delay: 0, color: '#00F5D4' },
    { x: '85%', y: '20%', size: 3, dur: 18, delay: 1, color: '#7B61FF' },
    { x: '25%', y: '75%', size: 5, dur: 15, delay: 3, color: '#ff6b6b' },
    { x: '70%', y: '80%', size: 3, dur: 14, delay: 2, color: '#00F5D4' },
    { x: '45%', y: '40%', size: 4, dur: 22, delay: 5, color: '#white' },
    { x: '90%', y: '60%', size: 6, dur: 16, delay: 0.5, color: '#7B61FF' },
    { x: '5%', y: '55%', size: 3, dur: 20, delay: 4, color: '#ff6b6b' },
    { x: '60%', y: '10%', size: 5, dur: 17, delay: 1.5, color: '#00F5D4' },
    { x: '35%', y: '90%', size: 4, dur: 19, delay: 2.5, color: '#7B61FF' },
    { x: '80%', y: '95%', size: 3, dur: 21, delay: 3.5, color: '#white' },
    { x: '50%', y: '70%', size: 4, dur: 14, delay: 4.5, color: '#00F5D4' },
    { x: '20%', y: '30%', size: 5, dur: 25, delay: 1, color: '#7B61FF' },
  ];

  return (
    <div 
      id="ambient-workspace-bg" 
      ref={containerRef} 
      className="fixed inset-0 w-full h-full -z-50 overflow-hidden pointer-events-none"
      style={{ background: '#030303' }}
    >
      {/* 1. Cybernetic Ambient Grid Sublayer */}
      <div 
        className="absolute inset-0 opacity-[0.06] transition-transform duration-700 ease-out"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
        }}
      />

      {/* Modern High-tech Radial Blueprint Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0, 245, 212, 0.2) 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
      />

      {/* 2. Interactive Aurora Gradient Blobs */}
      {/* Sphere 1: Organic Turquoise Bloom */}
      <motion.div 
        className="absolute w-[45vw] h-[45vw] max-w-[600px] rounded-full blur-[130px] opacity-[0.14] bg-[#00F5D4]"
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -50, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          left: '15%',
          top: '20%',
          transform: `translate(${mousePos.x * -35}px, ${mousePos.y * -35}px)`,
        }}
      />

      {/* Sphere 2: Deep Violet Drift */}
      <motion.div 
        className="absolute w-[50vw] h-[50vw] max-w-[700px] rounded-full blur-[150px] opacity-[0.12] bg-[#7B61FF]"
        animate={{
          x: [0, -60, 50, 0],
          y: [0, 40, -50, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          right: '10%',
          bottom: '15%',
          transform: `translate(${mousePos.x * -25}px, ${mousePos.y * -25}px)`,
        }}
      />

      {/* Sphere 3: Soft Highlight Coral */}
      <motion.div 
        className="absolute w-[35vw] h-[35vw] max-w-[500px] rounded-full blur-[120px] opacity-[0.06] bg-[#FF6B6B]"
        animate={{
          x: [0, 30, -40, 0],
          y: [0, 30, -30, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          left: '45%',
          top: '40%',
          transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
        }}
      />

      {/* 3. Smooth Spring Cursor Glowing Orb Tracking Ball */}
      <motion.div 
        className="absolute w-80 h-80 rounded-full blur-[90px] opacity-[0.08] pointer-events-none"
        style={{
          left: -160,
          top: -160,
          x: springX,
          y: springY,
          background: 'radial-gradient(circle, rgba(0, 245, 212, 0.4) 0%, rgba(123, 97, 255, 0.1) 50%, transparent 100%)'
        }}
      />

      {/* 4. Glowing Horizontal Laser Grid Separator Line */}
      <div 
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F5D4]/10 to-transparent top-1/4"
      />
      <div 
        className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#7B61FF]/10 to-transparent top-3/4"
      />

      {/* 5. Cybernetic Floating Digital Nodes / Starfield */}
      {particles.map((p, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: p.size >= 4 ? `0 0 8px ${p.color}` : 'none',
          }}
          animate={{
            y: [0, -15, 15, 0],
            x: [0, 10, -10, 0],
            opacity: [0.15, 0.5, 0.35, 0.15],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
