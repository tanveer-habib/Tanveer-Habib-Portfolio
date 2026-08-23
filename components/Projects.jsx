import ProjectCard from "./ProjectCard.jsx";
import { Suspense } from "react";
import ProjectCardSkeleton from "./ProjectCardSkeleton.jsx";

const Projects = async () => {
  return (
    <section id="projects" className="px-6 py-20 md:py-28 border-b border-border">
      <div className="max-w-content mx-auto">
        <p className="section-eyebrow mb-3 max-md:text-center">~/projects</p>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-ink max-md:text-center md:max-w-2xl">
          Full-stack applications, built end to end.
        </h2>
        <p className="mb-5 mt-2 sm:text-lg leading-relaxed max-md:text-center md:max-w-5xl text-muted">
          From responsive interfaces to secure APIs, databases, authentication, payments, and deployment, I build complete web applications that solve real-world problems. Each project reflects hands-on experience with modern technologies and a focus on creating reliable, user-friendly solutions.
        </p>

        <div className="mt-14 grid md:grid-cols-2 gap-8">
          <Suspense fallback={<ProjectCardSkeleton />}>
            <ProjectCard />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default Projects;