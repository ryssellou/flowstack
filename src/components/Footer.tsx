import React from 'react';
import { Cpu, Github, Twitter, Linkedin, Command } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="py-20 border-t border-white/5 bg-slate-950">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 space-y-8 md:space-y-0">
                    <div>
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="bg-primary/20 p-2.5 rounded-xl border border-primary/30">
                                <Command className="w-6 h-6 text-primary" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter">FLOWSTACK</span>
                        </div>
                        <p className="text-muted max-w-sm text-lg font-light leading-relaxed">
                            Designed for the next decade of engineering excellence.
                        </p>
                    </div>

                    <div className="flex space-x-12">
                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-6">Social</h4>
                            <div className="flex flex-col space-y-4 font-medium">
                                <a href="#" className="hover:text-primary transition-colors flex items-center space-x-2">
                                    <Twitter className="w-4 h-4" />
                                    <span>X / Twitter</span>
                                </a>
                                <a href="#" className="hover:text-primary transition-colors flex items-center space-x-2">
                                    <Github className="w-4 h-4" />
                                    <span>GitHub</span>
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-6">Legal</h4>
                            <div className="flex flex-col space-y-4 font-medium text-muted">
                                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                                <a href="#" className="hover:text-white transition-colors">Terms</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs font-mono tracking-widest text-muted uppercase">
                    <p>© 2024 FLOWSTACK ENGINE. ALL RIGHTS RESERVED.</p>
                    <div className="flex space-x-8">
                        <span className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                            <span>Network Status: Optimal</span>
                        </span>
                        <span>Version: 4.0.2-Stable</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
