import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import Project from "@/models/Project.js";
import connectDB from "@/lib/db.js";

const ProjectCard = async () => {
    await connectDB();
    const projects = await Project.find().sort({ createdAt: -1 }).lean();
    return (
        projects.map((project) => (
            <article
                key={String(project._id)}
                className="group rounded-xl p-1 border border-accent/10 bg-surface overflow-hidden hover:border-accent/70 transition-colors"
            >
                <div className="relative mx-auto overflow-hidden rounded-md">
                    <Image
                        src={project.image}
                        alt={`${project.name} preview screenshot`}
                        width={564}
                        height={270}
                        className="w-full h-full object-cover group-hover:scale-[1.02] mx-auto transition-transform duration-500"
                    />
                    <span className="absolute top-3 right-3 rounded-full bg-bg border border-border px-2.5 py-1 text-[11px] font-mono text-accent font-semibold">
                        {project.version}
                    </span>
                </div>

                <div className="py-2.5 px-4 mt-2 border-t border-border">
                    <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

                    <ul className="mt-4 space-y-1.5">
                        {project.highlights?.slice(0, 4).map((h) => (
                            <li key={h} className="text-sm text-muted flex gap-2">
                                <span className="text-accent">▸</span>
                                <span>{h}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                        {project.tech?.map((t) => (
                            <span key={t} className="rounded border border-gray-600 px-2 py-0.5 text-[11px] font-mono text-gray-500 select-none hover:scale-105 transition-all duration-200">
                                {t}
                            </span>
                        ))}
                    </div>

                    <div className="mt-6 flex items-center gap-4">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-white transition-colors border px-2 py-0.5 rounded-md"
                        >
                            Live Demo <ExternalLink size={14} />
                        </a>
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink transition-colors border px-2 py-0.5 rounded-md"
                        >
                            <GithubIcon size={14} /> Code
                        </a>
                    </div>
                </div>
            </article>
        ))
    )
}

export default ProjectCard;