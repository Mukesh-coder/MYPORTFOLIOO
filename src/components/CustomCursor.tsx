import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [clickState, setClickState] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Motion values for smooth custom lag cursor
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 350, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const dotSpringConfig = { damping: 40, stiffness: 500 };
  const dotXSpring = useSpring(cursorX, dotSpringConfig);
  const dotYSpring = useSpring(cursorY, dotSpringConfig);

  useEffect(() => {
    // Detect mobile touch devices immediately to disable custom cursor
    const touchDeviceQuery = window.matchMedia('(pointer: coarse)');
    setIsMobile(touchDeviceQuery.matches);
    
    if (touchDeviceQuery.matches) return;

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16); // offset centering (32px width / 2)
      cursorY.set(e.clientY - 16);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseDown = () => setClickState(true);
    const handleMouseUp = () => setClickState(false);

    // Event delegation check for hover triggers
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target && (
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') || 
          target.closest('button') || 
          target.classList.contains('clickable') ||
          target.getAttribute('role') === 'button'
        )
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Dynamic expanding outer ring */}
      <motion.div
        id="custom-cursor-ring"
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-150 transition-colors"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          borderColor: hovering ? '#00F5D4' : 'rgba(255, 255, 255, 0.4)',
          backgroundColor: hovering ? 'rgba(0, 245, 212, 0.08)' : 'rgba(255, 255, 255, 0)'
        }}
        animate={{
          scale: clickState ? 0.8 : hovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />

      {/* High precision core pointer dot */}
      <motion.div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-150"
        style={{
          // Sync closely without lag for precision pointers
          x: dotXSpring,
          y: dotYSpring,
          // Adjust position inside the 32px frame centered
          marginLeft: '12px',
          marginTop: '12px',
          backgroundColor: hovering ? '#7B61FF' : '#00F5D4',
          boxShadow: hovering 
            ? '0 0 10px rgba(123, 97, 255, 0.8)' 
            : '0 0 10px rgba(0, 245, 212, 0.8)'
        }}
      />
    </>
  );
}
