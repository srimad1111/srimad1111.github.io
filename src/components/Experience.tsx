import { Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import { SectionHeader } from './ui/SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-[#E5E5E5] bg-[#F7F7F7]/50 py-14 dark:border-[#262626] dark:bg-[#141414]/30 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Professional Experience."
          subtitle="Applied research, model fine-tuning, and end-to-end predictive analytics in production-oriented environments."
        />

        <div className="relative border-t border-[#E5E5E5] dark:border-[#262626]">
          {EXPERIENCES.map((exp, index) => (
            <article
              key={exp.id}
              className={`grid gap-4 py-6 md:grid-cols-12 md:gap-8 ${
                index < EXPERIENCES.length - 1
                  ? 'border-b border-[#E5E5E5] dark:border-[#262626]'
                  : ''
              }`}
            >
              <div className="md:col-span-4">
                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#3B82F6] dark:bg-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#3B82F6] dark:text-[#60A5FA]">
                    {exp.company}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-lg font-bold text-[#171717] dark:text-[#F5F5F5] sm:text-xl">
                  {exp.position}
                </h3>

                <div className="tabular-nums mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#737373] dark:text-[#A3A3A3]">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <div className="md:col-span-8 md:border-l md:border-[#E5E5E5] md:pl-8 dark:md:border-[#262626]">
                <ul className="max-w-[65ch] space-y-2">
                  {exp.responsibilities.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#737373] dark:text-[#A3A3A3]"
                    >
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6] dark:bg-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                  {exp.tags.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
