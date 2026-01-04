import React, { useState } from 'react';
import { Menu, X, Code, Cpu, Mail, FolderGit2, Trophy, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'Projects', icon: <FolderGit2 size={18} />, href: '#projects' },
        { name: 'Skills', icon: <Code size={18} />, href: '#skills' },
        { name: 'Profiles', icon: <Trophy size={18} />, href: '#profiles' },
        { name: 'Contact', icon: <Mail size={18} />, href: '#contact' },
        { name: 'Resume', icon: <FileText size={18} />, href: '/resume', isLocal: true },
    ];

    return (
        <nav className="fixed w-full z-50 bg-blackCloud/95 backdrop-blur-xl border-b border-white/5 shadow-2xl transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="flex items-center group">
                        <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 group-hover:scale-110 transition-transform">
                            <Cpu className="h-6 w-6 text-red-500" />
                        </div>
                        <span className="ml-2 text-3xl font-bold font-handwriting text-white">
                            Rakesh<span className="text-accent">.</span>
                        </span>
                    </Link>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-2">
                            {navItems.map((item) => (
                                item.isLocal ? (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white/70 hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 group"
                                    >
                                        <span className="text-accent group-hover:text-accent transition-colors">{item.icon}</span>
                                        {item.name}
                                    </Link>
                                ) : (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white/70 hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 group"
                                    >
                                        <span className="text-accent group-hover:text-accent transition-colors">{item.icon}</span>
                                        {item.name}
                                    </a>
                                )
                            ))}
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="bg-red-500/10 p-2 rounded-lg text-red-500 border border-red-500/20"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="md:hidden bg-blackCloud/95 backdrop-blur-2xl border-b border-white/10"
                >
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {navItems.map((item) => (
                            item.isLocal ? (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium text-white/80 hover:text-white hover:bg-white/10 hover:scale-105 transition-all duration-300 group"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="text-accent group-hover:text-accent transition-colors">{item.icon}</span>
                                    {item.name}
                                </Link>
                            ) : (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-lg font-medium text-white/80 hover:text-white hover:bg-white/10 hover:scale-105 transition-all duration-300 group"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <span className="text-accent group-hover:text-accent transition-colors">{item.icon}</span>
                                    {item.name}
                                </a>
                            )
                        ))}
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
