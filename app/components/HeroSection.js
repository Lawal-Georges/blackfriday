'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, CalendarClock } from 'lucide-react';
import { useRef, useMemo, useState, useEffect } from 'react';

// Fonction pseudo-aléatoire déterministe basée sur un seed
const deterministicRandom = (seed, max = 1, min = 0) => {
    const x = Math.sin(seed) * 10000;
    return min + (x - Math.floor(x)) * (max - min);
};

export default function HeroSection() {
    const ref = useRef(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isMobile, setIsMobile] = useState(false);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Détection mobile côté client
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const checkMobile = () => window.innerWidth < 768;

        // ✅ utiliser setTimeout pour éviter le rendu synchrone
        const timeoutId = setTimeout(() => {
            setIsMobile(checkMobile());
        }, 0);

        const handleResize = () => {
            setIsMobile(checkMobile());
        };

        window.addEventListener('resize', handleResize);
        return () => {
            clearTimeout(timeoutId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);


    const mouseXSpring = useSpring(x, { damping: 30, stiffness: 300 });
    const mouseYSpring = useSpring(y, { damping: 30, stiffness: 300 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], isMobile ? ["3deg", "-3deg"] : ["8deg", "-8deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], isMobile ? ["-3deg", "3deg"] : ["-8deg", "8deg"]);

    // Effets de profondeur réduits sur mobile
    const translateZ = useTransform(mouseYSpring, [-0.5, 0.5], isMobile ? [10, -10] : [20, -20]);
    const scale = useTransform(mouseXSpring, [-0.5, 0.5], isMobile ? [1.01, 0.99] : [1.02, 0.98]);

    const handleMouseMove = (e) => {
        if (isMobile) return;

        const rect = ref.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / rect.width - 0.5;
        const yPct = mouseY / rect.height - 0.5;
        x.set(xPct);
        y.set(yPct);
        setMousePosition({ x: mouseX, y: mouseY });
    };

    // Génération déterministe des étoiles et particules (réduites sur mobile)
    const stars = useMemo(() => {
        const count = isMobile ? 50 : 80;
        return Array.from({ length: count }, (_, i) => {
            const seed = i * 456.789;
            return {
                id: i,
                left: deterministicRandom(seed, 100),
                top: deterministicRandom(seed + 1, 100),
                size: deterministicRandom(seed + 2, isMobile ? 2 : 3, 0.5),
                opacity: deterministicRandom(seed + 3, isMobile ? 0.6 : 0.8, 0.1),
                delay: deterministicRandom(seed + 4, isMobile ? 6 : 10),
                duration: deterministicRandom(seed + 5, isMobile ? 4 : 6, 2),
            };
        });
    }, [isMobile]);

    const particles = useMemo(() => {
        const count = isMobile ? 25 : 40;
        return Array.from({ length: count }, (_, i) => {
            const seed = i * 123.456;
            return {
                id: i,
                left: deterministicRandom(seed, 100),
                top: deterministicRandom(seed + 1, 100),
                duration: deterministicRandom(seed + 2, isMobile ? 3 : 4, 1.5),
                delay: deterministicRandom(seed + 3, isMobile ? 5 : 8),
                size: deterministicRandom(seed + 4, isMobile ? 2 : 4, 0.8),
            };
        });
    }, [isMobile]);

    // Effet de lumière qui suit la souris (seulement sur desktop)
    const mouseLight = !isMobile ? {
        background: `radial-gradient(${isMobile ? '300px' : '600px'} at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 102, 255, 0.55), transparent 80%)`,
    } : {};

    return (
        <section
            id="home"
            ref={ref}
            onMouseMove={handleMouseMove}
            className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-black to-purple-900"
        >
            {/* Fond étoilé nocturne */}
            <div className="absolute inset-0 bg-black">
                {/* Étoiles scintillantes */}
                {stars.map((star) => (
                    <motion.div
                        key={`star-${star.id}`}
                        className="absolute bg-white rounded-full"
                        style={{
                            left: `${star.left}%`,
                            top: `${star.top}%`,
                            width: star.size,
                            height: star.size,
                            opacity: star.opacity,
                        }}
                        animate={{
                            opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration: star.duration,
                            repeat: Infinity,
                            delay: star.delay,
                            ease: "easeInOut",
                        }}
                    />
                ))}

                {/* Nébuleuses bleues - taille adaptative */}
                <motion.div
                    className={`absolute top-1/4 left-1/4 ${isMobile ? 'w-48 h-48 blur-xl' : 'w-96 h-96 blur-3xl'} bg-blue-500/10 rounded-full`}
                    animate={{
                        scale: [1, isMobile ? 1.2 : 1.3, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className={`absolute bottom-1/3 right-1/4 ${isMobile ? 'w-40 h-40 blur-xl' : 'w-80 h-80 blur-3xl'} bg-purple-500/10 rounded-full`}
                    animate={{
                        scale: [isMobile ? 1.1 : 1.2, 1, isMobile ? 1.1 : 1.2],
                        opacity: [0.4, 0.2, 0.4],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            {/* Effet de lumière qui suit la souris (desktop seulement) */}
            {!isMobile && (
                <div
                    className="absolute inset-0 pointer-events-none transition-all duration-100"
                    style={mouseLight}
                />
            )}

            {/* Background 3D Parallax avec effets adaptatifs */}
            <motion.div
                style={!isMobile ? {
                    rotateX,
                    rotateY,
                    scale,
                } : {}}
                className="absolute inset-0"
            >
                {/* Particules flottantes */}
                {particles.map((particle) => (
                    <motion.div
                        key={`particle-${particle.id}`}
                        className="absolute bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                        style={{
                            left: `${particle.left}%`,
                            top: `${particle.top}%`,
                            width: particle.size,
                            height: particle.size,
                        }}
                        animate={{
                            y: [0, isMobile ? -80 : -150, 0],
                            x: [0, Math.sin(particle.id) * (isMobile ? 20 : 50), 0],
                            opacity: [0, 0.6, 0],
                            scale: [0, 1, 0],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: particle.duration,
                            repeat: Infinity,
                            delay: particle.delay,
                            ease: "easeInOut",
                        }}
                    />
                ))}

                {/* Réseau 3D géométrique - seulement sur desktop */}
                {!isMobile && (
                    <>
                        <motion.div
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-cyan-400/30 rounded-lg"
                            animate={{
                                rotateX: [0, 45, 0],
                                rotateY: [0, 45, 0],
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            style={{
                                transformStyle: "preserve-3d",
                            }}
                        />

                        <motion.div
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-blue-400/40 rounded-lg"
                            animate={{
                                rotateX: [45, 0, 45],
                                rotateY: [45, 0, 45],
                                scale: [1.1, 1, 1.1],
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            style={{
                                transformStyle: "preserve-3d",
                            }}
                        />
                    </>
                )}

                {/* Anneaux orbitaux - taille adaptative */}
                <motion.div
                    className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${isMobile ? 'w-64 h-64' : 'w-120 h-120'} border border-electric-blue/20 rounded-full`}
                    animate={{
                        rotateZ: [0, 360],
                        scale: [1, isMobile ? 1.1 : 1.2, 1],
                    }}
                    transition={{
                        duration: isMobile ? 12 : 15,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            </motion.div>

            {/* Contenu principal avec effets 3D adaptatifs */}
            <div className="container mx-auto px-4 pb-10 text-center relative z-10">
                <motion.div
                    style={!isMobile ? {
                        rotateX,
                        rotateY,
                        translateZ,
                        transformStyle: "preserve-3d",
                    } : {}}
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="space-y-4 md:space-y-8"
                >
                    {/* Badge animé avec effet 3D - taille adaptative */}
                    <motion.div
                        style={!isMobile ? { transform: "translateZ(30px)" } : {}}
                        className="inline-flex items-center space-x-2 md:space-x-3 px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-blue-500/30 to-cyan-400/30 rounded-xl md:rounded-2xl border border-cyan-400/50 backdrop-blur-lg md:backdrop-blur-xl shadow-lg md:shadow-2xl shadow-blue-500/20 cursor-pointer"
                        initial={{ scale: 0, rotateX: isMobile ? 0 : -90 }}
                        animate={{ scale: 1, rotateX: 0 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        whileHover={{
                            scale: 1.05,
                            y: -2,
                            boxShadow: "0 10px 25px rgba(0, 102, 255, 0.3)",
                        }}
                    >
                        <motion.div
                            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <CalendarClock className="text-cyan-400 w-4 h-4 md:w-5 md:h-5" />
                        </motion.div>
                        <span className="text-cyan-300 font-semibold text-sm md:text-lg bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                            28 Novembre 2025
                        </span>
                    </motion.div>

                    {/* Titre principal avec effets 3D - taille adaptative */}
                    <motion.div
                        style={!isMobile ? { transform: "translateZ(50px)" } : {}}
                        className="relative"
                    >
                        <motion.h1
                            className="text-4xl md:text-7xl lg:text-8xl font-black mb-4 md:mb-6 leading-tight"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            <span className="block text-white drop-shadow-lg">
                                BLACK
                            </span>
                            <motion.span
                                className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent relative"
                                animate={{
                                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                }}
                                transition={{
                                    duration: 6,
                                    repeat: Infinity,
                                }}
                            >
                                FRIDAY
                            </motion.span>
                        </motion.h1>

                        <motion.div
                            className="text-xl md:text-3xl lg:text-4xl text-gray-200"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent font-bold">
                                ENSPD
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Sous-titre avec effet de profondeur - taille adaptative */}
                    <motion.p
                        style={!isMobile ? { transform: "translateZ(30px)" } : {}}
                        className="text-base md:text-xl text-blue-100 max-w-xs md:max-w-2xl lg:max-w-4xl mx-auto leading-relaxed backdrop-blur-sm bg-white/5 rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        Découvrez une expérience unique où le talent rencontre l&#39;innovation.{' '}
                        <span className="text-cyan-300 font-semibold">
                            {isMobile ? '11 événements' : '11 expériences uniques'}
                        </span> vous attendent.
                    </motion.p>


                </motion.div>

                {/* Scroll indicator adaptatif */}
                <motion.div
                    className="absolute py-12 md:py-6 bottom-38 md:bottom-35 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="flex flex-col items-center space-y-1 md:space-y-2"
                    >
                        <span className="text-cyan-300 text-xs md:text-sm font-semibold">
                            {isMobile ? 'Glisser' : 'Explorer'}
                        </span>
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="bg-gradient-to-r from-cyan-400 to-blue-500 p-1 md:p-2 rounded-full shadow-lg shadow-cyan-500/30"
                        >
                            <ArrowDown className="text-white w-4 h-4 md:w-5 md:h-5" />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Overlay de profondeur */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-blue-950/50 pointer-events-none" />
        </section>
    );
}