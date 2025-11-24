'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar, Handshake } from 'lucide-react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { name: 'Accueil', href: '#home' },
        { name: 'Événements', href: '#events' },
        { name: 'À Propos', href: '#about' },
        { name: 'Galerie', href: '#gallery' },
        { name: 'FAQ', href: '#faq' },
    ];

    // Numéro WhatsApp
    const whatsappNumber = "237620732026"; // remplace par ton numéro
    const whatsappMessage = encodeURIComponent("Blacklist : je veux participer !"); // message à envoyer

    return (
        <motion.header
            className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
                ? 'bg-black/80 backdrop-blur-xl border-b border-gray-800/50'
                : 'bg-transparent'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo avec effet 3D */}
                    <motion.div
                        className="flex items-center space-x-3 group"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <motion.div
                            className="relative"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-cyan-400 rounded-xl flex items-center justify-center shadow-2xl shadow-electric-blue/30">
                                <Calendar className="text-blue-500" size={24} />
                            </div>
                            <motion.div
                                className="absolute -inset-1 bg-gradient-to-br from-electric-blue to-cyan-400 rounded-xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-300"
                                animate={{ rotate: [0, 180, 360] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            />
                        </motion.div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-white leading-tight">
                                Black Friday
                            </span>
                            <span className="text-electric-blue font-semibold text-sm leading-tight">
                                ENSPD
                            </span>
                        </div>
                    </motion.div>

                    {/* Navigation Desktop avec effet holographique */}
                    <nav className="hidden md:flex items-center space-x-1 bg-gray-900/50 backdrop-blur-md rounded-2xl p-1 border border-gray-700/50">
                        {menuItems.map((item, index) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                className="relative px-6 py-3 text-gray-300 hover:text-white transition-colors duration-300 rounded-xl group"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <span className="relative z-10">{item.name}</span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-electric-blue/20 to-cyan-400/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    layoutId="activeNav"
                                />
                                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-electric-blue to-cyan-400 group-hover:w-4/5 transition-all duration-300" />
                            </motion.a>
                        ))}
                    </nav>

                    {/* Bouton CTA Desktop avec effet néon */}
                    <motion.a
                        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-electric-blue to-cyan-400 text-white rounded-xl hover:shadow-2xl hover:shadow-electric-blue/40 transition-all duration-300 relative overflow-hidden group"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Handshake size={16} />
                        <span className="font-semibold">Participer</span>
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                        />
                    </motion.a>



                    {/* Menu Mobile */}
                    <motion.button
                        className="md:hidden text-white p-2 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700/50"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </motion.button>
                </div>

                {/* Menu Mobile avec animation 3D */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-gray-800/50"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                        >
                            <div className="py-4 space-y-2 px-4">
                                {menuItems.map((item, index) => (
                                    <motion.a
                                        key={item.name}
                                        href={item.href}
                                        className="block px-4 py-4 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-all duration-300 border border-transparent hover:border-electric-blue/30 backdrop-blur-sm"
                                        onClick={() => setIsMenuOpen(false)}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ x: 10 }}
                                    >
                                        {item.name}
                                    </motion.a>
                                ))}
                                <motion.a
                                    href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full mt-4 px-6 py-4 bg-gradient-to-r from-electric-blue to-cyan-400 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-electric-blue/40 transition-all duration-300 flex justify-center"
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Participer
                                </motion.a>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    );
}