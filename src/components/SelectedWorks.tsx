import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

type FilterCategory = 'All' | 'UI/UX' | 'Game UI' | 'Graphics' | 'AI Video';

const FILTER_OPTIONS: FilterCategory[] = ['All', 'UI/UX', 'Game UI', 'Graphics', 'AI Video'];

export function SelectedWorks() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handlePlayVideo = (projectId: string) => {
    setPlayingVideoId(projectId);
    requestAnimationFrame(() => {
      const video = videoRef.current;
      if (video) {
        video.currentTime = 0;
        video.muted = false;
        void video.play();
      }
    });
  };

  const handleStopVideo = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    setPlayingVideoId(null);
  };

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="works"
      className="mx-auto max-w-[1280px] scroll-mt-16 px-5 py-10 sm:px-8 sm:py-12"
    >
      {/* Section Header & Interactive Filter Controls */}
      <div className="flex flex-col gap-4 border-b border-black/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#52524E]">
            04. Case Studies &amp; Visual Systems
          </p>
          <h2 className="font-display mt-1.5 text-[clamp(1.85rem,3.6vw,2.85rem)] font-black leading-[0.98] tracking-[-0.03em] text-[#111111]">
            SELECTED WORKS
          </h2>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-black/10 bg-[#E8E6DF] p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = filter === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  if (playingVideoId) handleStopVideo();
                  setFilter(option);
                }}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D2A] ${
                  isActive
                    ? 'bg-[#111111] text-white shadow-sm'
                    : 'text-[#4B4B47] hover:text-[#111111]'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Editorial Showcase Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => {
          const isVideoCard = Boolean(project.videoUrl);
          const isPlayingThisVideo = isVideoCard && playingVideoId === project.id;

          if (project.externalUrl) {
            return (
              <a
                key={project.id}
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border border-black/10 bg-[#F8F7F3] p-3.5 transition-colors duration-150 hover:border-black/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <div className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1A1A19]">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3.5 flex flex-1 flex-col justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#52524E]">
                      <span className="tabular-nums">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-display mt-1.5 text-lg font-black leading-snug tracking-tight text-[#111111]">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#3F3F3C]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-black/10 pt-3">
                    <span className="truncate text-[11px] font-medium text-[#52524E]">
                      {project.externalSublabel ?? project.client}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] transition-colors group-hover:text-[#1D4ED8] whitespace-nowrap shrink-0">
                      <span>{project.externalLabel ?? 'Open'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            );
          }

          return (
            <article
              key={project.id}
              className="group flex flex-col border border-black/10 bg-[#F8F7F3] p-3.5 transition-colors duration-150 hover:border-black/30"
            >
              {isVideoCard ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                  <video
                    ref={videoRef}
                    src={`${project.videoUrl}#t=0.001`}
                    preload="auto"
                    playsInline
                    controls={isPlayingThisVideo}
                    muted={!isPlayingThisVideo}
                    onEnded={handleStopVideo}
                    className={`h-full w-full ${
                      isPlayingThisVideo
                        ? 'object-contain bg-black'
                        : 'object-cover object-[50%_25%] transition-transform duration-300 group-hover:scale-[1.03]'
                    }`}
                  />
                  {!isPlayingThisVideo && (
                    <button
                      type="button"
                      onClick={() => handlePlayVideo(project.id)}
                      aria-label={`Play ${project.title}`}
                      className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors hover:bg-black/25 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white shadow-md backdrop-blur-xs transition-transform duration-150 group-hover:scale-110">
                        <Play className="ml-0.5 h-4 w-4 fill-white" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#1A1A19] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D2A]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="sr-only">Inspect {project.title}</span>
                </button>
              )}

              <div
                onClick={() => {
                  if (isVideoCard && !isPlayingThisVideo) {
                    handlePlayVideo(project.id);
                  }
                }}
                className={`mt-3.5 flex flex-1 flex-col justify-between gap-3 ${
                  isVideoCard && !isPlayingThisVideo ? 'cursor-pointer' : ''
                }`}
              >
                <div>
                  {/* Clean Unboxed Metadata with Typographic Separators */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#52524E]">
                    <span className="tabular-nums">0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="font-display mt-1.5 text-lg font-black leading-snug tracking-tight text-[#111111]">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#3F3F3C]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-black/10 pt-3">
                  <span className="truncate text-[11px] font-medium text-[#52524E]">
                    {project.client}
                  </span>

                  {isVideoCard ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isPlayingThisVideo) {
                          handleStopVideo();
                        } else {
                          handlePlayVideo(project.id);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlayingThisVideo ? (
                        <>
                          <span>Close Video</span>
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <span>Play Video</span>
                          <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] transition-colors hover:text-[#E11D2A] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#121211] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-white/65">
                <span>{activeProject.client}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeProject.year}</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:bg-white hover:text-black cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[4/3] max-h-[60vh] w-full bg-black">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8">
              <h3 id="lightbox-title" className="font-display text-2xl font-black tracking-tight sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {activeProject.summary}
              </p>
              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-white/65">
                Deliverables: {activeProject.deliverables.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
