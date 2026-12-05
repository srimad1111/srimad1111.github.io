import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/experience';
import { SectionHeader } from './ui/SectionHeader';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-16 border-b border-[#E5E5E5] bg-[#FFFFFF] py-12 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Achievements." />

        <div className="grid gap-4">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E5E5E5] bg-[#F7F7F7]/60 p-5 sm:p-6 dark:border-[#262626] dark:bg-[#141414]/50"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <Award className="mt-1 h-4 w-4 shrink-0 text-[#3B82F6] dark:text-[#60A5FA]" />
                  <div>
                    <span className="tabular-nums font-mono text-[11px] uppercase tracking-wider text-[#3B82F6] dark:text-[#60A5FA]">
                      {item.event} · {item.year}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-[#171717] dark:text-[#F5F5F5] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 max-w-[65ch] text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3] sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>

                <span className="w-fit shrink-0 rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 font-mono text-xs font-medium text-[#171717] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#F5F5F5]">
                  Finalist
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
