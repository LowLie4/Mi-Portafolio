'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Project } from '@/data/projects';
import { FiArrowRight } from 'react-icons/fi';

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <Link href={`/projects/${project.slug}`}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass glass-hover group relative rounded-2xl p-6 h-full flex flex-col transition-all duration-300 hover:-translate-y-1"
            >
                <div className="mb-4">
                    <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                            {project.title}
                        </h3>
                        <FiArrowRight className="text-gray-500 group-hover:text-blue-400 transition-colors transform group-hover:translate-x-1" />
                    </div>
                    <p className="text-gray-400 mt-2 text-sm line-clamp-2">
                        {project.description}
                    </p>
                </div>

                <div className="mt-auto pt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-1 text-xs font-medium rounded-md bg-white/5 text-gray-300 border border-white/5"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-purple-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
        </Link>
    );
}
