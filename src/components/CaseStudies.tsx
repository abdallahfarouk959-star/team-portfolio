import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { caseStudies, type CaseStudy } from '../data/projects';
import { useReveal } from './useReveal';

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
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-[#09090B] hover:bg-[#E4E4E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto"
          >
            Live Demo
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
          {galleryCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenGallery(project)}
              className="min-h-11 w-full rounded-lg border border-[#27272A] px-4 text-sm font-medium text-[#FAFAFA] hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:w-auto"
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
        <div>
          {caseStudies.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              onOpenGallery={setGalleryProject}
            />
          ))}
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
                className="min-h-11 rounded-md border border-[#27272A] px-3 text-sm text-[#A1A1AA] hover:text-[#FAFAFA]"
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
