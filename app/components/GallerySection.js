'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// NOTE IMPORTANTE: Remplacez 'chemin/vers/imageX.jpg' par les chemins réels de vos images
const galleryImages = [
    {
        id: 1,
        title: "Cérémonie d'ouverture",
        description: "Le lancement officiel du Black Friday Universitaire.",
        category: "Cérémonie",
        src: "/events/blackfriday.jpg" // Exemple de chemin
    },
    {
        id: 2,
        title: "Compétition Sportive",
        description: "Moments forts des matchs et tournois.",
        category: "Sport",
        src: "/events/blackfriday.jpg"
    },
    {
        id: 3,
        title: "Événements Culturels",
        description: "Danse, défilé de mode et arts.",
        category: "Culture",
        src: "/events/blackfriday.jpg"
    },
    {
        id: 4,
        title: "Compétitions Académiques",
        description: "Olympiades et jeux de stratégie.",
        category: "Académique",
        src: "/events/blackfriday1.jpg"
    },
    {
        id: 5,
        title: "Ambiance Étudiante",
        description: "L'esprit festif du campus.",
        category: "Ambiance",
        src: "/events/blackfriday.jpg"
    },
    {
        id: 6,
        title: "Cérémonie de clôture",
        description: "Remise des prix et célébration.",
        category: "Cérémonie",
        src: "/events/blackfriday.jpg"
    },

    {
        id: 7,
        title: "Ateliers et Conférences",
        description: "Sessions éducatives et interactives.",
        category: "Éducation",
        src: "/events/blackfriday.jpg"
    },

    {
        id: 8,
        title: "Moments de Détente",
        description: "Espaces de relaxation et socialisation.",
        category: "Détente",
        src: "/events/blackfriday.jpg"
    }


];

// Constantes pour l'effet 3D
const ROTATION_DEGREE = 50;
const SCALE_FACTOR = 0.8;
const DISTANCE_FACTOR = 100;

// Constante pour le défilement automatique (en millisecondes)
const AUTOSCROLL_INTERVAL = 4000;

export default function GallerySection() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [currentCard, setCurrentCard] = useState(0);
    const numImages = galleryImages.length;

    // --- Fonctions de navigation ---

    const goToPrevious = () => {
        setCurrentCard((prev) => (prev - 1 + numImages) % numImages);
    };

    const goToNext = () => {
        setCurrentCard((prev) => (prev + 1) % numImages);
    };

    // --- Logique du défilement automatique ---
    useEffect(() => {
        // Démarre le minuteur pour passer à la carte suivante
        const timer = setInterval(() => {
            setCurrentCard((prev) => (prev + 1) % numImages);
        }, AUTOSCROLL_INTERVAL);

        // Nettoyage du minuteur lors du démontage du composant
        return () => clearInterval(timer);
    }, [numImages]); // Le tableau de dépendances garantit que le timer est mis à jour si le nombre d'images change

    // --- Fonctions Lightbox ---

    const openLightbox = (image) => {
        setSelectedImage(image);
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    // --- Logique 3D ---
    const calculateCardProps = (index) => {
        const offset = index - currentCard;
        const absOffset = Math.abs(offset);

        if (absOffset > 2) {
            return {
                x: offset > 0 ? DISTANCE_FACTOR * 3 : -DISTANCE_FACTOR * 3,
                rotateY: offset > 0 ? ROTATION_DEGREE : -ROTATION_DEGREE,
                scale: 0,
                opacity: 0,
                zIndex: -1,
            };
        }

        if (offset === 0) {
            return {
                x: 0,
                rotateY: 0,
                scale: 1,
                opacity: 1,
                zIndex: 10,
            };
        }

        return {
            x: offset * DISTANCE_FACTOR * 1.5,
            rotateY: offset * -ROTATION_DEGREE / 2,
            scale: SCALE_FACTOR,
            opacity: 1,
            zIndex: 5 - absOffset,
        };
    };

    return (
        <section id="gallery" className="py-20 bg-black">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Galerie <span className="text-electric-blue">3D</span> 📸
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Découvrez l&#39;énergie de l&#39;événement en mode défilement Coverflow 3D (Automatique et Manuel).
                    </p>
                </motion.div>

                {/* --- Carousel 3D --- */}
                <div className="relative flex items-center justify-center h-96 sm:h-[500px] perspective-1000">
                    <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
                        {galleryImages.map((image, index) => {
                            const cardProps = calculateCardProps(index);
                            return (
                                <motion.div
                                    key={image.id}
                                    className="absolute w-64 h-80 rounded-xl overflow-hidden shadow-2xl cursor-pointer bg-gray-900 border border-gray-700 hover:border-electric-blue transition-colors duration-300"
                                    style={{
                                        originX: 0.5,
                                        originY: 0.5,
                                    }}
                                    animate={{
                                        x: cardProps.x,
                                        rotateY: cardProps.rotateY,
                                        scale: cardProps.scale,
                                        opacity: cardProps.opacity,
                                        zIndex: cardProps.zIndex,
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 30,
                                    }}
                                    onClick={() => cardProps.scale === 1 && openLightbox(image)}
                                >
                                    {/* Placeholder de l'image (remplacez par une balise <img> avec votre src réel) */}
                                    <div
                                        className="w-full h-full flex flex-col justify-end bg-cover bg-center"
                                        style={{ backgroundImage: `url(${image.src})` }}
                                    >
                                        <div className="p-4 bg-black/70 backdrop-blur-sm">
                                            <span className="px-2 py-1 bg-electric-blue text-white text-xs rounded-full inline-block mb-1">
                                                {image.category}
                                            </span>
                                            <h3 className="text-white font-bold text-lg">{image.title}</h3>
                                            <p className="text-gray-400 text-sm">{image.description}</p>
                                        </div>
                                    </div>

                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Boutons de navigation manuelle */}
                    <button
                        onClick={goToPrevious}
                        className="absolute left-0 lg:left-10 z-20 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
                        aria-label="Image précédente"
                    >
                        <ChevronLeft size={28} />
                    </button>

                    <button
                        onClick={goToNext}
                        className="absolute right-0 lg:right-10 z-20 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-electric-blue/70"
                        aria-label="Image suivante"
                    >
                        <ChevronRight size={28} />
                    </button>
                </div>

                {/* Indicateur d'index */}
                <div className="text-center mt-10 text-gray-400">
                    <span className="text-electric-blue font-bold">{currentCard + 1}</span> / {numImages}
                </div>

                {/* --- Lightbox --- */}
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            key="lightbox"
                            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="relative max-w-4xl max-h-full w-full">
                                <button
                                    onClick={closeLightbox}
                                    className="absolute -top-12 right-0 text-white hover:text-electric-blue transition-colors z-10"
                                    aria-label="Fermer la galerie"
                                >
                                    <X size={32} />
                                </button>

                                <div className="bg-gray-900 rounded-2xl overflow-hidden border border-electric-blue/50 shadow-2xl shadow-electric-blue/20">

                                    <div
                                        className="aspect-video w-full bg-cover bg-center flex items-center justify-center"
                                        style={{ backgroundImage: `url(${selectedImage.src})` }}
                                    >
                                        <div className="text-center bg-black/50 p-6 rounded-lg">
                                            <h3 className="text-2xl font-bold text-white mb-2">
                                                {selectedImage.title}
                                            </h3>
                                            <p className="text-gray-300">{selectedImage.description}</p>
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-xl font-bold text-white">
                                                Détails de l&#39;image
                                            </h3>
                                            <span className="px-3 py-1 bg-electric-blue text-white text-sm rounded-full">
                                                {selectedImage.category}
                                            </span>
                                        </div>
                                        <p className="text-gray-300">
                                            {selectedImage.description} - Le mode défilement automatique offre un aperçu dynamique des événements.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}