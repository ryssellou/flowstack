'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, Star } from 'lucide-react';

export const Waitlist = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus('loading');
        await new Promise(resolve => setTimeout(resolve, 2000));
        setStatus('success');
        setEmail('');

        setTimeout(() => setStatus('idle'), 4000);
    };

    return (
        <section id="waitlist" className="py-40 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="relative group">
                    {/* Decorative rings */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full -z-10 animate-[spin_60s_linear_infinite]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full -z-10 animate-[spin_40s_linear_infinite_reverse]" />

                    <div className="max-w-4xl mx-auto rounded-[3rem] p-1 md:p-[2px] bg-gradient-to-b from-white/20 to-transparent">
                        <div className="bg-slate-950 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-full bg-primary/5 blur-3xl -z-10" />

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                            >
                                <div className="flex justify-center space-x-1 mb-8">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                                    ))}
                                </div>

                                <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter">
                                    Request <span className="gradient-text">Access</span>
                                </h2>

                                <p className="text-xl text-muted mb-12 max-w-xl mx-auto font-light">
                                    Direct invitations only. Sign up for the waitlist to be reviewed for our next cohort of elite engineers.
                                </p>

                                <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
                                    <AnimatePresence mode="wait">
                                        {status === 'success' ? (
                                            <motion.div
                                                key="success"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="flex flex-col items-center py-4"
                                            >
                                                <CheckCircle2 className="w-12 h-12 text-primary mb-4" />
                                                <p className="font-bold text-xl">You're on the list.</p>
                                                <p className="text-muted text-sm">Welcome to the future of Flow.</p>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="form"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="flex flex-col sm:flex-row gap-3 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-sm"
                                            >
                                                <input
                                                    type="email"
                                                    placeholder="Your professional email"
                                                    required
                                                    className="flex-1 bg-transparent px-6 py-4 rounded-xl focus:outline-none font-medium placeholder:text-white/20"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    disabled={status !== 'idle'}
                                                />
                                                <button
                                                    type="submit"
                                                    disabled={status !== 'idle'}
                                                    className="bg-primary text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-accent transition-colors disabled:opacity-50"
                                                >
                                                    {status === 'loading' ? (
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                    ) : (
                                                        <span>Request Access</span>
                                                    )}
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
