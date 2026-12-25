import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Sparkles } from 'lucide-react';
import {
  SiBootstrap,
  SiClaude,
  SiCss,
  SiDeepseek,
  SiDjango,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPerplexity,
  SiPostgresql,
  SiPycharm,
  SiPython,
  SiReact,
  SiRender,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Container, SectionShell } from '../components';

gsap.registerPlugin(ScrollTrigger);

function AntigravityLogo({ className = 'h-4 w-4', color = 'currentColor' }) {
  return (
    <svg
      role="img"
      aria-label="Antigravity logo"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="M12 2.5L4.5 20.5L12 16L19.5 20.5L12 2.5Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11.5" r="2" fill={color} />
    </svg>
  );
}

function OpenAILogo({ className = 'h-4 w-4', color = 'currentColor', label }) {
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
    >
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
    </svg>
  );
}

const TECH_CATEGORIES = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend Development',
    heroIcon: SiHtml5,
    items: [
      { name: 'HTML5', logo: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', logo: SiCss, color: '#1572B6' },
      { name: 'JavaScript', logo: SiJavascript, color: '#F7DF1E' },
      { name: 'Bootstrap', logo: SiBootstrap, color: '#7952B2' },
      { name: 'React.js', logo: SiReact, color: '#61DAFB' },
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend Development',
    heroIcon: SiPython,
    items: [
      { name: 'Python', logo: SiPython, color: '#3776AB' },
      { name: 'Django', logo: SiDjango, color: '#44B78B' },
    ],
  },
  {
    id: 'database',
    number: '03',
    title: 'Database',
    heroIcon: SiMysql,
    items: [
      { name: 'MySQL', logo: SiMysql, color: '#4479A1' },
      { name: 'PostgreSQL', logo: SiPostgresql, color: '#4169E1' },
      { name: 'MongoDB', logo: SiMongodb, color: '#47A248' },
    ],
  },
  {
    id: 'tools',
    number: '04',
    title: 'Development Tools',
    heroIcon: VscVscode,
    items: [
      { name: 'VS Code', logo: VscVscode, color: '#007ACC' },
      { name: 'PyCharm', logo: SiPycharm, color: '#21D789' },
      { name: 'GitHub', logo: SiGithub, color: '#FFFFFF' },
      { name: 'MySQL Workbench', logo: SiMysql, color: '#F29111' },
      { name: 'Render', logo: SiRender, color: '#46E3B7' },
      { name: 'Vercel', logo: SiVercel, color: '#FFFFFF' },
    ],
  },
  {
    id: 'ai',
    number: '05',
    title: 'AI Tools',
    heroIcon: Sparkles,
    items: [
      {
        name: 'ChatGPT',
        logo: (props) => <OpenAILogo {...props} label="ChatGPT logo" />,
        color: '#10A37F',
      },
      { name: 'Claude', logo: SiClaude, color: '#D97757' },
      { name: 'Gemini', logo: SiGooglegemini, color: '#4285F4' },
      { name: 'DeepSeek', logo: SiDeepseek, color: '#4D6BFE' },
      {
        name: 'Codex',
        logo: (props) => <OpenAILogo {...props} label="Codex OpenAI logo" />,
        color: '#E4E4E7',
      },
      { name: 'Perplexity', logo: SiPerplexity, color: '#20B8CD' },
      { name: 'Antigravity', logo: AntigravityLogo, color: '#38BDF8' },
    ],
  },
];

export function Skills() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const headerDirs = [
        { y: -22, x: 0 },
        { x: -32, y: 0 },
        { x: 32, y: 0 },
      ];
      gsap.utils.toArray('.skills-header-reveal').forEach((el, idx) => {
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

      const rowDirs = [
        { y: -26, x: 0 },
        { x: -36, y: 0 },
        { y: 28, x: 0 },
        { x: 36, y: 0 },
      ];
      gsap.utils.toArray('.skill-group-row').forEach((row, idx) => {
        gsap.from(row, {
          ...rowDirs[idx % rowDirs.length],
          opacity: 0,
          duration: 0.7,
          delay: idx * 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: row,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const visibleCategories =
    activeCategory === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((category) => category.id === activeCategory);

  return (
    <SectionShell
      id="skills"
      label="My Tech Universe"
      className="overflow-hidden bg-transparent"
    >
      <Container className="relative z-10">
        <div ref={sectionRef} className="drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
          {/* Editorial Header */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="skills-header-reveal inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-zinc-300 uppercase">
                <Cpu className="h-4 w-4 text-zinc-200" strokeWidth={1.75} />
                <span>03 / My Tech Universe</span>
              </div>

              <h2 className="skills-header-reveal mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Skills &amp; Stack
              </h2>
            </div>

            {/* Minimal Category Filter */}
            <div
              role="group"
              aria-label="Filter technology categories"
              className="skills-header-reveal flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors ${
                  activeCategory === 'all'
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {activeCategory === 'all' && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/25 bg-white/10"
                  />
                )}
                All
              </button>

              {TECH_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 28,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/25 bg-white/10"
                      />
                    )}
                    {cat.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Box-Free Editorial List: Large Brand Emblem Left + Vertical Tech List Right */}
          <div className="skills-list mx-auto mt-12 max-w-2xl space-y-10 sm:mt-14 sm:space-y-12">
            {visibleCategories.map((category) => {
              const HeroIcon = category.heroIcon;
              return (
                <section
                  key={category.id}
                  aria-labelledby={`skill-cat-${category.id}`}
                  className="skill-group-row group flex items-start gap-7 sm:gap-10"
                >
                  {/* Large White Category Emblem */}
                  <div className="flex w-20 shrink-0 justify-center pt-1 sm:w-24">
                    <HeroIcon
                      aria-hidden="true"
                      className="h-14 w-14 text-white/95 drop-shadow-[0_6px_24px_rgba(255,255,255,0.22)] transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16"
                    />
                  </div>

                  {/* Category Heading + Clean Vertical List */}
                  <div className="min-w-0 flex-1">
                    <h3
                      id={`skill-cat-${category.id}`}
                      className="font-display text-lg font-bold tracking-tight text-white sm:text-xl"
                    >
                      {category.title}
                    </h3>

                    <ul className="mt-2.5 space-y-1.5">
                      {category.items.map((tech) => {
                        const BrandLogo = tech.logo;
                        return (
                          <li
                            key={tech.name}
                            className="flex items-center gap-2.5 text-sm text-zinc-200 transition-colors hover:text-white sm:text-base"
                          >
                            <BrandLogo
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0"
                              style={{ color: tech.color }}
                            />
                            <span>{tech.name}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
