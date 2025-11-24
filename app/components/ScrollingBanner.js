'use client';
import { motion } from 'framer-motion';
import React from 'react';

export default function ProMarquee({
    text = 'BLACK LIST',
    emoji = '🖤',
    duration = 15,
    baseClassName = 'bg-black/200',
}) {
    const fullMessage = `${text} ${emoji} • `;
    const duplicatedMessage = fullMessage.repeat(25);

    const marqueeVariants = {
        animate: {
            x: ['0%', '-100%'],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration,
                    ease: 'linear',
                },
            },
        },
    };

    // 👉 Texte 100% blanc
    const whiteTextStyle = {
        color: '#ffffff',
    };

    // 👉 Emoji noir 🖤
    const blackHeartStyle = {
        color: 'white', // tu peux mettre black si tu veux un vrai noir
        transform: 'translateY(-2px)'
    };

    const renderContent = (content) => {
        const parts = content.split(emoji);

        return parts.map((part, index) => (
            <React.Fragment key={index}>
                {/* Texte normal blanc */}
                <span className="flex-shrink-0" style={whiteTextStyle}>
                    {part}
                </span>

                {/* Emoji */}
                {index < parts.length - 1 && (
                    <span className="flex-shrink-0 inline-block align-top" style={blackHeartStyle}>
                        {emoji}
                    </span>
                )}
            </React.Fragment>
        ));
    };

    return (
        <div
            className={`relative w-full overflow-hidden backdrop-blur-md py-4 ${baseClassName}`}
        >
            {/* Fade Left */}
            <div
                className={`absolute top-0 left-0 w-40 h-full z-10 bg-gradient-to-r ${baseClassName.replace('/80', '/100')} to-transparent pointer-events-none blur-lg`}
            />

            {/* Fade Right */}
            <div
                className={`absolute top-0 right-0 w-40 h-full z-10 bg-gradient-to-l ${baseClassName.replace('/80', '/100')} to-transparent pointer-events-none blur-lg`}
            />

            <motion.div
                className="whitespace-nowrap flex text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-wider uppercase items-center text-white"
                variants={marqueeVariants}
                animate="animate"
            >
                {/* Première bande */}
                <motion.span
                    className="flex-shrink-0 flex items-center"
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%'] }}
                    transition={{
                        repeat: Infinity,
                        repeatType: 'loop',
                        duration: duration * 2.5,
                        ease: 'linear',
                    }}
                >
                    {renderContent(duplicatedMessage)}
                </motion.span>

                {/* Deuxième bande */}
                <span className="flex-shrink-0 flex items-center">
                    {renderContent(duplicatedMessage)}
                </span>
            </motion.div>
        </div>
    );
}
