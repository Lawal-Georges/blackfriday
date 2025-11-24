'use client';
import { useState, useEffect } from 'react';
// Importation corrigée de motion ET AnimatePresence
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FAQSection from './components/FAQSection';
import EventTimeline from './components/EventCard';
import EventModal from './components/EventModal';
// Assurez-vous que le chemin d'accès est correct
import { events } from '../data/events';
import GallerySection from './components/GallerySection';

// Composant de chargement déplacé à l'extérieur de la fonction Home (Correction de l'erreur)
const LoadingScreen = ({ particlePositions }) => (
    <motion.div
        className="min-h-screen bg-gradient-to-br from-black via-purple-950 to-black flex items-center justify-center relative overflow-hidden"
        initial={{ opacity: 1 }}
        // Animation de sortie pour une transition fluide vers le contenu
        exit={{ opacity: 0, transition: { duration: 0.8, delay: 0.5 } }}
    >
        {/* Effet de particules en arrière-plan */}
        {particlePositions.length > 0 && (
            <div className="absolute inset-0">
                {particlePositions.map((particle, index) => (
                    <motion.div
                        key={index}
                        className="absolute w-1 h-1 bg-electric-blue rounded-full shadow-lg shadow-electric-blue"
                        style={{
                            left: `${particle.left}%`,
                            top: `${particle.top}%`,
                            filter: 'blur(1px)',
                        }}
                        animate={{
                            y: [0, -50, 0],
                            opacity: [0, 1, 0],
                            scale: [0.5, 2, 0.5],
                        }}
                        transition={{
                            duration: particle.duration,
                            repeat: Infinity,
                            delay: particle.delay,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>
        )}

        {/* Vortex de couleur au centre */}
        <motion.div
            className="absolute inset-0 flex items-center justify-center"
        >
            <motion.div
                className="w-96 h-96 rounded-full bg-electric-blue opacity-5 blur-3xl"
                animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, 360],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            />
        </motion.div>


        {/* Conteneur principal du loader */}
        <div className="relative z-10 text-center">

            {/* Texte Black Friday avec effet de "Glitch Électrique" */}
            <motion.div
                className="relative"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, type: "spring", bounce: 0.5 }}
            >
                {/* Effet Glitch 1 (Cyan) */}
                <motion.h1
                    className="text-6xl md:text-8xl font-black absolute inset-0 text-cyan-400 blur-sm transform translate-x-1 translate-y-1 opacity-70"
                    animate={{
                        x: [1, 5, 1, -5, 1],
                        y: [1, -5, 1, 5, 1],
                    }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                    BLACK FRIDAY
                </motion.h1>

                {/* Effet Glitch 2 (Magenta) */}
                <motion.h1
                    className="text-6xl md:text-8xl font-black absolute inset-0 text-purple-500 blur-sm transform -translate-x-1 -translate-y-1 opacity-70"
                    animate={{
                        x: [-1, -5, -1, 5, -1],
                        y: [-1, 5, -1, -5, -1],
                    }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: 0.2, ease: 'easeInOut' }}
                >
                    BLACK FRIDAY
                </motion.h1>

                {/* Texte principal avec dégradé animé */}
                <motion.h1
                    className="text-6xl md:text-8xl font-black bg-gradient-to-r from-electric-blue via-white to-cyan-400 bg-clip-text text-transparent relative z-20"
                    animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    style={{
                        backgroundSize: '300% 300%',
                    }}
                >
                    BLACK FRIDAY
                </motion.h1>
            </motion.div>

            {/* Sous-titre */}
            <motion.p
                className="text-xl text-gray-300 mt-4 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
            >
                L&apos;événement de ENSPD de l&apos;année
            </motion.p>

            {/* Loader "Anneau d'Énergie" */}
            <motion.div
                className="relative w-20 h-20 mx-auto"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
                <motion.div
                    className="absolute w-full h-full border-4 border-electric-blue border-t-transparent rounded-full shadow-lg shadow-electric-blue"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 w-3 h-3 bg-cyan-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"
                    animate={{
                        x: ['-50%', '50%', '-50%'],
                        y: ['-50%', '-150%', '-50%'],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                />
            </motion.div>

            {/* Barre de progression fluide en "vague" */}
            <motion.div
                className="mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <motion.div
                    className="text-cyan-400 text-lg font-semibold"
                    animate={{
                        opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                >
                    Chargement...
                </motion.div>
                <div className="w-48 h-1 bg-gray-700 rounded-full mx-auto mt-2 overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-electric-blue to-cyan-400"
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </div>
            </motion.div>

        </div>

        {/* Effet de lumière central pulsée */}
        <motion.div
            className="absolute w-2/3 h-2/3 bg-purple-500 rounded-full blur-3xl opacity-5"
            animate={{
                scale: [0.8, 1.1, 0.8],
                opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
                duration: 5,
                repeat: Infinity,
            }}
        />
    </motion.div>
);


export default function Home() {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [particlePositions, setParticlePositions] = useState([]);

    // Générer les positions des particules et gérer le chargement
    useEffect(() => {
        const generateParticlePositions = (count = 35) => {
            return Array.from({ length: count }, () => ({
                left: Math.random() * 100,
                top: Math.random() * 100,
                duration: 1 + Math.random() * 1.5,
                delay: Math.random() * 1.5,
            }));
        };

        // Différer l'appel de setState pour éviter le warning
        setTimeout(() => {
            setParticlePositions(generateParticlePositions());
        }, 0);

        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);


    const handleEventClick = (event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedEvent(null);
    };

    return (
        // Utilisation de AnimatePresence pour gérer la transition de sortie du loader
        <AnimatePresence mode="wait">
            {isLoading ? (
                // Appel du composant LoadingScreen corrigé
                <LoadingScreen key="loader" particlePositions={particlePositions} />
            ) : (
                <motion.main
                    key="main-content" // Clé pour la distinction dans AnimatePresence
                    className="min-h-screen bg-black text-white overflow-hidden relative"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <Header />
                    <HeroSection />

                    <section id="events" className="py-20 bg-gray-900 relative z-10">
                        <div className="container mx-auto px-4">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                                className="text-center mb-16"
                            >
                                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                                    Nos <span className="text-electric-blue">Événements</span>
                                </h2>
                                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                                    Découvrez les 11 compétitions exceptionnelles qui vous attendent
                                    lors du Black Friday Universitaire
                                </p>
                            </motion.div>

                            <EventTimeline
                                events={events}
                                onCardClick={handleEventClick}
                            />
                        </div>
                    </section>

                    <AboutSection />
                    <GallerySection />
                    <FAQSection />
                    <Footer />

                    <EventModal
                        event={selectedEvent}
                        isOpen={isModalOpen}
                        onClose={handleCloseModal}
                    />
                </motion.main>
            )}
        </AnimatePresence>
    );
}