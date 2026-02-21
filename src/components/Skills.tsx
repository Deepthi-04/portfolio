"use client";

import { motion } from "framer-motion";
import { resumeData } from "@/data/resume";

export default function Skills() {
    return (
        <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                        Technical Skills
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        Technologies and tools I work with.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-4">
                    {resumeData.skills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                            className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 cursor-default"
                        >
                            {skill}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
