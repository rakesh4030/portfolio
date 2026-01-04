import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Code2 } from 'lucide-react';

import projectData from '../data/projects.json';

const Projects = () => {
    const [projects] = useState(projectData);
    const [loading] = useState(false);

    return (
        <section id="projects" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-gray-500 font-medium tracking-wider uppercase text-sm">Portfolio</span>
                    <h2 className="text-4xl font-bold mt-2 mb-4 text-gray-900">Featured Projects</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                {loading ? (
                    <div className="text-center text-gray-400">Loading projects...</div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project._id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative bg-gray-100/80 rounded-2xl overflow-hidden border border-gray-200 transition-all duration-500 hover:shadow-2xl hover:bg-white shadow-sm"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <div className="absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-all z-10"></div>
                                    <img
                                        src={project.imageUrl || 'https://via.placeholder.com/800x400'}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-accent transition-colors">{project.title}</h3>
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.description}</p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.techStack.map(tech => (
                                            <span key={tech} className="text-xs px-2 py-1 rounded-md bg-gray-50 text-gray-600 border border-gray-100">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <a href={project.repoLink} className="flex items-center gap-1 text-sm text-blue-500 hover:text-blue-400 hover:underline">
                                            <Github size={16} /> Code
                                        </a>
                                        <a href={project.demoLink} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-500 hover:underline">
                                            <ExternalLink size={16} /> Live Demo
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Projects;
