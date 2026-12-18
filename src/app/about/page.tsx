import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import patch from '@/assets/1st-cavalry-patch.webp';
import {
  ClockIcon,
  PinIcon,
  ShieldCheckIcon,
  StarIcon,
} from '@/components/icons/about';
import {
  CredlyIcon,
  GithubIcon,
  LinkedinIcon,
} from '@/components/icons/social';
import ScrollFrameBackdrop from '@/components/scroll-frames/backdrop';
import { FlipText } from '@/components/ui/flip-text';
import {
  aboutBio,
  certifications,
  clearance,
  education,
  profileBadges,
  strengths,
} from '@/data/about';
import { links } from '@/data/links';

export const metadata: Metadata = {
  title: 'About — Donald Studer',
  description:
    'U.S. Army veteran with an active SECRET clearance and nine years in logistics, now building full-stack web applications.',
};

const badgeIcons = {
  clock: ClockIcon,
  star: StarIcon,
  pin: PinIcon,
} as const;

const panel =
  'border-blue-slate bg-surface-base/85 rounded-2xl border shadow-none';

const eyebrow =
  'text-pale-slate text-xs font-semibold tracking-[0.28em] uppercase';

const chip =
  'border-blue-slate bg-surface-raised/85 text-alabaster-grey rounded-md border px-2.5 py-1 text-xs font-medium';

const socialLink =
  'text-pale-slate hover:text-pacific-cyan focus-visible:outline-pacific-cyan inline-flex items-center gap-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-4';

export default function AboutPage() {
  return (
    <main className='text-alabaster-grey relative min-h-screen bg-transparent'>
      <ScrollFrameBackdrop />

      <div className='text-readable relative z-10 mx-auto max-w-6xl space-y-20 px-4 pt-16 pb-20 md:px-8 xl:px-0'>
        {/* Hero */}
        <header>
          <p className={eyebrow}>About Me</p>
          <FlipText className='mt-3 text-4xl leading-tight font-black text-white sm:text-5xl xl:text-6xl'>
            Built for Precision. Engineered for Impact.
          </FlipText>
          <ul className='text-alabaster-grey mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-lg'>
            <li>Junior Full-Stack Developer</li>
            <li
              aria-hidden='true'
              className='bg-pacific-cyan h-1.5 w-1.5 rounded-full'
            />
            <li>U.S. Army Veteran</li>
            <li
              aria-hidden='true'
              className='bg-pacific-cyan h-1.5 w-1.5 rounded-full'
            />
            <li>Active SECRET Clearance</li>
          </ul>
        </header>

        {/* Background & mission */}
        <section
          aria-labelledby='background-heading'
          className={`${panel} grid gap-10 p-6 md:p-10 lg:grid-cols-[0.8fr_1.2fr]`}
        >
          <div className='flex flex-col items-center justify-center gap-6'>
            <div className='relative flex items-center justify-center'>
              <div className='portrait-glow pointer-events-none absolute scale-75' />
              <div className='portrait-frame bg-surface-base relative h-[240px] w-[240px] overflow-hidden rounded-full'>
                <Image
                  src={patch}
                  alt='1st Cavalry Division patch, Fort Hood, Texas — The First Team'
                  fill
                  priority
                  sizes='240px'
                  className='object-cover'
                />
              </div>
            </div>
            <ul className='flex flex-col items-center gap-2'>
              {profileBadges.map(({ label, icon }) => {
                const Icon = badgeIcons[icon];
                return (
                  <li
                    key={label}
                    className='border-blue-slate bg-surface-raised/85 text-alabaster-grey flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium'
                  >
                    <Icon size={14} className='text-pacific-cyan' />
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <div className='flex flex-wrap items-center justify-between gap-3'>
              <h2
                id='background-heading'
                className='text-2xl font-bold text-white sm:text-3xl'
              >
                Background &amp; Mission
              </h2>
              <span className='border-pacific-cyan/60 text-alabaster-grey rounded-md border px-2.5 py-1 text-xs font-semibold'>
                Available Feb 2027
              </span>
            </div>
            <div className='text-pale-slate mt-5 space-y-4 text-base leading-7'>
              {aboutBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className='border-blue-slate/70 mt-6 flex flex-wrap items-center gap-2 border-t pt-5'>
              <span className='text-pale-slate mr-1 text-xs font-semibold tracking-[0.18em] uppercase'>
                COITB Certified:
              </span>
              {certifications.map((cert) => (
                <span key={cert} className={chip}>
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Security clearance */}
        <section aria-labelledby='clearance-heading'>
          <p className={`${eyebrow} mb-4`}>Security Clearance</p>
          <div
            className={`${panel} border-l-pacific-cyan flex flex-col gap-5 border-l-4 p-6 sm:flex-row sm:items-start md:p-8`}
          >
            <div className='border-blue-slate bg-surface-raised text-pacific-cyan flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border'>
              <ShieldCheckIcon size={28} />
            </div>
            <div>
              <span className='border-pacific-cyan/60 text-alabaster-grey inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.68rem] font-semibold tracking-[0.18em] uppercase'>
                <span
                  aria-hidden='true'
                  className='bg-pacific-cyan h-1.5 w-1.5 rounded-full'
                />
                Active Clearance
              </span>
              <h2
                id='clearance-heading'
                className='mt-3 text-xl font-bold text-white sm:text-2xl'
              >
                {clearance.title}
              </h2>
              <ul className='text-pale-slate mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm'>
                {clearance.meta.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className='text-pale-slate mt-3 max-w-3xl text-base leading-7'>
                {clearance.description}
              </p>
            </div>
          </div>
        </section>

        {/* Education */}
        <section aria-labelledby='education-heading'>
          <p className={eyebrow}>Applied Learning</p>
          <h2
            id='education-heading'
            className='mt-2 mb-8 text-3xl font-black text-white sm:text-4xl'
          >
            Education &amp; Intensive Training
          </h2>
          <div className='grid gap-6 lg:grid-cols-3'>
            {education.map(
              ({ Icon, period, title, org, description, tags, progress }) => (
                <article
                  key={`${org}-${title}`}
                  className={`${panel} hover:border-pacific-cyan flex flex-col p-6 transition duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                >
                  <div className='flex items-start justify-between gap-3'>
                    <div className='border-blue-slate bg-surface-raised text-pacific-cyan flex h-11 w-11 items-center justify-center rounded-xl border'>
                      <Icon size={22} />
                    </div>
                    <span className={chip}>{period}</span>
                  </div>
                  <h3 className='mt-5 text-lg font-bold text-white'>{title}</h3>
                  <p className='text-alabaster-grey mt-1 text-sm font-medium'>
                    {org}
                  </p>
                  <p className='text-pale-slate mt-4 mb-5 text-sm leading-6'>
                    {description}
                  </p>

                  {tags.length > 0 && (
                    <ul className='border-blue-slate/70 mt-auto flex flex-wrap gap-2 border-t pt-4'>
                      {tags.map((tag) => (
                        <li key={tag} className={chip}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  {progress !== undefined && (
                    <div className='mt-auto pt-6'>
                      <div className='text-pale-slate mb-2 flex justify-between text-xs font-medium'>
                        <span>{progress}% Complete — In Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <div
                        role='progressbar'
                        aria-label={`${title} progress`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progress}
                        className='bg-surface-raised h-1.5 overflow-hidden rounded-full'
                      >
                        <div
                          className='bg-pacific-cyan h-full rounded-full'
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </article>
              ),
            )}
          </div>
        </section>

        {/* Strengths */}
        <section aria-labelledby='strengths-heading'>
          <p className={eyebrow}>Professional Traits</p>
          <h2
            id='strengths-heading'
            className='mt-2 mb-8 text-3xl font-black text-white sm:text-4xl'
          >
            Core Strengths &amp; Work Ethic
          </h2>
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {strengths.map(({ Icon, title, description }) => (
              <article
                key={title}
                className={`${panel} hover:border-pacific-cyan p-6 transition duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
              >
                <div className='border-blue-slate bg-surface-raised text-pacific-cyan flex h-11 w-11 items-center justify-center rounded-xl border'>
                  <Icon size={22} />
                </div>
                <h3 className='mt-5 text-base font-bold text-white'>{title}</h3>
                <p className='text-pale-slate mt-2 text-sm leading-6'>
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Calls to action — same destinations as the hero and footer */}
        <section
          aria-label='Next steps'
          className='border-blue-slate/70 flex flex-wrap items-center justify-between gap-6 border-t pt-10'
        >
          <div className='flex flex-wrap gap-4'>
            <a
              href={links.resume}
              download={links.resumeFilename}
              className='border-blue-slate bg-surface-raised hover:border-pacific-cyan hover:text-pacific-cyan rounded-lg border px-5 py-3 text-sm font-semibold text-white transition'
            >
              Download Resume <span className='ml-2'>↓</span>
            </a>
            <Link
              href={links.contact}
              className='bg-pacific-cyan hover:bg-pacific-cyan-dark rounded-lg px-5 py-3 text-sm font-semibold text-white transition'
            >
              Get In Touch <span className='ml-2'>→</span>
            </Link>
            <Link
              href={links.projects}
              className='border-pacific-cyan/60 hover:border-pacific-cyan hover:bg-pacific-cyan/10 rounded-lg border px-5 py-3 text-sm font-semibold text-white transition'
            >
              View Projects <span className='ml-2'>→</span>
            </Link>
          </div>

          <ul className='flex flex-wrap items-center gap-6'>
            <li>
              <a
                href={links.github}
                target='_blank'
                rel='noreferrer'
                className={socialLink}
              >
                <GithubIcon className='h-4 w-4' aria-hidden='true' />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={links.linkedin}
                target='_blank'
                rel='noreferrer'
                className={socialLink}
              >
                <LinkedinIcon className='h-4 w-4' aria-hidden='true' />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={links.credly}
                target='_blank'
                rel='noreferrer'
                className={socialLink}
              >
                <CredlyIcon className='h-4 w-4' aria-hidden='true' />
                Credly
              </a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
