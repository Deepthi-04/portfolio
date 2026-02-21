"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-white dark:bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-6">
                            Get in Touch
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
                            I'm always open to discussing new projects, creative ideas for
                            opportunities to be part of your visions.
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
                                    <Mail size={24} />
                                </div>
                                <div className="text-left">
                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                        Email
                                    </div>
                                    <a
                                        href={`mailto:${resumeData.personalInfo.email}`}
                                        className="font-medium text-gray-900 dark:text-white hover:text-blue-600 transition-colors"
                                    >
                                        {resumeData.personalInfo.email}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400">
                                    <MapPin size={24} />
                                </div>
                                <div className="text-left">
                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                        Location
                                    </div>
                                    <div className="font-medium text-gray-900 dark:text-white">
                                        {resumeData.personalInfo.location}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label
                                            htmlFor="name"
                                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 text-left mb-1"
                                        >
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm font-medium text-gray-700 dark:text-gray-300 text-left mb-1"
                                        >
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 text-left mb-1"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={4}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-black focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="Tell me about your project..."
                                    />
                                </div>
                                <button
                                    type="button"
                                    className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
