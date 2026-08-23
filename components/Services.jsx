import { services } from "@/lib/data";

const Services = () => {
  return (
    <section id="services" className="px-6 py-20 md:py-28 border-b border-border">
      <div className="max-w-content mx-auto">
        <p className="section-eyebrow mb-3 max-md:text-center">~/services</p>
        <h2 className="font-display max-md:text-center text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-ink md:max-w-2xl">
          How I can help.
        </h2>
        <p className="mb-5 mt-2 sm:text-lg leading-relaxed max-md:text-center md:max-w-5xl text-muted">
          For freelance clients and collaborators scoped, practical work I can deliver end to end.
        </p>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="group rounded-xl max-md:text-center border border-border p-6 hover:border-accent/50 hover:bg-surface transition-colors"
            >
              <div className="w-max max-md:mx-auto rounded-lg bg-accent/20 p-2 transition-colors group-hover:bg-accent/40">
                <service.icon className="size-6 text-accent" />
              </div>
              <h3 className="mt-3 pt-2.5 border-t border-border font-display text-lg font-semibold text-ink">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;