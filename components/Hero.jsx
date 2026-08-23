import Image from "next/image";
import { ArrowRight, FolderGit2, } from "lucide-react";
import { profile, socialIcons } from "@/lib/data";


const Hero = () => {
  return (
    <section id="home" className="relative grid-fade pt-32 pb-20 md:pt-40 md:pb-28 px-6 border-b border-border">
      <div className="max-w-content mx-auto w-full grid md:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div className="animate-fade-up">
          <p className="section-eyebrow mb-5 max-md:text-center">
            ~/{profile.since.toLowerCase().replace(/\s+/g, "-")}
            <span className="inline-block w-1.5 h-[1em] bg-accent ml-1 align-middle animate-blink" />
          </p>

          <h1 className="font-display max-md:text-center text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-ink">
            <p>Hi, I<span className="font-body ">&apos;</span>m</p>
            {profile.name}
          </h1>

          <p className="mt-4 font-display text-lg sm:text-xl text-accent max-md:text-center">
            {profile.title} <span className="text-faint">|</span> {profile.subtitle}
          </p>

          <p className="my-5 sm:text-lg leading-relaxed max-md:text-center md:max-w-xl text-muted">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center max-md:justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-bg hover:bg-accent-dim transition-colors"
            >
              Get In Touch
              <ArrowRight size={16} />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <FolderGit2 size={16} />
              View Projects
            </a>
          </div>

          <div className="w-max max-md:mx-auto mt-3 flex gap-3">
            {socialIcons.map((item) => {
              const Icon = item.icon
              return (
                <a key={item.label} href={item.href} aria-label={item.label} className="flex items-center justify-center rounded-lg border border-gray-500 bg-surface p-1.5 text-faint transition-all hover:border-accent hover:bg-surface2 hover:text-accent">
                  <Icon className="size-3 sm:size-4.5" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="relative mx-auto md:mx-0 animate-fade-up [animation-delay:120ms]">
          <div className="absolute -inset-3 rounded-2xl bg-accent-soft blur-2xl opacity-60" aria-hidden="true" />
          <div className="group relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl border border-border px-5">
            <Image
              src={profile.heroImage}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 768px) 320px, 256px"
              className="object-cover rounded-2xl"
            />
            <div className="absolute -bottom-4 left-[50%] w-max -translate-x-[50%] animate-bounce hover:animate-none rounded-lg border border-gray-600 bg-surface px-3 py-2 text-xs font-mono text-muted shadow-lg shadow-black/40 select-none group-hover:-translate-y-1 transition-all duration-300">
              status: <span className="text-accent">open_to_work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;