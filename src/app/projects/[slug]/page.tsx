import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FiGithub, FiExternalLink, FiArrowLeft } from 'react-icons/fi';

// Generate static params for all projects
export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="max-w-4xl mx-auto py-12">
            <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
            >
                <FiArrowLeft /> Volver a Proyectos
            </Link>

            <div className="glass rounded-3xl p-8 md:p-12 overflow-hidden relative">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />

                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                    <div>
                        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                            {project.title}
                        </h1>
                        <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <span key={tag} className="px-3 py-1 text-sm rounded-full bg-white/10 text-blue-200">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-4">
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 glass rounded-full hover:bg-white/20 transition-colors text-xl"
                                title="Ver código en GitHub"
                            >
                                <FiGithub />
                            </a>
                        )}
                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 glass rounded-full hover:bg-white/20 transition-colors text-xl"
                                title="Ver Demo en Vivo"
                            >
                                <FiExternalLink />
                            </a>
                        )}
                    </div>
                </div>

                <div className="prose prose-invert max-w-none">
                    <div className="whitespace-pre-line text-gray-300 leading-relaxed text-lg">
                        {project.longDescription}
                    </div>
                </div>

                {project.technologies && (
                    <div className="mt-12 pt-8 border-t border-white/10">
                        <h3 className="text-xl font-semibold mb-4">Tecnologías Utilizadas</h3>
                        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {project.technologies.map((tech) => (
                                <li key={tech} className="flex items-center gap-2 text-gray-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                    {tech}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}
