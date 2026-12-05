import { Brain, Cloud, Code2, Database, Layers, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/skills';
import { SectionHeader } from './ui/SectionHeader';

const ICON_MAP: Record<SkillCategory['iconName'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layers: Layers,
  brain: Brain,
  database: Database,
  cloud: Cloud,
  terminal: Terminal,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b border-[#E5E5E5] bg-[#F7F7F7]/50 py-14 dark:border-[#262626] dark:bg-[#141414]/30 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="My Technical Toolkit."
          subtitle="Core languages, machine learning frameworks, vector stores, and deployment tools I use to take AI systems from research to production."
        />

        <div className="grid grid-cols-1 border-t border-[#E5E5E5] dark:border-[#262626] md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <div
                key={category.id}
                className="border-b border-[#E5E5E5] py-5 dark:border-[#262626] md:odd:pr-6 md:even:border-l md:even:pl-6 lg:border-l lg:px-6 lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0"
              >
                <div className="mb-3 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#3B82F6] dark:text-[#60A5FA]" />
                  <h3 className="font-display text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#E5E5E5] bg-[#F7F7F7]/80 px-2.5 py-1 text-[11px] font-medium text-[#171717] transition-colors duration-150 hover:border-[#3B82F6]/50 dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
