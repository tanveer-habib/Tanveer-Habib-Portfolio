import { Check } from "lucide-react";
import { whyWorkWithMe } from "@/lib/data";
import Image from "next/image";

const WhyWorkWithMe = () => {
  return (
    <section className="px-10 py-15 md:py-22 border-b border-border bg-bg">
      <div className="">
        <p className="section-eyebrow mb-3 max-md:text-center">~/why-me</p>
        <h2 className="font-display max-md:text-center text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-ink">
          Why work with me?
        </h2>

        <p className="mb-5 mt-2 sm:text-lg leading-relaxed max-md:text-center md:max-w-5xl text-muted">I focus on building solutions that are practical, reliable, and easy to use. I care about writing clean, maintainable code, understanding the problem before building the solution, and continuously learning better ways to work. Whether it's a complete application or a focused feature, I bring a hands-on mindset, attention to detail, and commitment to delivering quality work.
        </p>
      </div>

      <div className="mt-14 max-w-content mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-12">
        <Image src="/images/whyWorkWithUs.png" alt="whyWorkWithUs Image" loading="eager" width={300} height={300} className="mx-auto object-cover" />

        <ul className="space-y-5">
          {whyWorkWithMe.map((item) => (
            <li key={item.title} className="flex items-center gap-4 pb-2 border-b border-border">
              <span className="mt-1 flex-none rounded-full bg-accent-soft p-1.5 text-accent">
                <Check size={14} />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default WhyWorkWithMe;