import { skills } from "@/lib/data";
import Image from "next/image";

const Skills = () => {
  return (
    <section id="skills" className="px-6 py-20 md:py-28 border-b border-border">
      <div className="max-w-content mx-auto">
        <p className="section-eyebrow max-md:text-center mb-3">~/skills</p>
        <h2 className="font-display max-md:text-center text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-ink md:max-w-2xl ">
          The stack I build with.
        </h2>
        <p className="mb-5 mt-2 sm:text-lg leading-relaxed max-md:text-center md:max-w-5xl text-muted">I work across the full development stack, from building responsive interfaces to developing secure APIs, managing databases, implementing authentication and payments, and deploying production-ready applications. My toolkit is centered around modern technologies that help me build complete, scalable, and maintainable solutions.</p>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div key={group.category} className="rounded-xl border border-border bg-surface/50 px-2 py-4 md:p-6">
              <h3 className="font-mono max-md:text-center pb-4 border-b border-border text-xs uppercase tracking-wide text-accent">{group.category}</h3>
              <ul className="mt-4 flex flex-wrap max-md:justify-center gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-md border border-border bg-surface2 px-2.5 py-1 text-xs md:text-sm text-ink select-none hover:scale-105 transition-all duration-200">
                    <Image src={`/logos/${item}.png`} alt={`${item}_logo`} width={25} height={25} className=" mx-auto object-cover mb-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;