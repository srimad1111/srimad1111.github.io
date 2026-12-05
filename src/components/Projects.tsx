import { useMemo, useState } from 'react';
import { PROJECT_FILTERS, ProjectFilterCategory, ProjectItem, PROJECTS } from '../data/projects';
import { SectionHeader } from './ui/SectionHeader';
import { ProjectCard } from './projects/ProjectCard';
import { ProjectModal } from './projects/ProjectModal';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filterCategories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-[#E5E5E5] bg-[#FFFFFF] py-14 dark:border-[#262626] dark:bg-[#0A0A0A] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E5] pb-5 dark:border-[#262626] lg:flex-row lg:items-end">
          <SectionHeader
            title="Things I've Built."
            subtitle="From intelligent AI systems to data-driven applications, here are some projects I've worked on."
            className="mb-0 md:mb-0"
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {PROJECT_FILTERS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`pressable relative min-h-[38px] px-2 py-1.5 text-xs font-medium tracking-wide transition-colors duration-150 ${
                    isSelected
                      ? 'text-[#171717] dark:text-[#F5F5F5]'
                      : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2 bottom-1 h-[1.5px] origin-left bg-[#3B82F6] transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] dark:bg-[#60A5FA] ${
                      isSelected ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div
            role="tabpanel"
            aria-label={`${activeFilter} projects`}
            className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-8 text-center dark:border-[#262626] dark:bg-[#0A0A0A]">
            <p className="text-sm text-[#737373] dark:text-[#A3A3A3]">
              No projects match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="pressable mt-3 text-xs font-medium text-[#3B82F6] hover:underline dark:text-[#60A5FA]"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
