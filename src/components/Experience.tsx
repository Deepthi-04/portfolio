"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                        Work Experience
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                        My professional journey and career highlights.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gray-200 dark:bg-gray-700" />

                    <div className="space-y-12">
                        {resumeData.experience.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Dot */}
                                <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900 z-10 mt-1.5 md:mt-0" />

                                <div className="md:w-1/2 md:px-8 pl-8">
                                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                        <div className="flex items-center justify-between mb-2">
                                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                                {job.role}
                                            </h3>
                                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                <Calendar size={14} className="mr-1" />
                                                {job.startDate} - {job.endDate}
                                            </div>
                                        </div>
                                        <div className="flex items-center text-blue-600 mb-4">
                                            <Briefcase size={16} className="mr-2" />
                                            {job.company}
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-300">
                                            {job.description}
                                        </p>
                                    </div>
                                </div>
                                <div className="md:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
