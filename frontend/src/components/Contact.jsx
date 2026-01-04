import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, message } = formState;

        const subject = encodeURIComponent(`Portfolio Message from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=kalerakesh804@gmail.com&su=${subject}&body=${body}`;

        window.open(gmailUrl, '_blank');

        setFormState({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="py-20 relative bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-gray-500 font-medium tracking-wider uppercase text-sm">Get in Touch</span>
                    <h2 className="text-4xl font-bold mt-2 mb-4 text-gray-900">Contact Me</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="bg-gray-100/80 p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300">
                            <h3 className="text-2xl font-bold mb-6 text-gray-900">Let's build something amazing together</h3>
                            <p className="text-gray-600 mb-8">
                                I'm currently available for freelance projects and open to full-time opportunities.
                                If you have a project that needs some creative touch, let's chat.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 text-gray-700">
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-gray-100 text-accent shadow-sm transition-transform hover:scale-110">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email</p>
                                        <p className="font-medium">kalerakesh804@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-gray-700">
                                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-gray-100 text-accent shadow-sm transition-transform hover:scale-110">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Location</p>
                                        <p className="font-medium">Hyderabad, Telangana</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        onSubmit={handleSubmit}
                        className="space-y-6 bg-gray-100/80 p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 backdrop-blur-sm"
                    >
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Name</label>
                            <input
                                type="text"
                                value={formState.name}
                                onChange={e => setFormState({ ...formState, name: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 text-gray-900 focus:outline-none focus:border-accent transition-colors"
                                placeholder="Rakesh"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Email</label>
                            <input
                                type="email"
                                value={formState.email}
                                onChange={e => setFormState({ ...formState, email: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 text-gray-900 focus:outline-none focus:border-accent transition-colors"
                                placeholder="rakesh@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">Message</label>
                            <textarea
                                rows="4"
                                value={formState.message}
                                onChange={e => setFormState({ ...formState, message: e.target.value })}
                                className="w-full px-4 py-3 rounded-lg bg-white border border-gray-200 text-gray-900 focus:outline-none focus:border-accent transition-colors resize-none"
                                placeholder="Tell me about your project..."
                            ></textarea>
                        </div>

                        <button type="submit" className="w-full py-4 bg-accent text-white font-bold rounded-lg hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/20">
                            Send Message <Send size={18} />
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
