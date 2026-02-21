"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Hero() {
    return (
        <section className="h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background gradient blob */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/30 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-400/30 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-xl md:text-2xl font-medium mb-4 text-gray-600 dark:text-gray-300">
                        Hello, I'm {resumeData.personalInfo.name}
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                        {resumeData.personalInfo.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
                        {resumeData.personalInfo.about}
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <a
                            href="#projects"
                            className="px-8 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                        >
                            View My Work <ArrowRight size={18} />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 rounded-full border border-gray-300 dark:border-gray-700 hover:border-gray-400 transition-colors"
                        >
                            Contact Me
                        </a>
                    </div>

                    <div className="mt-12 flex items-center justify-center gap-6">
                        <a
                            href={resumeData.personalInfo.social.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-black dark:hover:text-white transition-colors"
                        >
                            <Github size={24} />
                        </a>
                        <a
                            href={resumeData.personalInfo.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-blue-600 transition-colors"
                        >
                            <Linkedin size={24} />
                        </a>
                        <a
                            href={resumeData.personalInfo.social.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-blue-400 transition-colors"
                        >
                            <Twitter size={24} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
