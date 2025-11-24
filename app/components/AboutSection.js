'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Target, Users, Trophy, Star, Rocket, Send, Unplug, ChartNetwork } from 'lucide-react';
import { useRef } from 'react';

export default function AboutSection() {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { damping: 30, stiffness: 300 });
    const mouseYSpring = useSpring(y, { damping: 30, stiffness: 300 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / rect.width - 0.5;
        const yPct = mouseY / rect.height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const stats = [
        { icon: Target, value: '11', label: 'Événements Uniques', color: 'from-cyan-400 to-blue-500' },
        { icon: Users, value: '500+', label: 'Participants Attendus', color: 'from-blue-500 to-purple-500' },
        { icon: Trophy, value: '24h', label: 'Non-stop Competition', color: 'from-purple-500 to-pink-500' },
        { icon: Star, value: '100%', label: 'Expérience Étudiante', color: 'from-cyan-500 to-blue-600' },
    ];

    const features = [
        {
            icon: Rocket,
            title: "Innovation & Créativité",
            description: "Un espace où l'innovation rencontre la tradition académique"
        },
        {
            icon: ChartNetwork,
            title: "Excellence Compétitive",
            description: "Défiez vos limites et repoussez les frontières du possible"
        },
        {
            icon: Unplug,
            title: "Connections Durables",
            description: "Créez des liens qui transforment votre parcours universitaire"
        }
    ];

    // Numéro WhatsApp
    const whatsappNumber = "237620732026"; // remplace par ton numéro
    const whatsappMessage = encodeURIComponent("Blacklist : je veux Rejoindre l'Aventure !"); // message à envoyer


    return (
        <section
            id="about"
            ref={ref}
            onMouseMove={handleMouseMove}
            className="py-20 relative overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-purple-900"
        >
            {/* Background animé */}
            <div className="absolute inset-0">
                <motion.div
                    className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* En-tête bleu amélioré */}
                <motion.div
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                    }}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-20"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="inline-block mb-6"
                    >
                        <div className="relative">
                            <motion.div
                                className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full absolute -top-2 -right-2"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.7, 1, 0.7],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            />
                            <div className="text-6xl mb-4">🎯</div>
                        </div>
                    </motion.div>

                    <motion.h2
                        className="text-5xl md:text-7xl font-black text-white mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        À Propos du{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                            Black Friday
                        </span>
                    </motion.h2>

                    <motion.p
                        className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        Une expérience <span className="text-cyan-300 font-semibold">immersive</span> dédiée à la célébration
                        du talent, de la créativité et de l&#39;esprit compétitif des étudiants.
                    </motion.p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Contenu texte avec effets 3D */}
                    <motion.div
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="space-y-8"
                    >
                        {/* Mission */}
                        <motion.div
                            className="relative group cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

                            <div className="relative bg-slate-800/60 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50 group-hover:border-cyan-400/50 transition-all duration-300">
                                <h3 className="text-3xl font-bold text-white mb-6 flex items-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                        className="w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mr-4"
                                    />
                                    Notre Mission
                                </h3>
                                <p className="text-blue-100 leading-relaxed text-lg">
                                    Le Black Friday Universitaire transcende la simple journée d&#39;événements.
                                    C&#39;est un <span className="text-cyan-300 font-semibold">écosystème dynamique</span> où l&#39;innovation
                                    rencontre la tradition, où chaque étudiant devient le héros de sa propre aventure.
                                </p>
                            </div>
                        </motion.div>

                        {/* Pourquoi participer */}
                        <motion.div
                            className="relative group cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

                            <div className="relative bg-slate-800/60 backdrop-blur-md rounded-2xl p-8 border border-slate-700/50 group-hover:border-blue-400/50 transition-all duration-300">
                                <h3 className="text-3xl font-bold text-white mb-6 flex items-center">
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mr-4"
                                    />
                                    Pourquoi Participer ?
                                </h3>
                                <ul className="text-blue-100 space-y-4 text-lg">
                                    {[
                                        "🚀 Propulser votre talent sur une scène prestigieuse",
                                        "💫 Créer des connexions qui transforment votre parcours",
                                        "🏆 Défier vos limites et repousser les frontières",
                                        "🎯 Immortaliser des moments qui définissent une génération"
                                    ].map((item, index) => (
                                        <motion.li
                                            key={index}
                                            className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            whileHover={{ x: 10 }}
                                        >
                                            <motion.div
                                                whileHover={{ scale: 1.2, rotate: 180 }}
                                                transition={{ type: "spring", stiffness: 400 }}
                                                className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex-shrink-0"
                                            />
                                            <span>{item}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>

                        {/* Features supplémentaires */}
                        <div className="grid grid-cols-1 gap-4">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 border border-slate-700/30 hover:border-cyan-400/30 transition-all duration-300 cursor-pointer group"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 + index * 0.1 }}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                >
                                    <div className="flex items-center space-x-3">
                                        <motion.div
                                            whileHover={{ rotate: 360, scale: 1.1 }}
                                            transition={{ duration: 0.6 }}
                                            className="p-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg"
                                        >
                                            <feature.icon className="text-cyan-400 w-5 h-5" />
                                        </motion.div>
                                        <div>
                                            <h4 className="text-white font-semibold">{feature.title}</h4>
                                            <p className="text-blue-200 text-sm">{feature.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Statistiques avec effets 3D améliorés */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-2 gap-6"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                style={{
                                    rotateX,
                                    rotateY,
                                    transformStyle: "preserve-3d",
                                }}
                                className="relative group cursor-pointer"
                                whileHover={{
                                    scale: 1.05,
                                    y: -5,
                                    z: 50
                                }}
                                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.2,
                                    type: "spring",
                                    stiffness: 300
                                }}
                                viewport={{ once: true }}
                            >
                                {/* Effet de lumière */}
                                <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

                                <div
                                    style={{
                                        transform: "translateZ(30px)",
                                    }}
                                    className={`relative bg-gradient-to-br ${stat.color}/20 to-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 group-hover:border-cyan-400/50 transition-all duration-500 h-full flex flex-col items-center justify-center text-center`}
                                >
                                    {/* Icon animé */}
                                    <motion.div
                                        style={{
                                            transform: "translateZ(50px)",
                                        }}
                                        className="mb-4"
                                        whileHover={{
                                            scale: 1.2,
                                            rotate: 360
                                        }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <stat.icon className="mx-auto text-cyan-400 w-8 h-8 md:w-10 md:h-10" />
                                    </motion.div>

                                    {/* Valeur */}
                                    <motion.div
                                        style={{
                                            transform: "translateZ(40px)",
                                        }}
                                        className="text-3xl md:text-4xl font-black text-white mb-2 bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent"
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        {stat.value}
                                    </motion.div>

                                    {/* Label */}
                                    <motion.div
                                        style={{
                                            transform: "translateZ(20px)",
                                        }}
                                        className="text-blue-200 text-sm md:text-base font-medium"
                                    >
                                        {stat.label}
                                    </motion.div>

                                    {/* Effet de particules au survol */}
                                    <motion.div
                                        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/0 via-cyan-400/5 to-blue-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <motion.button
                        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                        className="px-8 py-4 bg-gradient-to-r from-black to-black text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 flex items-center space-x-3 mx-auto cursor-pointer group"
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Send className="w-5 h-5" />
                        <span>Rejoindre l&#39;Aventure</span>
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
                        />
                    </motion.button>
                </motion.div>
            </div>

            {/* Overlay de profondeur */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-purple-900/30 pointer-events-none" />
        </section>
    );
}