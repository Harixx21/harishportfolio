import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, FolderCode, MapPin, Sparkles } from 'lucide-react';
import { Container } from '../components';

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function Hero() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const steps = [
        { selector: '.hero-step-1', from: { y: -24, opacity: 0 } },
        { selector: '.hero-step-2', from: { x: -38, opacity: 0 } },
        { selector: '.hero-step-3', from: { x: 38, opacity: 0 } },
        { selector: '.hero-step-4', from: { y: 26, opacity: 0 } },
        { selector: '.hero-step-5', from: { y: 22, opacity: 0 } },
      ];
      steps.forEach((step, idx) => {
        gsap.from(step.selector, {
          ...step.from,
          duration: 0.7,
          delay: idx * 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-[70dvh] flex-col justify-center overflow-hidden border-b border-white/[0.06] bg-transparent py-10 sm:py-12 md:min-h-[34vh] md:py-6"
    >
      <Container className="relative z-10">
        <div className="p-4 text-center sm:p-6 lg:px-8 lg:py-6">
          <div className="mx-auto flex max-w-2xl flex-col items-center drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
            <div className="hero-step-1 mb-3 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 backdrop-blur-sm">
                <MapPin className="h-3 w-3 text-sky-400" strokeWidth={1.75} />
                <span className="font-mono text-[10px] tracking-[0.16em] text-zinc-300 uppercase">
                  Dindigul, Tamil Nadu, India
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-emerald-300 uppercase">
                <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                Wingroo Technology
              </span>
            </div>

            <h1 className="hero-step-2 font-display text-[clamp(2.25rem,5.2vw,3.85rem)] leading-[0.98] font-bold tracking-[-0.03em] text-white">
              HARISHKUMAR
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-sky-400 bg-clip-text text-transparent">
                {' '}
                R
              </span>
            </h1>

            <p className="hero-step-3 mt-2.5 font-mono text-xs font-medium tracking-[0.24em] text-sky-400 uppercase sm:text-sm">
              FULL STACK PYTHON DEVELOPER
            </p>

            <p className="hero-step-4 mt-3 max-w-xl text-base leading-relaxed font-light text-zinc-200 sm:text-lg">
              Building ideas into real-world digital experiences.
            </p>

            <div className="hero-step-4 mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-zinc-300 sm:text-sm">
              <span>B.Sc Computer Science · G.T.N. Arts College</span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-violet-400/70"
              />
              <span>Full Stack Python Development</span>
            </div>

            <div className="hero-step-5 mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
              <motion.button
                type="button"
                onClick={() => scrollToSection('journey')}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-sky-500 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-shadow hover:shadow-[0_0_32px_rgba(56,189,248,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span>Explore My Journey</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToSection('projects')}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-sky-400/50 hover:bg-white/[0.08] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <FolderCode className="h-4 w-4 text-violet-400" strokeWidth={1.75} />
                <span>View Projects</span>
              </motion.button>

              <button
                type="button"
                onClick={() => scrollToSection('journey')}
                aria-label="Scroll down"
                className="hidden cursor-pointer items-center gap-1.5 px-2 font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase transition-colors hover:text-sky-400 lg:inline-flex"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5 text-sky-400" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
