'use client';
import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function Cursor() {
    const [isVisible, setIsVisible] = useState(true);
    const [isPointer, setIsPointer] = useState(false);
    const [isMobile, setIsMobile] = useState(false); // initial safe

    const cursorX = useMotionValue(0);
    const cursorY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // -----------------------------
    // 1) Détection mobile côté client
    // -----------------------------
    useEffect(() => {
        if (typeof window === 'undefined') return; // safety

        const checkMobile = () =>
            window.innerWidth <= 768 || 'ontouchstart' in window;

        // Timeout pour éviter le warning
        const id = setTimeout(() => setIsMobile(checkMobile()), 0);

        const handleResize = () => {
            const mobile = checkMobile();
            setIsMobile(mobile);
            if (mobile) setIsVisible(false);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            clearTimeout(id);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // -----------------------------
    // 2) Gestion du curseur (désactivé si mobile)
    // -----------------------------
    useEffect(() => {
        if (isMobile) return;

        const mouseMove = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            setIsVisible(true);
        };

        const handleMouseEnter = () => setIsPointer(true);
        const handleMouseLeave = () => setIsPointer(false);

        const applyEventListeners = () => {
            const interactiveElements = document.querySelectorAll(
                'button, a, [role="button"], input, textarea, select, .interactive, [onclick], .group, .cursor-pointer'
            );

            interactiveElements.forEach(el => {
                el.addEventListener('mouseenter', handleMouseEnter);
                el.addEventListener('mouseleave', handleMouseLeave);
            });

            return interactiveElements;
        };

        let elements = applyEventListeners();

        const observer = new MutationObserver(() => {
            elements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
            elements = applyEventListeners();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        window.addEventListener('mousemove', mouseMove);

        return () => {
            window.removeEventListener('mousemove', mouseMove);
            observer.disconnect();
            elements.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, [isMobile, cursorX, cursorY]);

    if (isMobile) return null;

    return (
        <>
            {/* Anneau externe cyan */}
            <motion.div
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: '3px solid #00ccff',
                    pointerEvents: 'none',
                    zIndex: 999999,
                    mixBlendMode: 'normal',
                }}
                animate={{
                    scale: isPointer ? 1.8 : 1,
                    opacity: isVisible ? 1 : 0,
                    borderColor: isPointer ? '#00ffff' : '#00ccff',
                    boxShadow: isPointer
                        ? '0 0 25px rgba(0, 255, 255, 0.9), 0 0 50px rgba(0, 204, 255, 0.5), inset 0 0 20px rgba(0, 204, 255, 0.3)'
                        : '0 0 15px rgba(0, 204, 255, 0.7), 0 0 30px rgba(0, 204, 255, 0.4), inset 0 0 10px rgba(0, 204, 255, 0.2)',
                }}
                transition={{
                    scale: { type: 'spring', stiffness: 500, damping: 28 },
                    opacity: { duration: 0.2 },
                    borderColor: { duration: 0.3 },
                    boxShadow: { duration: 0.3 }
                }}
            />

            {/* Point central lumineux */}
            <motion.div
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#00ffff',
                    pointerEvents: 'none',
                    zIndex: 999999,
                    mixBlendMode: 'normal',
                }}
                animate={{
                    scale: isPointer ? 2.5 : 1,
                    opacity: isVisible ? 1 : 0,
                    boxShadow: isPointer
                        ? '0 0 20px rgba(0, 255, 255, 1), 0 0 40px rgba(0, 255, 255, 0.8)'
                        : '0 0 15px rgba(0, 255, 255, 1), 0 0 30px rgba(0, 204, 255, 0.6)',
                }}
                transition={{
                    scale: { type: 'spring', stiffness: 600, damping: 30 },
                    opacity: { duration: 0.2 },
                    boxShadow: { duration: 0.3 }
                }}
            />

            {/* Halo lumineux */}
            <motion.div
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0, 255, 255, 0.4) 0%, rgba(0, 204, 255, 0.2) 40%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 999998,
                    mixBlendMode: 'screen',
                }}
                animate={{
                    scale: isPointer ? 1.8 : 1,
                    opacity: isVisible ? 0.8 : 0,
                }}
                transition={{
                    scale: { type: 'spring', stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                }}
            />

            {/* Traînée lumineuse */}
            <motion.div
                style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0, 204, 255, 0.15) 0%, transparent 60%)',
                    pointerEvents: 'none',
                    zIndex: 999997,
                    filter: 'blur(15px)',
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: isVisible ? 0.5 : 0,
                }}
                transition={{
                    scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                    opacity: { duration: 0.2 }
                }}
            />
        </>
    );
}
