import { about } from "@/lib/data";

const About = () => {
  return (
    <section id="about" className="px-6 py-20 md:py-28 border-b border-border">
      <div className="max-w-content mx-auto grid md:grid-cols-[0.7fr_0.3fr] gap-12">
        <div>
          <p className="section-eyebrow mb-3 max-md:text-center">~/about</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-ink max-md:text-center md:max-w-2xl">
            More than just writing code.
          </h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="mb-5 mt-2 sm:text-lg leading-relaxed max-md:text-center text-muted">
              {p}
            </p>
          ))}
        </div>

        <div className="space-y-5">

          <dl className="mt-8">
            {about.stats.map((stat) => (
              <div key={stat.label} className="px-5 py-3.5 bg-muted/10 mb-4 rounded-md select-none hover:-translate-y-1 transition-transform max-md:text-center">
                <dt className="text-xs font-mono text-faint uppercase tracking-wide">{stat.label}</dt>
                <dd className="mt-1 font-display text-xl sm:text-2xl font-semibold text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;