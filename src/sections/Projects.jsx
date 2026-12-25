import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Layers,
  Store,
} from 'lucide-react';
import jobconnectPreview from '../assets/jobconnect-preview.jpg';
import krgBmsPreview from '../assets/krg-bms-preview.jpg';
import nathanSweetsPreview from '../assets/nathan-sweets-preview.jpg';
import { Container, SectionShell, Tilt3DCard } from '../components';

gsap.registerPlugin(ScrollTrigger);

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const PROJECTS = [
  {
    number: '01',
    title: 'KRG Building Material Management System',
    category: 'Full Stack Platform',
    description:
      'A real-world building materials management and ordering platform.',
    liveUrl: 'https://harish-bms.vercel.app/',
    githubUrl: 'https://github.com/Harixx21/harish-bms',
    features: [
      'Customer ordering and cart.',
      'Admin and employee dashboards.',
      'Inventory and stock management.',
      'Product and price management.',
      'Order tracking and status management.',
    ],
    tags: ['React.js', 'Python', 'Django', 'Inventory', 'Vercel'],
    previewDomain: 'harish-bms.vercel.app',
    screenshot: krgBmsPreview,
    icon: Layers,
    modules: ['Customer Cart', 'Admin & Staff', 'Stock Control', 'Order Tracking'],
  },
  {
    number: '02',
    title: 'Nathan Sweets',
    category: 'Django Web Application',
    description:
      'A Django-based sweets website for presenting and managing sweets products.',
    liveUrl: 'https://django-nathan.onrender.com/',
    githubUrl: null,
    features: [],
    tags: ['Python', 'Django', 'HTML5', 'CSS3', 'Render'],
    previewDomain: 'django-nathan.onrender.com',
    screenshot: nathanSweetsPreview,
    icon: Store,
    modules: ['Product Showcase', 'Catalog Management', 'Django Backend'],
  },
  {
    number: '03',
    title: 'JobConnect / HireHub',
    category: 'AI-Powered Recruitment Portal',
    description:
      'An AI-powered job portal project with candidate, HR and administrative workflows.',
    liveUrl: 'https://job-portal-wn8u.onrender.com',
    githubUrl: 'https://github.com/Harixx21/job-portal',
    features: [
      'Gmail OTP registration.',
      'Candidate and HR modules.',
      'Job applications.',
      'Online assessments.',
      'Assessment results and workflows.',
    ],
    tags: ['Python', 'Django', 'Gmail OTP', 'Assessments', 'AI Workflows'],
    previewDomain: 'job-portal-wn8u.onrender.com',
    screenshot: jobconnectPreview,
    icon: Briefcase,
    modules: ['Gmail OTP', 'Candidate & HR', 'Online Assessments', 'Result Workflows'],
  },
];

export function Projects() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const headerDirs = [
        { y: -22, x: 0 },
        { x: -32, y: 0 },
        { y: 24, x: 0 },
      ];
      gsap.utils.toArray('.projects-header-reveal').forEach((el, idx) => {
        gsap.from(el, {
          ...headerDirs[idx % headerDirs.length],
          opacity: 0,
          duration: 0.7,
          delay: idx * 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });

      const cards = gsap.utils.toArray('.project-showcase-card');
      cards.forEach((card, index) => {
        const preview = card.querySelector('.project-preview-col');
        const details = card.querySelector('.project-details-col');
        const dir = index % 2 === 1 ? 1 : -1;

        if (preview) {
          gsap.from(preview, {
            x: dir * 44,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          });
        }

        if (details) {
          gsap.from(details, {
            y: index % 2 === 0 ? -28 : 28,
            opacity: 0,
            duration: 0.75,
            delay: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <SectionShell
      id="projects"
      label="Featured Projects"
      className="overflow-hidden bg-transparent"
    >
      <Container className="relative z-10">
        <div ref={sectionRef}>
          {/* Editorial Header (box-free, neutral background match) */}
          <div className="max-w-2xl drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
            <div className="projects-header-reveal inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-zinc-300 uppercase">
              <Layers className="h-4 w-4 text-zinc-200" strokeWidth={1.75} />
              <span>04 / Featured Projects</span>
            </div>

            <h2 className="projects-header-reveal mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Featured Projects
            </h2>

            <p className="projects-header-reveal mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
              Selected full-stack and Django applications built to solve
              real-world ordering, product management, and recruitment workflows.
            </p>
          </div>

          {/* Box-Free Editorial Project Showcase Stack */}
          <div className="mt-12 divide-y divide-white/10 sm:mt-14">
            {PROJECTS.map((project, index) => {
              const Icon = project.icon;
              const isReversed = index % 2 === 1;

              return (
                <article
                  key={project.number}
                  className="project-showcase-card group py-10 first:pt-0 last:pb-0 sm:py-14"
                >
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Visual Area (no heavy blue boxes) */}
                    <div
                      className={`project-preview-col lg:col-span-5 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      {project.screenshot ? (
                        <Tilt3DCard maxTilt={5} glare={false} className="rounded-2xl">
                          <div className="overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                            <img
                              src={project.screenshot}
                              alt={`${project.title} screenshot`}
                              loading="lazy"
                              className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        </Tilt3DCard>
                      ) : (
                        <div className="flex flex-col items-start gap-4 border-l border-white/20 pl-5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                          <div className="flex items-center gap-2.5 text-zinc-200">
                            <Icon className="h-5 w-5" strokeWidth={1.6} />
                            <span className="font-mono text-xs tracking-wider uppercase text-zinc-300">
                              {project.category}
                            </span>
                          </div>
                          <p className="font-mono text-xs text-zinc-300">
                            {project.modules.join('  ·  ')}
                          </p>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                            <span>{project.previewDomain}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Editorial Details Column */}
                    <div
                      className={`project-details-col drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] lg:col-span-7 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-zinc-300 uppercase">
                        <span>PROJECT {project.number}</span>
                        <span
                          aria-hidden="true"
                          className="h-[1px] w-8 bg-white/25"
                        />
                        <span className="text-zinc-400">{project.category}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                        {project.description}
                      </p>

                      {project.features.length > 0 && (
                        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-sm text-zinc-200"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-zinc-300"
                                strokeWidth={1.75}
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Inline Stack Labels (no boxes) */}
                      <p className="mt-4 font-mono text-xs tracking-wide text-zinc-400">
                        {project.tags.join('  ·  ')}
                      </p>

                      {/* Functional Action Buttons */}
                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={
                              shouldReduceMotion ? undefined : { y: -2 }
                            }
                            whileTap={
                              shouldReduceMotion ? undefined : { scale: 0.98 }
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                            <span>Live Project</span>
                          </motion.a>
                        )}

                        {project.githubUrl && (
                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={
                              shouldReduceMotion ? undefined : { y: -2 }
                            }
                            whileTap={
                              shouldReduceMotion ? undefined : { scale: 0.98 }
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-black/40 px-5 py-2.5 text-sm font-medium text-zinc-100 backdrop-blur-sm transition-colors hover:border-white/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <GitHubIcon className="h-4 w-4 text-zinc-200" />
                            <span>View on GitHub</span>
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
