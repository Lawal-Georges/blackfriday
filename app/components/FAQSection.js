'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "Comment s'inscrire aux événements ?",
            answer: "L'inscription se fait en ligne via notre plateforme. Cliquez sur 'Participer' sur la fiche de l'événement qui vous intéresse. Les inscriptions sont ouvertes jusqu'au 27 novembre."
        },
        {
            question: "Y a-t-il des frais de participation ?",
            answer: "Non, tous les événements du Black Friday Universitaire sont entièrement gratuits pour les étudiants régulièrement inscrits à ENSPD."
        },
        {
            question: "Puis-je participer à plusieurs événements ?",
            answer: "Oui, vous pouvez participer à plusieurs événements tant que les horaires ne se chevauchent pas. Nous recommandons de vérifier attentivement les plannings."
        },
        {
            question: "Quels sont les prix à gagner ?",
            answer: "Des trophées, médailles, bons d'achat et autres récompenses sont prévus pour les gagnants de chaque compétition. Les détails spécifiques sont disponibles sur les fiches de chaque événement."
        },
        {
            question: "Que faire en cas d'annulation ?",
            answer: "En cas de force majeure, les participants seront informés par email et SMS. Les événements annulés pourront être reportés à une date ultérieure."
        }
    ];

    return (
        <section id="faq" className="py-20 bg-black">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Questions <span className="text-electric-blue">Fréquentes</span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Trouvez rapidement les réponses à vos questions sur le déroulement
                        du Black Friday Universitaire.
                    </p>
                </motion.div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <button
                                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800 transition-colors"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="text-lg font-semibold text-white pr-4">
                                    {faq.question}
                                </span>
                                {openIndex === index ? (
                                    <ChevronUp className="text-electric-blue flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="text-gray-400 flex-shrink-0" />
                                )}
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-4">
                                            <p className="text-gray-300 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}