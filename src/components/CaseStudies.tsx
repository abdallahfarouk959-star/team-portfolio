import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { caseStudies, type CaseStudy } from '../data/projects';
import { useReveal } from './useReveal';
import { useSnapCarousel } from './useSnapCarousel';

function ProjectRow({
  project,
  index,
  onOpenGallery,
}: {
  project: CaseStudy;
  index: number;
  onOpenGallery: (project: CaseStudy) => void;
}) {
  const { title, arabicLabel, stack, stats } = project;
  const isCopyLeft = index === 1;
  const galleryCount = project.gallery && project.gallery.length > 1 ? project.gallery.length : 0;
  const preview = (
    <div className="bg-[#121215] border border-[#27272A] rounded-2xl overflow-hidden aspect-video">
      <img
        src={project.cover}
        alt={`${title} preview`}
        loading="lazy"
        decoding="async"
        onLoad={() => ScrollTrigger.refresh(true)}
        className="w-full h-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.015]"
      />
    </div>
  );

  return (
    <article
      data-reveal
      className="grid grid-cols-1 gap-6 border-t border-[#27272A] py-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20 items-center"
    >
      <div className={`min-w-0 ${isCopyLeft ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7'}`}>
        {galleryCount ? (
          <button
            type="button"
            onClick={() => onOpenGallery(project)}
            aria-label={`Open ${title} gallery`}
            className="block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {preview}
          </button>
        ) : preview}
      </div>

      <div className={`min-w-0 ${isCopyLeft ? 'lg:col-span-5 lg:order-1' : 'lg:col-span-5'}`}>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-[#A1A1AA]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-xs text-[#A1A1AA]">{project.category}</span>
          <span className="shrink-0 rounded-full border border-[#27272A] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]">
            {project.language}
          </span>
        </div>

        <h3 className="flex flex-wrap items-baseline gap-3 text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
          {title}
          {arabicLabel && (
            <span dir="rtl" lang="ar" className="text-xl text-[#A1A1AA]">
              {arabicLabel}
            </span>
          )}
        </h3>
        <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">{project.description}</p>

        {stats ? (
          <dl className="mt-6 grid grid-cols-3 gap-2 border-y border-[#27272A] py-5">
            {stats.map(({ value, label }) => (
              <div key={label} className="min-w-0">
                <dd className="whitespace-nowrap tabular-nums text-base font-semibold text-[#FAFAFA] sm:text-lg xl:text-xl">{value}</dd>
                <dt className="mt-1 text-[10px] leading-4 text-[#A1A1AA] sm:text-xs sm:leading-5">{label}</dt>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="mt-5 space-y-2 text-sm leading-6 text-[#A1A1AA]">
            {project.highlights.slice(0, 3).map(item => (
              <li key={item} className="flex items-baseline gap-2">
                <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-[#A1A1AA]" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] text-[#A1A1AA]">
          {stack.map(tech => (
            <span key={tech} className="rounded-full border border-[#27272A] px-2.5 py-1">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={'Open ' + title + ' live demo'}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-[#09090B] hover:bg-[#E4E4E7] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto"
          >
            Live Demo
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          {galleryCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenGallery(project)}
              className="min-h-12 w-full rounded-lg border border-[#27272A] px-4 text-sm font-medium text-[#FAFAFA] hover:bg-[#27272A] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto"
            >
              View Gallery ({galleryCount})
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function MobileProjectSlide({
  project,
  index,
  active,
  onOpenGallery,
}: {
  project: CaseStudy;
  index: number;
  active: boolean;
  onOpenGallery: (project: CaseStudy) => void;
}) {
  const galleryCount = project.gallery && project.gallery.length > 1 ? project.gallery.length : 0;

  return (
    <article
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${caseStudies.length}: ${project.title}`}
      className={`flex h-full w-[88vw] max-w-[400px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border bg-[#121215] transition-[transform,scale,opacity,border-color] duration-300 motion-reduce:transition-none ${
        active ? 'scale-100 border-white/25 opacity-100' : 'scale-[0.97] border-[#27272A] opacity-75'
      }`}
    >
      <div className="aspect-video overflow-hidden bg-[#09090B]">
        <img
          src={project.cover}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          onLoad={() => ScrollTrigger.refresh(true)}
          className="h-full w-full object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex min-w-0 items-center gap-2 text-[10px] text-[#A1A1AA] sm:text-xs">
          <span className="shrink-0 font-mono">{String(index + 1).padStart(2, '0')}</span>
          <span className="min-w-0 flex-1 truncate">{project.category}</span>
          <span className="shrink-0 rounded-full border border-[#27272A] px-2 py-1 font-mono text-[10px]">
            {project.language}
          </span>
        </div>

        <h3 className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-2xl font-bold text-[#FAFAFA]">
          {project.title}
          {project.arabicLabel && (
            <span dir="rtl" lang="ar" className="text-lg text-[#A1A1AA]">
              {project.arabicLabel}
            </span>
          )}
        </h3>
        <p className="mt-2 text-xs leading-5 text-[#A1A1AA] sm:text-sm sm:leading-6">
          {project.description}
        </p>

        {project.stats && (
          <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-[#27272A] py-3">
            {project.stats.map(({ value, label }) => (
              <div key={label} className="min-w-0">
                <dd className="whitespace-nowrap tabular-nums text-sm font-semibold text-[#FAFAFA] sm:text-base">
                  {value}
                </dd>
                <dt className="mt-1 text-[9px] leading-3 text-[#A1A1AA] sm:text-[10px] sm:leading-4">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-[#A1A1AA]">
          {project.stack.slice(0, 6).map(technology => (
            <span key={technology} className="rounded-full border border-[#27272A] px-2 py-1">
              {technology}
            </span>
          ))}
        </div>

        <details className="mt-2 text-xs text-[#A1A1AA]">
          <summary className="flex min-h-12 cursor-pointer items-center font-medium text-[#FAFAFA] active:scale-[0.99]">
            Highlights
          </summary>
          <ul className="space-y-1 pb-2 leading-5">
            {project.highlights.slice(0, 3).map(highlight => (
              <li key={highlight} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-[#A1A1AA]" />
                {highlight}
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-auto flex flex-col gap-2 pt-3">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-[#09090B] transition-[transform,scale,color,background-color] hover:bg-[#E4E4E7] active:scale-[0.97]"
          >
            Live Demo
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          {galleryCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenGallery(project)}
              className="min-h-12 rounded-lg border border-[#27272A] text-sm font-medium text-[#FAFAFA] hover:bg-[#27272A] active:scale-[0.97]"
            >
              View Gallery ({galleryCount})
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CaseStudies() {
  const section = useReveal();
  const dialog = useRef<HTMLDialogElement>(null);
  const [galleryProject, setGalleryProject] = useState<CaseStudy | null>(null);
  const { track, activeIndex, scrollToIndex } = useSnapCarousel(caseStudies.length);

  useEffect(() => {
    if (galleryProject && !dialog.current?.open) dialog.current?.showModal();
    if (!galleryProject && dialog.current?.open) dialog.current.close();
  }, [galleryProject]);

  useEffect(() => {
    const settle = () => ScrollTrigger.refresh(true);
    const frame = requestAnimationFrame(settle);
    window.addEventListener('load', settle);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('load', settle);
    };
  }, []);

  return (
    <section ref={section} id="projects" className="scroll-mt-16 bg-transparent px-4 py-20 sm:scroll-mt-20 sm:px-6 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 data-reveal className="mb-4 text-4xl font-bold md:text-5xl">Selected Projects</h2>
        <div className="hidden lg:block">
          {caseStudies.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              onOpenGallery={setGalleryProject}
            />
          ))}
        </div>

        <div className="lg:hidden">
          <div aria-label="Choose a project" className="mb-4 flex gap-2 overflow-x-auto scrollbar-none">
            {caseStudies.map((project, index) => (
              <button
                key={project.id}
                type="button"
                aria-current={activeIndex === index ? 'true' : undefined}
                aria-controls={`project-slide-${project.id}`}
                onClick={() => scrollToIndex(index)}
                className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border px-3 text-xs font-medium transition-colors active:scale-[0.97] ${
                  activeIndex === index
                    ? 'border-white bg-white text-[#09090B]'
                    : 'border-[#27272A] bg-[#121215] text-[#A1A1AA]'
                }`}
              >
                {String(index + 1).padStart(2, '0')} {project.id === 'egypt-holiday-aswan' ? 'EHA' : project.title}
              </button>
            ))}
          </div>

          <div
            ref={track}
            role="region"
            aria-label="Projects"
            aria-roledescription="carousel"
            data-lenis-prevent-horizontal
            className="scrollbar-none -mx-4 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-[6vw] pb-2 [touch-action:pan-x_pan-y] sm:-mx-6"
          >
            {caseStudies.map((project, index) => (
              <div id={`project-slide-${project.id}`} key={project.id} className="flex">
                <MobileProjectSlide
                  project={project}
                  index={index}
                  active={activeIndex === index}
                  onOpenGallery={setGalleryProject}
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-center gap-1">
            {caseStudies.map((project, index) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Go to ${project.title}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                onClick={() => scrollToIndex(index)}
                className="flex size-11 items-center justify-center active:scale-[0.97]"
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 rounded-full transition-all ${
                    activeIndex === index ? 'w-4 bg-white' : 'w-1.5 bg-[#52525B]'
                  }`}
                />
              </button>
            ))}
            <span className="ml-2 min-w-[4.5rem] font-mono text-xs tabular-nums text-[#A1A1AA]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(caseStudies.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setGalleryProject(null)}
        aria-label={galleryProject ? `${galleryProject.title} gallery` : 'Project gallery'}
        data-lenis-prevent
        className="m-auto max-h-[90dvh] max-w-5xl overflow-y-auto rounded-2xl border border-[#27272A] bg-[#121215] p-4 text-[#FAFAFA] backdrop:bg-black/80"
      >
        {galleryProject && galleryProject.gallery && (
          <div>
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-bold">{galleryProject.title}</h3>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="min-h-12 rounded-md border border-[#27272A] px-3 text-sm text-[#A1A1AA] hover:text-[#FAFAFA] active:scale-[0.97]"
              >
                Close
              </button>
            </div>
            <div className="grid gap-3">
              {galleryProject.gallery.map((image, imageIndex) => (
                <img
                  key={image}
                  src={image}
                  alt={`${galleryProject.title} screenshot ${imageIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => ScrollTrigger.refresh(true)}
                  className="w-full rounded-xl border border-[#27272A] object-contain"
                />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
