import React, { useEffect, useRef } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const cursorDotRef = useRef(null);
    const requestRef = useRef();
    const previousTimeRef = useRef();
    const mousePos = useRef({ x: 0, y: 0 });
    const cursorPos = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
        };

        const handleMouseEnter = (e) => {
            if (e.target instanceof Element && e.target.matches('a, button, [data-cursor="pointer"]')) {
                cursorRef.current?.classList.add('cursor--hover');
            }
        };

        const handleMouseLeave = (e) => {
            if (e.target instanceof Element && e.target.matches('a, button, [data-cursor="pointer"]')) {
                cursorRef.current?.classList.remove('cursor--hover');
            }
        };

        const animate = (time) => {
            if (previousTimeRef.current != null) {
                // Smooth follow animation
                cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.15;
                cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.15;

                if (cursorRef.current) {
                    cursorRef.current.style.transform = `translate(${cursorPos.current.x}px, ${cursorPos.current.y}px)`;
                }
                if (cursorDotRef.current) {
                    cursorDotRef.current.style.transform = `translate(${mousePos.current.x}px, ${mousePos.current.y}px)`;
                }
            }
            previousTimeRef.current = time;
            requestRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseenter', handleMouseEnter, true);
        document.addEventListener('mouseleave', handleMouseLeave, true);
        requestRef.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseenter', handleMouseEnter, true);
            document.removeEventListener('mouseleave', handleMouseLeave, true);
            cancelAnimationFrame(requestRef.current);
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="cursor">
                <div className="cursor__ring" />
            </div>
            <div ref={cursorDotRef} className="cursor__dot" />
        </>
    );
};

export default CustomCursor;
