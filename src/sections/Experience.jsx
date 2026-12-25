import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { Briefcase, CheckCircle2, Code2, Compass, Layers } from 'lucide-react';
import { Container, SectionShell } from '../components';

gsap.registerPlugin(ScrollTrigger);

const PRACTICAL_PILLARS = [
  {
    number: '01',
    title: 'Wingroo Technology & Full Stack Training',
    icon: Code2,
    points: [
      'Selected at Wingroo Technology after completing Full Stack Python Development at Redlock Technology.',
      'Applying Python, Django, React.js, JavaScript, MySQL, and MongoDB to build practical applications.',
    ],
  },
  {
    number: '02',
    title: 'Real-World Project Development',
    icon: Layers,
    points: [
      'KRG Building Material Management System — inventory, orders, dashboards and tracking.',
      'Nathan Sweets — Django-based website.',
      'JobConnect / HireHub — job portal with candidate registration, HR workflows, job applications and assessments.',
    ],
  },
  {
    number: '03',
    title: 'Work Ethic & Real-World Grit',
    icon: Compass,
    points: [
      'Started working from 9th-standard lockdown, learning driving and real-life responsibility early.',
      'Balanced B.Sc Computer Science with part-time roles as a tea shop cashier and sweet stall worker.',
      'Bringing discipline, problem solving, and user-focused craftsmanship into software engineering.',
    ],
  },
];

export function Experience() {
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
      gsap.utils.toArray('.experience-header-reveal').forEach((el, idx) => {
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

      const pillarDirs = [
        { y: -28, x: 0 },
        { y: 30, x: 0 },
        { x: 36, y: 0 },
      ];
      gsap.utils.toArray('.experience-card').forEach((card, index) => {
        gsap.from(card, {
          ...pillarDirs[index % pillarDirs.length],
          opacity: 0,
          duration: 0.75,
          delay: index * 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.experience-grid',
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
      id="experience"
      label="Practical Experience"
      className="overflow-hidden bg-transparent"
    >
      <Container className="relative z-10">
        <div ref={sectionRef} className="drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
          {/* Editorial Header */}
          <div className="max-w-2xl">
            <div className="experience-header-reveal inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-sky-400 uppercase">
              <Briefcase className="h-4 w-4 text-violet-400" strokeWidth={1.75} />
              <span>05 / Practical Experience</span>
            </div>

            <h2 className="experience-header-reveal mt-4 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl">
              PRACTICAL EXPERIENCE
            </h2>

            <p className="experience-header-reveal mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
              Learning by building. Growing through real-world work and projects.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mt-10 h-[1px] w-full bg-gradient-to-r from-white/25 via-white/10 to-transparent"
          />

          {/* Three Box-Free Editorial Columns */}
          <div className="experience-grid mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-10">
            {PRACTICAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.number}
                  className="experience-card flex flex-col border-l border-white/15 pl-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.22em] text-sky-400 uppercase">
                      {pillar.number}
                    </span>
                    <Icon className="h-4 w-4 text-zinc-300" strokeWidth={1.75} />
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {pillar.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                          strokeWidth={1.75}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
