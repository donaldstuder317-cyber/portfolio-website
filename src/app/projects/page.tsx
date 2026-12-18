import type { Metadata } from 'next';
import Image from 'next/image';

import ScrollFrameBackdrop from '@/components/scroll-frames/backdrop';
import { ComingSoonPreview } from '@/components/ui/coming-soon-preview';
import { FlipText } from '@/components/ui/flip-text';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Projects — Donald Studer',
  description:
    'Full-stack projects by Donald Studer: BookWorm, FleetLog Mini, BoondockBase, and DayZero.',
};

const panel =
  'border-blue-slate bg-surface-base/85 rounded-2xl border shadow-none';

const eyebrow =
  'text-pale-slate text-xs font-semibold tracking-[0.28em] uppercase';

export default function ProjectsPage() {
  return (
    <main className='text-alabaster-grey relative min-h-screen bg-transparent'>
      <ScrollFrameBackdrop />

      <div className='text-readable relative z-10 mx-auto max-w-6xl space-y-16 px-4 pt-16 pb-20 md:px-8 xl:px-0'>
        <header>
          <p className={eyebrow}>Projects</p>
          <FlipText className='mt-3 text-4xl leading-tight font-black text-white sm:text-5xl xl:text-6xl'>
            Some of My Recent Work
          </FlipText>
          <p className='text-alabaster-grey mt-5 max-w-2xl text-lg'>
            Full-stack applications built around secure data ownership, reliable
            back ends, and clean interfaces.
          </p>
        </header>

        <div className='space-y-8'>
          {projects.map((project) => {
            const comingSoon = project.url === null;

            return (
              <article
                key={project.id}
                aria-labelledby={`project-${project.id}`}
                className='grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]'
              >
                <div className='flex flex-col gap-6 self-start'>
                  {project.gallery.length === 0 && (
                    <div className={`${panel} p-3`}>
                      <div className='border-blue-slate bg-surface-raised/85 rounded-xl border p-2'>
                        <div
                          className={`relative h-60 overflow-hidden rounded-lg bg-gradient-to-br ${project.accent}`}
                        >
                          <div className='text-alabaster-grey absolute top-4 left-4 z-10 text-[10px] font-semibold tracking-[0.25em] uppercase'>
                            {project.id}
                          </div>
                          <ComingSoonPreview />
                        </div>
                      </div>
                    </div>
                  )}

                  {project.gallery.map((shot, index) => {
                    const frame = (
                      <div
                        className={`relative h-60 overflow-hidden rounded-lg bg-gradient-to-br ${project.accent}`}
                      >
                        {index === 0 && (
                          <div className='text-alabaster-grey absolute top-4 left-4 z-10 text-[10px] font-semibold tracking-[0.25em] uppercase'>
                            {project.id}
                          </div>
                        )}
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          fill
                          sizes='(min-width: 1024px) 352px, 90vw'
                          className='object-cover object-top transition-transform duration-500 ease-out group-hover/shot:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/shot:scale-100'
                        />
                      </div>
                    );

                    return (
                      <div
                        key={shot.src}
                        className={`${panel} hover:border-pacific-cyan p-3 transition duration-300 ease-out motion-reduce:transition-none`}
                      >
                        <div className='border-blue-slate bg-surface-raised/85 rounded-xl border p-2'>
                          {project.url ? (
                            <a
                              href={project.url}
                              target='_blank'
                              rel='noreferrer'
                              aria-label={`Open ${project.fullName} (opens in a new tab): ${shot.alt}`}
                              className='group/shot focus-visible:outline-pacific-cyan block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2'
                            >
                              {frame}
                            </a>
                          ) : (
                            frame
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className={`${panel} p-6 md:p-8`}>
                  <div className='flex flex-wrap items-center justify-between gap-3'>
                    <h2
                      id={`project-${project.id}`}
                      className='text-2xl font-bold text-white sm:text-3xl'
                    >
                      {project.fullName}
                    </h2>
                    {comingSoon && (
                      <span className='border-pacific-cyan/60 text-alabaster-grey rounded-md border px-2.5 py-1 text-xs font-semibold'>
                        Coming Soon
                      </span>
                    )}
                  </div>

                  <p className='text-pale-slate mt-5 text-base leading-7'>
                    {project.overview}
                  </p>

                  <p className='mt-6 font-bold text-white'>Core Concepts:</p>
                  <ul className='mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2'>
                    {project.coreConcepts.map((concept) => (
                      <li
                        key={concept}
                        className='text-alabaster-grey flex items-start gap-3 text-sm leading-6'
                      >
                        <span
                          aria-hidden='true'
                          className='bg-pacific-cyan mt-2 h-1.5 w-1.5 shrink-0 rounded-full'
                        />
                        {concept}
                      </li>
                    ))}
                  </ul>

                  {project.url && (
                    <a
                      href={project.url}
                      target='_blank'
                      rel='noreferrer'
                      className='border-pacific-cyan/60 bg-surface-base hover:border-pacific-cyan hover:bg-pacific-cyan/10 mt-6 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold text-white transition'
                    >
                      View Project <span>→</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
