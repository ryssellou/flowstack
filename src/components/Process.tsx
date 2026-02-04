'use client';

import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        number: '01',
        title: 'Connect',
        description: 'Hook into your existing development stack with over 100+ native integrations.'
    },
    {
        number: '02',
        title: 'Synthesize',
        description: 'Our AI engine analyzes your workflows and proposes optimized automation logic.'
    },
    {
        number: '03',
        title: 'Deploy',
        description: 'Push your autonomous pipelines to the edge with a single click or command.'
    }
];

export const Process = () => {
    return (
        <section id="process" className="py-32 bg-slate-950/50">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold tracking-tight mb-20"
                    >
                        A process refined for <br />
                        <span className="text-primary italic">unprecedented</span> speed.
                    </motion.h2>

                    <div className="space-y-24">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                className="flex flex-col md:flex-row gap-8 md:gap-24 items-start"
                            >
                                <span className="text-6xl md:text-8xl font-black text-white/5 select-none leading-none">
                                    {step.number}
                                </span>
                                <div className="pt-4 max-w-lg">
                                    <h3 className="text-2xl font-bold mb-4 tracking-tight">{step.title}</h3>
                                    <p className="text-muted text-lg font-light leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
