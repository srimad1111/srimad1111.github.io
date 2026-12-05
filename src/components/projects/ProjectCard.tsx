import { ArrowUpRight, Github, Play } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { ProjectItem } from '../../data/projects';
import { resolveAssetUrl } from '../../utils/assets';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const resolvedGithubHref = project.githubUrl || PROFILE.githubUrl;
  const coverSrc = resolveAssetUrl(project.coverImage);
  const videoSrc = resolveAssetUrl(project.videoUrl);

  return (
    <article className="hover-lift pressable group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#3B82F6]/50 dark:border-[#262626] dark:bg-[#0A0A0A] dark:hover:border-[#60A5FA]/50">
      {coverSrc ? (
        <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E5] bg-[#F7F7F7] dark:border-[#262626] dark:bg-[#141414]">
          <img
            src={coverSrc}
            alt={project.coverImageAlt ?? project.title}
            loading="lazy"
            className="card-image-zoom h-full w-full object-cover"
          />
        </div>
      ) : videoSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E5E5] bg-[#0A0A0A] dark:border-[#262626]">
          <video
            src={`${videoSrc}#t=0.5`}
            muted
            playsInline
            preload="metadata"
            aria-label={`${project.title} video preview`}
            className="card-image-zoom pointer-events-none h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0A0A0A]/20 transition-colors duration-200 group-hover:bg-[#0A0A0A]/10"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#0A0A0A]/75 text-[#FFFFFF] backdrop-blur-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
          </div>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular-nums font-mono text-xs font-medium text-[#3B82F6] dark:text-[#60A5FA]">
              {project.number}
            </span>
            {project.isFlagship && (
              <span className="rounded-full border border-[#3B82F6]/30 px-2 py-0.5 font-mono text-[10px] font-medium text-[#3B82F6] dark:border-[#60A5FA]/30 dark:text-[#60A5FA]">
                {project.flagshipLabel ?? 'Flagship'}
              </span>
            )}
            {project.videoUrl && (
              <span className="rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2 py-0.5 font-mono text-[10px] font-medium text-[#737373] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3]">
                Video Demo
              </span>
            )}
          </div>

          <a
            href={resolvedGithubHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              project.githubIsPlaceholder
                ? `${project.title} GitHub placeholder link`
                : `Open ${project.title} on GitHub`
            }
            title={
              project.githubIsPlaceholder
                ? 'Editable placeholder — set specific repository URL in src/data/projects.ts'
                : `Open ${project.title} on GitHub`
            }
            className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] text-[#737373] transition-colors duration-150 hover:border-[#3B82F6]/60 hover:text-[#171717] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3] dark:hover:border-[#60A5FA]/60 dark:hover:text-[#F5F5F5]"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="mt-4 block w-full text-left focus-visible:outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[#3B82F6] dark:focus-visible:after:ring-[#60A5FA]"
        >
          <h3 className="font-display text-lg font-bold tracking-tight text-[#171717] transition-colors duration-150 group-hover:text-[#3B82F6] dark:text-[#F5F5F5] dark:group-hover:text-[#60A5FA] sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
            {project.categoryLabel}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-[#E5E5E5] pt-3 dark:border-[#262626]">
            <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
              Click to view details
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#737373] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3B82F6] dark:text-[#A3A3A3] dark:group-hover:text-[#60A5FA]" />
          </div>
        </button>
      </div>
    </article>
  );
}
