'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Clock, User, Download, ExternalLink } from 'lucide-react';

export default function EventModal({ event, isOpen, onClose }) {
    const handleDownload = () => {
        // Simulation de téléchargement PDF
        const content = `
      Événement: ${event.title}
      Description: ${event.fullDescription}
      Date: ${event.date}
      Heure: ${event.time}
      Lieu: ${event.location}
      Contact: ${event.contact}
      Conditions: ${event.conditions}
    `;

        const blob = new Blob([content], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${event.title.replace(/\s+/g, '_')}_details.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    // Numéro WhatsApp
    const whatsappNumber = "237696786907"; // remplace par ton numéro
    const whatsappMessage = encodeURIComponent("Blacklist : je veux participer !"); // message à envoyer


    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >

                <motion.div
                    className="bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="relative p-6 border-b border-gray-700">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="text-3xl">{event.icon}</div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">{event.title}</h2>
                                    <span className="text-electric-blue font-semibold">{event.category}</span>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-lg"
                            >
                                <X size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6">
                        {/* Description */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-3">Description</h3>
                            <p className="text-gray-300 leading-relaxed">{event.fullDescription}</p>
                        </div>

                        {/* Informations détaillées */}
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
                                <Calendar className="text-electric-blue" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Date</p>
                                    <p className="text-white font-medium">{event.date}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
                                <Clock className="text-electric-blue" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Heure</p>
                                    <p className="text-white font-medium">{event.time}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
                                <MapPin className="text-electric-blue" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Lieu</p>
                                    <p className="text-white font-medium">{event.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
                                <User className="text-electric-blue" size={20} />
                                <div>
                                    <p className="text-sm text-gray-400">Contact</p>
                                    <p className="text-white font-medium">{event.contact}</p>
                                </div>
                            </div>
                        </div>

                        {/* Conditions */}
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-3">Conditions de participation</h3>
                            <p className="text-gray-300">{event.conditions}</p>
                        </div>

                        {/* Règles */}
                        {event.rules && (
                            <div>
                                <h3 className="text-lg font-semibold text-white mb-3">Règles du jeu</h3>
                                <p className="text-gray-300">{event.rules}</p>
                            </div>
                        )}
                    </div>

                    {/* Footer avec actions */}
                    <div className="p-6 border-t border-gray-700 flex flex-col sm:flex-row gap-3">
                        <motion.button
                            onClick={handleDownload}
                            className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-electric-blue text-white rounded-lg hover:bg-blue-600 transition-colors"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Download size={20} />
                            <span>Télécharger les infos (PDF)</span>
                        </motion.button>
                        <motion.a
                            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                            className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 border border-electric-blue text-electric-blue rounded-lg hover:bg-electric-blue/10 transition-colors"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <ExternalLink size={20} />
                            <span>Participer</span>
                        </motion.a>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}