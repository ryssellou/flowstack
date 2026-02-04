'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Features', href: '#features' },
        { name: 'Process', href: '#process' },
        { name: 'Access', href: '#waitlist' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
                isScrolled
                    ? 'py-4'
                    : 'py-8'
            )}
        >
            <div className="container mx-auto px-6">
                <div className={cn(
                    "max-w-5xl mx-auto transition-all duration-500 rounded-full border flex items-center justify-between px-6 py-3",
                    isScrolled
                        ? "bg-slate-900/80 backdrop-blur-xl border-white/10 shadow-2xl"
                        : "bg-transparent border-transparent"
                )}>
                    <a href="#" className="flex items-center space-x-2 group">
                        <Command className="w-6 h-6 text-primary group-hover:rotate-180 transition-transform duration-500" />
                        <span className="font-black tracking-tighter text-xl">FLOWSTACK</span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-10">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-bold uppercase tracking-widest text-muted hover:text-white transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#waitlist"
                            className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-accent transition-all shadow-lg shadow-primary/20"
                        >
                            Get Started
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-full left-0 right-0 p-6 mt-2"
                    >
                        <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 space-y-6 shadow-2xl">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="block text-2xl font-bold tracking-tight text-white hover:text-primary transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="pt-6 border-t border-white/5">
                                <a
                                    href="#waitlist"
                                    className="block w-full bg-primary text-white text-center py-5 rounded-2xl font-bold text-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Get Started
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
