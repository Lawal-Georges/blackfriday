"use client";
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowUpRight, Clock, Trophy } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import ScrollingBanner from "./ScrollingBanner";

// ------------------ EventCard ------------------
function EventCard({ event, onCardClick, variant = 'default', index, }) {
    const ref = useRef(null);
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const mouseXSpring = useSpring(x, { damping: 30, stiffness: 300 });
    const mouseYSpring = useSpring(y, { damping: 30, stiffness: 300 });
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], isMobile ? ["2deg", "-2deg"] : ["4deg", "-4deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], isMobile ? ["-2deg", "2deg"] : ["-4deg", "4deg"]);

    const handleMouseMove = (e) => {
        if (isMobile || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / rect.width - 0.5;
        const yPct = mouseY / rect.height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const getVariantStyles = () => {
        const baseStyles = "relative bg-gradient-to-br from-slate-900/90 to-gray-900/95 backdrop-blur-lg border transition-all duration-500 h-full flex flex-col group cursor-pointer";
        const variants = {
            default: "rounded-2xl p-5 border-slate-600/40 hover:border-cyan-400/60 shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20",
            featured: "rounded-3xl p-6 border-cyan-500/40 hover:border-cyan-300/70 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 shadow-2xl hover:shadow-3xl hover:shadow-cyan-500/30",
            compact: "rounded-xl p-4 border-slate-600/30 hover:border-blue-400/50 shadow-lg"
        };
        return `${baseStyles} ${variants[variant]}`;
    };

    const getContentLayout = () => {
        switch (variant) {
            case 'featured':
                return (
                    <>
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.2 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-3xl"
                                >
                                    {event.icon}
                                </motion.div>
                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                                        {event.title}
                                    </h3>
                                    <span className="inline-block mt-1 px-3 py-1 text-xs bg-cyan-500/30 text-cyan-200 rounded-full border border-cyan-400/50">
                                        Événement Phare
                                    </span>
                                </div>
                            </div>
                            <motion.div
                                whileHover={{ rotate: 45, scale: 1.1 }}
                                transition={{ duration: 0.3 }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                                <Trophy className="text-cyan-400" size={20} />
                            </motion.div>
                        </div>

                        <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                            {event.description}
                        </p>

                        <div className="grid grid-cols-2 gap-3 mb-4">
                            <div className="flex items-center space-x-2 p-2 bg-white/10 rounded-lg">
                                <Calendar size={14} className="text-cyan-400" />
                                <span className="text-white text-sm">{event.date}</span>
                            </div>
                            <div className="flex items-center space-x-2 p-2 bg-white/10 rounded-lg">
                                <Clock size={14} className="text-cyan-400" />
                                <span className="text-white text-sm">{event.time}</span>
                            </div>
                            <div className="flex items-center space-x-2 p-2 bg-white/10 rounded-lg col-span-2">
                                <MapPin size={14} className="text-cyan-400" />
                                <span className="text-white text-sm truncate">{event.location}</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-auto">
                            <span className="px-3 py-1 text-xs bg-gradient-to-r from-cyan-500/40 to-blue-500/40 text-cyan-200 rounded-full border border-cyan-400/60">
                                {event.category}
                            </span>
                            <motion.div
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                                className="text-cyan-400 text-sm font-semibold flex items-center space-x-1"
                            >
                                <span>Découvrir</span>
                                <ArrowUpRight size={14} />
                            </motion.div>
                        </div>
                    </>
                );

            case 'compact':
                return (
                    <div className="flex items-start space-x-3">
                        <motion.div
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                            className="text-2xl flex-shrink-0"
                        >
                            {event.icon}
                        </motion.div>
                        <div className="flex-grow min-w-0">
                            <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">
                                {event.title}
                            </h3>
                            <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                                {event.description}
                            </p>
                            <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                                <div className="flex items-center space-x-1">
                                    <Calendar size={12} className="text-cyan-400" />
                                    <span>{event.date}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                    <Clock size={12} className="text-cyan-400" />
                                    <span>{event.time}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            default:
                return (
                    <>
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-3">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-2xl"
                                >
                                    {event.icon}
                                </motion.div>
                                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                                    {event.title}
                                </h3>
                            </div>
                            <motion.div
                                whileHover={{ rotate: 45, scale: 1.1 }}
                                transition={{ duration: 0.3 }}
                                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                            >
                                <ArrowUpRight className="text-cyan-400 w-4 h-4" />
                            </motion.div>
                        </div>

                        <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">
                            {event.description}
                        </p>

                        <div className="space-y-2 text-sm">
                            <div className="flex items-center space-x-2 p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                                <Calendar size={12} className="text-cyan-400 flex-shrink-0" />
                                <span className="text-gray-300 text-xs">{event.date}</span>
                            </div>
                            <div className="flex items-center space-x-2 p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                                <MapPin size={12} className="text-cyan-400 flex-shrink-0" />
                                <span className="text-gray-300 text-xs truncate">{event.location}</span>
                            </div>
                            <div className="flex items-center space-x-2 p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                                <Users size={12} className="text-cyan-400 flex-shrink-0" />
                                <span className="text-gray-300 text-xs">{event.category}</span>
                            </div>
                        </div>

                        <div className="mt-3">
                            <span className="inline-block px-2 py-1 text-xs bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 rounded-full border border-cyan-400/40">
                                {event.category}
                            </span>
                        </div>
                    </>
                );
        }
    };

    const getAnimationProps = () => {
        if (isMobile) {
            return {
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                transition: { duration: 0.4, delay: index * 0.1 }
            };
        }
        return {
            style: { rotateX, rotateY, transformStyle: "preserve-3d" },
            initial: { opacity: 0, y: 40, rotateX: 10 },
            whileInView: { opacity: 1, y: 0, rotateX: 0 },
            transition: { duration: 0.6, type: "spring", stiffness: 100, delay: index * 0.1 }
        };
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            {...getAnimationProps()}
            whileHover={!isMobile ? {
                scale: 1.02,
                y: -3,
                transition: { duration: 0.2 }
            } : {}}
            whileTap={{ scale: 0.98 }}
            onClick={() => onCardClick(event)}
            viewport={{ once: true, margin: "-50px" }}
            className="group perspective-1000"
        >
            {!isMobile && (
                <div className={`absolute -inset-3 bg-gradient-to-br from-cyan-400/15 to-blue-500/15 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 ${variant === 'featured' ? 'group-hover:scale-105' : 'group-hover:scale-102'
                    }`} />
            )}

            <div className={getVariantStyles()}>
                {getContentLayout()}

                {!isMobile && (
                    <>
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/0 via-cyan-400/5 to-blue-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </>
                )}
            </div>
        </motion.div>
    );
}

// ------------------ EventTimeline ------------------
export default function EventTimeline({ events, onCardClick }) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const getEventGroups = () => {
        if (isMobile) {
            return events.map((event, index) => ({
                events: [event],
                groupIndex: index,
                isMobile: true
            }));
        } else {
            const groups = [];
            let i = 0;
            while (i < events.length) {
                const groupSize = groups.length % 2 === 0 ? 2 : 3;
                const groupEvents = events.slice(i, i + groupSize);
                if (groupEvents.length > 0) {
                    groups.push({
                        events: groupEvents,
                        groupIndex: groups.length,
                        groupSize: groupSize,
                        isMobile: false
                    });
                }
                i += groupSize;
            }
            return groups;
        }
    };

    const eventGroups = getEventGroups();

    return (
        <div className="w-full">
            {/* BANNIÈRE EN HAUT */}
            <ScrollingBanner />

            <div className="relative max-w-7xl mx-auto px-4 py-8 md:py-16">
                {/* Ligne centrale desktop */}
                {!isMobile && (
                    <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-0.5 bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent">
                        {[...Array(6)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ y: ['0%', '100%'], opacity: [0, 1, 0] }}
                                transition={{ duration: 4, repeat: Infinity, delay: i * 0.7, ease: "linear" }}
                                className="absolute left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/30"
                            />
                        ))}
                    </div>
                )}

                <div className="space-y-8 md:space-y-16">
                    {eventGroups.map((group, groupIndex) => (
                        <div key={groupIndex} className="relative">
                            {/* Contenu des cartes */}
                            <div className={`${isMobile
                                ? 'space-y-4'
                                : group.groupSize === 3
                                    ? 'grid grid-cols-1 lg:grid-cols-3 gap-6'
                                    : 'grid grid-cols-1 md:grid-cols-2 gap-8'
                                }`}>
                                {group.events.map((event, eventIndex) => {
                                    const isFeatured = groupIndex % 4 === 0 && eventIndex === 0;
                                    let position = 'center';
                                    if (!isMobile && group.groupSize === 2) position = eventIndex === 0 ? 'left' : 'right';
                                    else if (!isMobile && group.groupSize === 3) position = eventIndex === 0 ? 'left' : eventIndex === 1 ? 'center' : 'right';
                                    return (
                                        <div key={eventIndex} className={`relative ${!isMobile
                                            ? position === 'left' ? 'md:pr-4 lg:pr-8' : position === 'right' ? 'md:pl-4 lg:pl-8' : ''
                                            : ''
                                            }`}
                                        >
                                            <EventCard
                                                event={event}
                                                onCardClick={onCardClick}
                                                variant={isFeatured ? 'featured' : group.groupSize === 3 ? 'compact' : 'default'}
                                                index={group.groupIndex * (group.groupSize || 1) + eventIndex}
                                                position={position}
                                                totalInRow={group.groupSize || 1}
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Points de début et fin */}
                <div className="flex justify-between items-center mt-12 md:mt-20 px-4">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="w-3 h-3 rounded-full bg-black border-2  shadow-lg shadow-black/30"
                    />
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-3 h-3 rounded-full bg-black border-2  shadow-lg shadow-black/30"
                    />
                </div>
            </div>

            {/* BANNIÈRE EN BAS */}
            <ScrollingBanner />
        </div>
    );
}
