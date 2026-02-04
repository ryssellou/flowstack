'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Sparkles } from 'lucide-react';

export const Hero = () => {
    return (
        <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
            <div className="glow-mesh" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mb-12"
                    >
                        <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
                                Engineered for the elite
                            </span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-5xl w-full"
                    >
                        <h1 className="text-5xl sm:text-7xl md:text-[9rem] font-black tracking-tighter leading-[0.85] mb-8 select-none break-words">
                            <span className="inline-block hover:skew-x-2 transition-transform duration-500">FLOW</span>
                            <br />
                            <span className="gradient-text">STACK</span>
                        </h1>
                    </motion.div>


                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl md:text-2xl text-muted max-w-2xl font-light leading-relaxed mb-16"
                    >
                        The autonomous orchestration engine for high-velocity engineering teams.
                        Automate the complex, so you can build the impossible.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center gap-8"
                    >
                        <a
                            href="#waitlist"
                            className="group relative px-12 py-5 bg-primary rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(99,102,241,0.4)]"
                        >
                            <div className="relative z-10 flex items-center space-x-3 text-white font-bold text-lg">
                                <span>Enter the Flow</span>
                                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[shimmer_2s_infinite_linear] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>

                        <div className="flex items-center space-x-4 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                            <Cpu className="w-6 h-6" />
                            <span className="text-sm font-mono tracking-widest uppercase">Kernel v4.0.2</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent" />
        </section>
    );
};
