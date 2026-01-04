import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';

const Hero = () => {
    const [text, setText] = React.useState('');
    const [isDeleting, setIsDeleting] = React.useState(false);
    const [loopNum, setLoopNum] = React.useState(0);
    const [typingSpeed, setTypingSpeed] = React.useState(150);

    const profession = "eb developer";

    React.useEffect(() => {
        const handleTyping = () => {
            const fullText = profession;

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 80 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, typingSpeed]);

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-primary">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.05),transparent_50%)]"></div>
                <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/50 border border-blue-100 text-blue-600 text-sm mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Available for Hire
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold font-sans tracking-tight mb-6 text-gray-900 leading-tight">
                        hello..! Im <span className="text-blue-600">Rakesh</span> <br />
                        and Am a <br />
                        <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                            W{text}
                            <span className="absolute -right-1 top-0 bottom-0 w-[2px] bg-blue-600 animate-pulse ml-1 opacity-70"></span>
                        </span>
                    </h1>

                    <p className="text-gray-600 text-lg mb-8 max-w-lg leading-relaxed">
                        I'm a Full Stack & AI Developer specializing in building exceptional digital experiences.
                        I merge robust engineering with intelligent systems.
                    </p>

                    <div className="flex gap-4">
                        <a href="#projects" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                            View Work <ArrowRight size={20} />
                        </a>
                        <a href="#contact" className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200/50">
                            Contact Me
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="relative rounded-2xl bg-[#0b0e14] border border-white/5 p-6 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -rotate-2 hover:rotate-0 transition-all duration-700 group">
                        {/* Glow effect */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-fuchsia-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>

                        <div className="relative">
                            <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-[0_0_10px_rgba(255,95,86,0.3)]"></div>
                                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-[0_0_10px_rgba(255,189,46,0.3)]"></div>
                                    <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-[0_0_10px_rgba(39,201,63,0.3)]"></div>
                                </div>
                                <div className="text-gray-500 text-xs font-mono tracking-widest flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                                    DEVELOPER.JS
                                </div>
                            </div>

                            <div className="font-mono text-[13px] md:text-sm space-y-2.5 leading-relaxed">
                                <div><span className="text-fuchsia-400">const</span> <span className="text-sky-300">developer</span> <span className="text-slate-400">=</span> <span className="text-amber-300">{"{"}</span></div>
                                <div className="pl-4"><span className="text-sky-400">name</span><span className="text-slate-400">:</span> <span className="text-emerald-400">"Rakesh"</span><span className="text-slate-400">,</span></div>
                                <div className="pl-4"><span className="text-sky-400">skills</span><span className="text-slate-400">:</span> <span className="text-slate-400">[</span><span className="text-emerald-400">"MERN"</span><span className="text-slate-400">,</span> <span className="text-emerald-400">"AI"</span><span className="text-slate-400">,</span> <span className="text-emerald-400">"Python"</span><span className="text-slate-400">]</span><span className="text-slate-400">,</span></div>
                                <div className="pl-4"><span className="text-sky-400">hardWorker</span><span className="text-slate-400">:</span> <span className="text-orange-400">true</span><span className="text-slate-400">,</span></div>
                                <div className="pl-4"><span className="text-fuchsia-400">solveProblem</span><span className="text-slate-400">:</span> <span className="text-sky-300">function</span><span className="text-slate-400">()</span> <span className="text-amber-300">{"{"}</span></div>
                                <div className="pl-8 text-slate-500 italic">// Loading next big thing...</div>
                                <div className="pl-4"><span className="text-amber-300">{"}"}</span></div>
                                <div><span className="text-amber-300">{"}"}</span><span className="text-slate-400">;</span></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
