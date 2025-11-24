'use client';
import { motion } from 'framer-motion';
import { Calendar, Mail, MapPin, Phone, Send, Heart, ExternalLink, ArrowUp } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';

// Fonction déterministe pour générer des valeurs pseudo-aléatoires
const deterministicRandom = (seed, max = 1, min = 0) => {
    const x = Math.sin(seed) * 10000;
    return min + (x - Math.floor(x)) * (max - min);
};

export default function Footer() {
    const [currentYear] = useState(new Date().getFullYear());
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const quickLinks = [
        { name: 'Événements', href: '#events', icon: '🎯' },
        { name: 'À Propos', href: '#about', icon: '🌟' },
        { name: 'Galerie', href: '#gallery', icon: '📸' },
        { name: 'FAQ', href: '#faq', icon: '❓' },
        { name: 'Contact', href: '#contact', icon: '📞' }
    ];



    // Génération déterministe des particules
    const particles = useMemo(() => {
        return Array.from({ length: 15 }, (_, i) => {
            const seed = i * 123.456;
            return {
                id: i,
                left: deterministicRandom(seed, 100),
                top: deterministicRandom(seed + 1, 100),
                duration: deterministicRandom(seed + 2, 5, 2),
                delay: deterministicRandom(seed + 3, 7),
            };
        });
    }, []);

    // Numéro WhatsApp
    const whatsappNumber = "237620732026"; // remplace par ton numéro
    const whatsappMessage = encodeURIComponent("Blacklist : je veux Rejoindre l'Aventure !"); // message à envoyer


    return (
        <footer className="relative bg-gradient-to-br from-gray-900 via-blue-950 to-purple-900 border-t border-cyan-500/20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
            </div>

            {/* Scroll to Top Button */}
            <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: showScrollTop ? 1 : 0, opacity: showScrollTop ? 1 : 0 }}
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 flex items-center justify-center group cursor-pointer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
            >
                <ArrowUp className="text-white w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>

            <div className="container mx-auto px-4 py-16 relative z-10">
                {/* Main Content */}
                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2"
                    >
                        <motion.div
                            className="flex items-center space-x-3 mb-6"
                            whileHover={{ scale: 1.02 }}
                        >
                            <motion.div
                                className="relative"
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-cyan-500/30">
                                    <Calendar className="text-white" size={28} />
                                </div>
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.7, 1, 0.7],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                    className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-400 rounded-full"
                                />
                            </motion.div>
                            <div>
                                <h2 className="text-2xl font-black text-white">
                                    Black <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Friday</span>
                                </h2>
                                <p className="text-cyan-300 font-semibold text-sm">ENSPD Edition 2025</p>
                            </div>
                        </motion.div>

                        <p className="text-gray-300 mb-6 max-w-lg leading-relaxed text-lg">
                            Une expérience immersive dédiée à la célébration du talent étudiant
                            à travers des compétitions sportives, culturelles et académiques exceptionnelles.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-6">
                            <motion.button
                                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-black text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 flex items-center space-x-2 group cursor-pointer relative overflow-hidden"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Send className="w-4 h-4" />
                                <span>Rejoindre l&#39;Aventure</span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
                                />
                            </motion.button>

                            <motion.button
                                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                                className="px-6 py-3 border-2 border-cyan-400/50 text-cyan-300 rounded-xl font-semibold hover:bg-cyan-400/10 transition-all duration-300 flex items-center space-x-2 cursor-pointer"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Send className="w-4 h-4" />
                                <span>Nous Contacter</span>
                            </motion.button>
                        </div>


                    </motion.div>

                    {/* Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 animate-pulse"></span>
                            Navigation
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <motion.li
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <a
                                        href={link.href}
                                        className="text-gray-300 hover:text-cyan-300 transition-all duration-300 flex items-center space-x-3 group py-2 cursor-pointer"
                                    >
                                        <span className="text-lg transform group-hover:scale-110 transition-transform">
                                            {link.icon}
                                        </span>
                                        <span className="group-hover:translate-x-1 transition-transform">
                                            {link.name}
                                        </span>
                                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                            <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></span>
                            Contact
                        </h3>
                        <div className="space-y-4">
                            <motion.div
                                className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300 group cursor-pointer"
                                whileHover={{ x: 5 }}
                            >
                                <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center group-hover:bg-cyan-500/30 transition-colors">
                                    <MapPin className="text-cyan-400 w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-white text-sm font-medium">ENSPD, Campus 3</p>
                                    <p className="text-gray-400 text-xs">Douala, Cameroun</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:border-blue-400/30 transition-all duration-300 group cursor-pointer"
                                whileHover={{ x: 5 }}
                            >
                                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                                    <Mail className="text-blue-400 w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-white text-sm font-medium">Email</p>
                                    <p className="text-gray-400 text-xs">contact@blackfriday-enspd.com</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:border-green-400/30 transition-all duration-300 group cursor-pointer"
                                whileHover={{ x: 5 }}
                            >
                                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors">
                                    <Phone className="text-green-400 w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-white text-sm font-medium">Téléphone</p>
                                    <p className="text-gray-400 text-xs">+237 620 73 20 26</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="border-t border-cyan-500/20 pt-8"
                >
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <motion.p
                            className="text-gray-400 flex items-center space-x-2"
                            whileHover={{ scale: 1.02 }}
                        >
                            <span>© {currentYear} Black Friday ENSPD. Tous droits réservés.</span>
                            <Heart className="w-4 h-4 text-cyan-400 fill-current animate-pulse" />
                        </motion.p>

                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                            <motion.a
                                href="#"
                                className="hover:text-cyan-300 transition-colors cursor-pointer"
                                whileHover={{ y: -1 }}
                            >
                                Politique de confidentialité
                            </motion.a>
                            <motion.a
                                href="#"
                                className="hover:text-cyan-300 transition-colors cursor-pointer"
                                whileHover={{ y: -1 }}
                            >
                                Conditions d&#39;utilisation
                            </motion.a>
                            <motion.a
                                href="#"
                                className="hover:text-cyan-300 transition-colors cursor-pointer"
                                whileHover={{ y: -1 }}
                            >
                                Mentions légales
                            </motion.a>
                        </div>
                    </div>

                    {/* Made with love */}
                    <motion.div
                        className="text-center mt-6"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-gray-500 text-sm flex items-center justify-center space-x-2">
                            <span>Conçu avec</span>
                            <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" />
                            <span>par l&#39;équipe Black Friday ENSPD</span>
                        </p>
                    </motion.div>
                </motion.div>
            </div>

            {/* Floating Particles - Version déterministe */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                        style={{
                            left: `${particle.left}%`,
                            top: `${particle.top}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: particle.duration,
                            repeat: Infinity,
                            delay: particle.delay,
                        }}
                    />
                ))}
            </div>
        </footer>
    );
}