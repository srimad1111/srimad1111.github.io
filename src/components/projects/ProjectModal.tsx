import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { ProjectItem } from '../../data/projects';
import { resolveAssetUrl } from '../../utils/assets';
import { ProjectPreview } from './ProjectPreviews';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const MODAL_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [demoHintVisible, setDemoHintVisible] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setDemoHintVisible(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    // Move focus to close button on open
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  const resolvedGithubHref = project ? project.githubUrl || PROFILE.githubUrl : PROFILE.githubUrl;
  const resolvedVideoUrl = resolveAssetUrl(project?.videoUrl);
  const resolvedCoverUrl = resolveAssetUrl(project?.coverImage);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-modal-title-${project.id}`}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: MODAL_EASE }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#0A0A0A]/60 backdrop-blur-sm dark:bg-[#000000]/75"
          />

          {/* Centered Modal Panel */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
            }
            transition={{ duration: 0.22, ease: MODAL_EASE }}
            style={{ transformOrigin: 'center' }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] p-6 shadow-2xl dark:border-[#262626] dark:bg-[#0A0A0A] sm:p-8 lg:p-10"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-5 dark:border-[#262626]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="tabular-nums font-mono text-xs font-medium text-[#3B82F6] dark:text-[#60A5FA]">
                    {project.number}
                  </span>
                  <span className="h-3 w-px bg-[#E5E5E5] dark:bg-[#262626]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#737373] dark:text-[#A3A3A3]">
                    {project.categoryLabel}
                  </span>
                  {project.isFlagship && (
                    <span className="rounded-full border border-[#3B82F6]/30 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#3B82F6] dark:border-[#60A5FA]/30 dark:text-[#60A5FA]">
                      {project.flagshipLabel ?? 'Flagship Project'}
                    </span>
                  )}
                </div>

                <h3
                  id={`project-modal-title-${project.id}`}
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[#171717] dark:text-[#F5F5F5] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="pressable inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] text-[#171717] hover:border-[#3B82F6]/50 hover:text-[#3B82F6] dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/50 dark:hover:text-[#60A5FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left: Description, Features & Stack */}
              <div className="space-y-6 lg:col-span-6">
                <p className="max-w-[65ch] text-sm leading-relaxed text-[#737373] dark:text-[#A3A3A3] sm:text-[0.95rem]">
                  {project.description}
                </p>

                {project.metricsDisclaimer && (
                  <p className="font-mono text-[11px] leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
                    * {project.metricsDisclaimer}
                  </p>
                )}

                <div className="border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#171717] dark:text-[#F5F5F5]">
                    Key Features
                  </p>
                  <ul className="space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3]"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6] dark:bg-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Stack */}
                <div className="border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
                  <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[#171717] dark:text-[#F5F5F5]">
                    Technology Stack
                  </p>
                  {project.groupedTechStack ? (
                    <div className="space-y-1.5">
                      {project.groupedTechStack.map((group) => (
                        <p
                          key={group.group}
                          className="font-mono text-[11px] leading-relaxed text-[#737373] dark:text-[#A3A3A3]"
                        >
                          <span className="font-medium text-[#171717] dark:text-[#F5F5F5]">
                            {group.group}:
                          </span>{' '}
                          {group.items.join(' · ')}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className="font-mono text-[11px] leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
                      {project.techStack.join(' · ')}
                    </p>
                  )}
                </div>
              </div>

              {/* Right: Demo Video, Cover Photo & Interactive Visual Preview */}
              <div className="space-y-4 lg:col-span-6">
                {resolvedVideoUrl && (
                  <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#0A0A0A] dark:border-[#262626]">
                    <video
                      src={resolvedVideoUrl}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="aspect-video w-full object-contain"
                    >
                      Your browser does not support embedded demo video playback.
                    </video>
                  </div>
                )}
                {resolvedCoverUrl && (
                  <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7] dark:border-[#262626] dark:bg-[#141414]">
                    <img
                      src={resolvedCoverUrl}
                      alt={project.coverImageAlt ?? project.title}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                )}
                <ProjectPreview previewId={project.previewId} />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 space-y-2 border-t border-[#E5E5E5] pt-5 dark:border-[#262626]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={resolvedGithubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={
                      project.githubIsPlaceholder
                        ? 'Editable placeholder — set specific repository URL in src/data/projects.ts'
                        : `Open ${project.title} on GitHub`
                    }
                    className="pressable inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#171717] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#3B82F6] dark:bg-[#F5F5F5] dark:text-[#0A0A0A] dark:hover:bg-[#60A5FA]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>
                      {project.githubIsPlaceholder ? 'GitHub (Placeholder)' : 'View on GitHub'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {project.liveDemoEnabled &&
                    (project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pressable inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-4 py-2 text-xs font-medium text-[#171717] hover:border-[#3B82F6]/60 dark:border-[#262626] dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#60A5FA]/60"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDemoHintVisible((prev) => !prev)}
                        aria-expanded={demoHintVisible}
                        className="pressable inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E5E5E5] bg-[#F7F7F7] px-4 py-2 text-xs font-medium text-[#737373] hover:border-[#3B82F6]/60 hover:text-[#171717] dark:border-[#262626] dark:bg-[#141414] dark:text-[#A3A3A3] dark:hover:border-[#60A5FA]/60 dark:hover:text-[#F5F5F5]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="pressable text-xs font-medium text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]"
                >
                  Close (Esc)
                </button>
              </div>

              {demoHintVisible && !project.liveDemoUrl && (
                <p className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                  Set <code className="text-[#171717] dark:text-[#F5F5F5]">liveDemoUrl</code> in{' '}
                  <code className="text-[#171717] dark:text-[#F5F5F5]">src/data/projects.ts</code> when deployed.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
