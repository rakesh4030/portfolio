import React from 'react';
import { motion } from 'framer-motion';
import { Database, Layout, Server, Brain, Code } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Programming",
            icon: <Code className="text-pink-400" />,
            skills: ["C", "Java", "Python"]
        },
        {
            title: "Frontend",
            icon: <Layout className="text-sky-400" />,
            skills: ["React", "HTML", "CSS", "JavaScript"]
        },
        {
            title: "Backend",
            icon: <Server className="text-green-400" />,
            skills: ["Node JS", "Express JS", "Rest API"]
        },
        {
            title: "Databases",
            icon: <Database className="text-yellow-400" />,
            skills: ["MongoDB", "MySQL", "Oracle"]
        }
    ];

    return (
        <section id="skills" className="py-20 relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -translate-y-1/2 -z-10"></div>

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-gray-500 font-medium tracking-wider uppercase text-sm">Expertise</span>
                    <h2 className="text-4xl font-bold mt-2 mb-4 text-gray-900">Technical Skills</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 bg-gray-100/80 border border-gray-200 rounded-2xl hover:bg-white transition-all hover:shadow-2xl shadow-sm group"
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 shadow-sm transition-transform group-hover:scale-110">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-white rounded-full text-sm text-gray-600 border border-gray-100 hover:border-accent/30 hover:text-accent transition-colors cursor-default shadow-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
