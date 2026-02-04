'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    Zap,
    Shield,
    Code2,
    Layers,
    Cpu,
    Globe
} from 'lucide-react';

const features = [
    {
        title: 'Neural Engine',
        description: 'Self-correcting pipelines that learn from your codebase patterns.',
        icon: Cpu,
        className: 'md:col-span-2 md:row-span-2 bg-gradient-to-br from-primary/10 to-accent/5',
    },
    {
        title: 'Quantum Auth',
        description: 'Post-quantum encryption for every single API request.',
        icon: Shield,
        className: 'md:col-span-1 md:row-span-1',
    },
    {
        title: 'Edge Runtime',
        description: 'Global execution with zero-ms latency overhead.',
        icon: Globe,
        className: 'md:col-span-1 md:row-span-1',
    },
    {
        title: 'Code Synthesis',
        description: 'Write logic in plain English, we generate the TypeScript.',
        icon: Code2,
        className: 'md:col-span-1 md:row-span-2',
    },
    {
        title: 'Live Sync',
        description: 'Real-time observability into every step of your flow.',
        icon: Zap,
        className: 'md:col-span-1 md:row-span-1',
    },
];

export const Features = () => {
    return (
        <section id="features" className="py-32 relative">
            <div className="container mx-auto px-6">
                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
                    >
                        The new standard <br />
                        <span className="text-muted">for automation.</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[200px]">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`bento-card flex flex-col justify-between ${feature.className}`}
                        >
                            <div className="bg-white/5 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
                                <feature.icon className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 tracking-tight">{feature.title}</h3>
                                <p className="text-muted text-sm leading-relaxed max-w-[200px]">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
