import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Car,
  Code2,
  Coffee,
  Compass,
  HeartHandshake,
  MapPin,
  Sparkles,
} from 'lucide-react';
import chapterCollege from '../assets/chapter-college.jpg';
import chapterFullstack from '../assets/chapter-fullstack.jpg';
import chapterHustle from '../assets/chapter-hustle.jpg';
import chapterWingroo from '../assets/chapter-wingroo.jpg';
import { Container, SectionShell } from '../components';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  {
    number: '01',
    label: 'THE BEGINNING',
    title: 'Middle-Class Roots & Peaceful Childhood',
    meta: 'Dindigul, Tamil Nadu · Up to 8th Standard',
    icon: MapPin,
    badgeColor: 'text-violet-300',
    description:
      'Born into a grounded middle-class family in Dindigul. Life moved smoothly with simple joys and steady schooling up to 8th standard.',
    tags: ['Dindigul', 'Middle-Class Roots', 'School Days'],
  },
  {
    number: '02',
    label: 'LOCKDOWN & LIFE REALITY',
    title: 'Early Work, Driving & Stepping Up',
    meta: '9th Standard · COVID-19 Lockdown',
    icon: Car,
    image: chapterHustle,
    imageAlt: '3D illustration of learning driving on a twilight road during lockdown',
    badgeColor: 'text-amber-300',
    description:
      'When the COVID-19 lockdown arrived in 9th standard, everything shifted. I started going to work early, learned driving, and understood the real responsibilities of life firsthand.',
    tags: ['9th Standard', 'Lockdown Hustle', 'Driving', 'Life Reality'],
  },
  {
    number: '03',
    label: 'PUBLIC EXAMS & RESILIENCE',
    title: 'Pushing Through 11th & 12th',
    meta: 'Higher Secondary · Good Marks in 12th',
    icon: BookOpen,
    badgeColor: 'text-sky-300',
    description:
      'With 11th and 12th standard turning into public exams, I focused on studying hard, cleared every hurdle, and earned good marks in 12th standard.',
    tags: ['11th Public', '12th Standard', 'Passed With Good Marks'],
  },
  {
    number: '04',
    label: 'COLLEGE & PART-TIME HUSTLE',
    title: 'B.Sc Computer Science & Self-Reliance',
    meta: 'G.T.N. Arts College, Dindigul',
    icon: Coffee,
    image: chapterCollege,
    imageAlt: '3D illustration bridging a South Indian tea and sweet stall with a coding laptop',
    badgeColor: 'text-amber-300',
    description:
      'Unsure where to go next after 12th, I joined B.Sc Computer Science at G.T.N. Arts College alongside my friend. While studying and driving, I also worked as a tea shop cashier and in a sweet stall.',
    tags: [
      'G.T.N. Arts College',
      'B.Sc Computer Science',
      'Tea Shop Cashier',
      'Sweet Stall',
      'Driving',
    ],
  },
  {
    number: '05',
    label: 'FULL STACK & SISTER’S SUPPORT',
    title: 'Redlock Technology & Real-World Builds',
    meta: '25 April 2026 – 25 August 2026',
    icon: HeartHandshake,
    image: chapterFullstack,
    imageAlt: '3D illustration of holographic full stack architecture and warm supportive light',
    badgeColor: 'text-fuchsia-300',
    description:
      'After college, I decided to become a Full Stack Developer and trained at Redlock Technology—a turning point made possible by my sister’s help and support. Built KRG Building Material Management System, Nathan Sweets, and JobConnect / HireHub.',
    tags: [
      "Sister's Support",
      'Redlock Technology',
      'Python',
      'Django',
      'React',
      'MySQL',
      'MongoDB',
    ],
  },
  {
    number: '06',
    label: 'NEW MILESTONE',
    title: 'Selected at Wingroo Technology',
    meta: 'Wingroo Technology · The Journey Is Just Beginning',
    icon: Award,
    image: chapterWingroo,
    imageAlt: '3D illustration of stepping onto a luminous futuristic bridge toward a bright horizon',
    badgeColor: 'text-emerald-300',
    description:
      'Every late shift, every ride, and every line of code led here—I am now selected at Wingroo Technology. THE JOURNEY IS JUST BEGINNING.',
    tags: ['Wingroo Technology', 'Selected', 'Full Stack Developer'],
  },
];

export function Journey() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const lineFillRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (lineFillRef.current && timelineRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 72%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          }
        );
      }

      const dirs = [
        { y: -30, x: 0 },
        { x: -40, y: 0 },
        { y: 32, x: 0 },
        { x: 40, y: 0 },
      ];
      const cards = gsap.utils.toArray('.journey-card');
      cards.forEach((card, index) => {
        const dir = dirs[index % dirs.length];
        gsap.from(card, {
          ...dir,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        });
      });

      const numbers = gsap.utils.toArray('.journey-number');
      numbers.forEach((num) => {
        gsap.fromTo(
          num,
          { y: 16, opacity: 0.15 },
          {
            y: -10,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: num,
              start: 'top 88%',
              end: 'bottom 35%',
              scrub: 0.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <SectionShell
      id="journey"
      label="My Journey"
      className="overflow-x-clip bg-transparent"
    >
      <Container className="relative z-10">
        <div
          ref={sectionRef}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Sticky Editorial Header (box-free) */}
          <div className="drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-sky-400 uppercase">
              <Compass className="h-4 w-4 text-violet-400" strokeWidth={1.75} />
              <span>02 / My Life Story</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              My Journey
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-200 sm:text-base">
              From a middle-class childhood in Dindigul, lockdown hustle, tea
              shop &amp; sweet stall shifts, to Full Stack training and getting
              selected at{' '}
              <span className="font-medium text-emerald-300">
                Wingroo Technology
              </span>
              .
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-amber-300">
                <Code2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                Hustle to Code
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                Wingroo Technology
              </span>
            </div>

            <div
              aria-hidden="true"
              className="mt-8 hidden h-[1px] w-24 bg-gradient-to-r from-amber-400 via-violet-500 to-emerald-400 lg:block"
            />
          </div>

          {/* Right Open Box-Free Scrollytelling Timeline */}
          <div ref={timelineRef} className="relative lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-[1px] bg-white/15 sm:left-4"
            />

            <div
              ref={lineFillRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-[2px] origin-top bg-gradient-to-b from-violet-500 via-amber-400 via-fuchsia-500 to-emerald-400 shadow-[0_0_16px_rgba(56,189,248,0.65)] sm:left-4"
            />

            <ol className="space-y-12 sm:space-y-16">
              {MILESTONES.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.number}
                    className="journey-card relative pl-10 sm:pl-14"
                  >
                    {/* Glowing Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-2 left-[4px] flex h-4 w-4 items-center justify-center rounded-full border border-sky-400/80 bg-black shadow-[0_0_16px_rgba(139,92,246,0.75)] sm:left-[8px]"
                    >
                      <span className="h-2 w-2 rounded-full bg-gradient-to-r from-amber-400 via-violet-400 to-emerald-400" />
                    </span>

                    <article className="group relative drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                      {/* Floating Parallax Milestone Number */}
                      <span
                        aria-hidden="true"
                        className="journey-number pointer-events-none absolute -top-3 right-0 font-display text-5xl font-bold tracking-tighter text-white/[0.1] select-none sm:text-7xl"
                      >
                        {item.number}
                      </span>

                      <div className="relative z-10">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] uppercase ${item.badgeColor}`}
                        >
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {item.number} — {item.label}
                        </span>

                        <h3 className="mt-2 pr-14 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mt-1 font-mono text-xs tracking-wide text-zinc-400">
                          {item.meta}
                        </p>

                        {/* Feathered Borderless Chapter Visual */}
                        {item.image && (
                          <div className="my-4 aspect-[16/8] w-full max-w-xl overflow-hidden rounded-2xl">
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              style={{
                                maskImage:
                                  'radial-gradient(ellipse 92% 90% at 50% 50%, black 65%, transparent 100%)',
                                WebkitMaskImage:
                                  'radial-gradient(ellipse 92% 90% at 50% 50%, black 65%, transparent 100%)',
                              }}
                            />
                          </div>
                        )}

                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-100 sm:text-base">
                          {item.description}
                        </p>

                        {item.tags.length > 0 && (
                          <p className="mt-3 font-mono text-[11px] tracking-wide text-sky-300/90">
                            {item.tags.join('  ·  ')}
                          </p>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
