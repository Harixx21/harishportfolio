import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { BookOpen, Hammer, Sparkles, Telescope, Users } from 'lucide-react';
import { Container, SectionShell } from '../components';

gsap.registerPlugin(ScrollTrigger);

const FOCUS_AREAS = [
  {
    number: '01',
    title: 'KEEP LEARNING',
    description:
      'Explore modern technologies and strengthen my technical foundation.',
    icon: BookOpen,
  },
  {
    number: '02',
    title: 'BUILD & CREATE',
    description:
      'Develop practical applications that solve real-world problems.',
    icon: Hammer,
  },
  {
    number: '03',
    title: 'GROW TOGETHER',
    description:
      'Collaborate with talented people and contribute to meaningful projects.',
    icon: Users,
  },
];

export function Future() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const headerDirs = [
        { y: -22, x: 0 },
        { x: -34, y: 0 },
        { y: 26, x: 0 },
        { y: 26, x: 0 },
      ];
      gsap.utils.toArray('.future-reveal').forEach((el, idx) => {
        gsap.from(el, {
          ...headerDirs[idx % headerDirs.length],
          opacity: 0,
          duration: 0.75,
          delay: idx * 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const focusDirs = [
        { x: -36, y: 0 },
        { y: -28, x: 0 },
        { x: 36, y: 0 },
      ];
      gsap.utils.toArray('.future-focus-card').forEach((card, idx) => {
        gsap.from(card, {
          ...focusDirs[idx % focusDirs.length],
          opacity: 0,
          duration: 0.75,
          delay: idx * 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.future-focus-grid',
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <SectionShell
      id="future"
      label="The Future"
      className="overflow-hidden bg-transparent"
    >
      <Container className="relative z-10">
        <div
          ref={sectionRef}
          className="mx-auto max-w-5xl drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
        >
          {/* Editorial Header */}
          <div className="flex flex-col items-start">
            <div className="future-reveal flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-sky-400 uppercase">
                <Telescope
                  className="h-4 w-4 text-violet-400"
                  strokeWidth={1.75}
                />
                <span>06 / WHAT&apos;S NEXT</span>
              </span>

              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-emerald-300 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                Wingroo Technology · Always Growing
              </span>
            </div>

            <h2 className="future-reveal mt-6 font-display text-3xl leading-[1.06] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
              THE FUTURE IS BUILT,{' '}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-sky-400 bg-clip-text text-transparent">
                NOT WAITED FOR.
              </span>
            </h2>

            <p className="future-reveal mt-6 max-w-3xl text-sm leading-relaxed text-zinc-200 sm:text-base lg:text-lg">
              I&apos;m continuously learning, building meaningful projects, and
              improving my development skills. My goal is to become a skilled
              Full Stack Developer and contribute to building impactful digital
              products.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mt-10 h-[1px] w-full bg-gradient-to-r from-white/25 via-white/10 to-transparent"
          />

          {/* Three Box-Free Focus Columns */}
          <div className="future-focus-grid mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {FOCUS_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.number}
                  className="future-focus-card flex flex-col border-l border-white/15 pl-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.22em] text-sky-400 uppercase">
                      {area.number}
                    </span>
                    <Icon className="h-4 w-4 text-zinc-300" strokeWidth={1.75} />
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold tracking-wide text-white uppercase sm:text-xl">
                    {area.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Box-Free Closing Statement */}
          <div className="future-reveal mt-12 border-t border-white/15 pt-8 text-center sm:mt-14">
            <p className="inline-flex flex-wrap items-center justify-center gap-2.5 font-display text-base font-medium tracking-wide text-zinc-100 sm:text-xl">
              <Sparkles
                className="h-4 w-4 shrink-0 text-sky-400"
                strokeWidth={1.75}
              />
              <span>Always curious. Always building. Always moving forward.</span>
            </p>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
