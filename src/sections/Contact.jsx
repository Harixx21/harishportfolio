import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Layers, Mail, MapPin, User } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { Container, SectionShell } from '../components';

function LinkedInLogo({ className = 'h-4 w-4' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

gsap.registerPlugin(ScrollTrigger);

function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function Contact() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const contactDirs = [
        { y: -22, x: 0 },
        { x: -34, y: 0 },
        { x: 34, y: 0 },
        { y: 26, x: 0 },
        { y: 24, x: 0 },
      ];
      gsap.utils.toArray('.contact-reveal').forEach((el, idx) => {
        gsap.from(el, {
          ...contactDirs[idx % contactDirs.length],
          opacity: 0,
          duration: 0.75,
          delay: idx * 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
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
      id="contact"
      label="Let's Connect"
      className="overflow-hidden border-b-0 bg-transparent pb-12 sm:pb-14"
    >
      <Container className="relative z-10">
        <div
          ref={sectionRef}
          className="mx-auto max-w-5xl drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
        >
          {/* Editorial Header */}
          <div className="contact-reveal inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-sky-400 uppercase">
            <Mail className="h-4 w-4 text-violet-400" strokeWidth={1.75} />
            <span>07 / GET IN TOUCH</span>
          </div>

          <h2 className="contact-reveal mt-5 font-display text-3xl leading-[1.05] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
            HAVE A PROJECT{' '}
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-sky-400 bg-clip-text text-transparent">
              IN MIND?
            </span>
          </h2>

          <p className="contact-reveal mt-5 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base lg:text-lg">
            I&apos;m always open to discussing new opportunities, interesting
            projects, and collaborations. Let&apos;s connect and build something
            meaningful.
          </p>

          {/* Box-Free Contact Details & Actions */}
          <div className="contact-reveal mt-10 grid grid-cols-1 gap-8 border-t border-white/15 pt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center gap-3 text-sm text-zinc-200 sm:text-base">
                <User className="h-4 w-4 shrink-0 text-violet-400" strokeWidth={1.75} />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                    Name
                  </p>
                  <p className="font-medium text-white">Harishkumar R</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-200 sm:text-base">
                <MapPin className="h-4 w-4 shrink-0 text-sky-400" strokeWidth={1.75} />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                    Location
                  </p>
                  <p className="font-medium text-white">
                    Dindigul, Tamil Nadu, India.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-200 sm:text-base">
                <Layers className="h-4 w-4 shrink-0 text-violet-400" strokeWidth={1.75} />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-zinc-400 uppercase">
                    Portfolio
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="inline-flex cursor-pointer items-center gap-1 font-medium text-sky-400 transition-colors hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    <span>Explore Featured Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3.5 lg:col-span-6 lg:items-end">
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                <motion.a
                  href="https://linkedin.com/in/harixx21"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-blue-600 to-sky-500 px-6 py-3.5 text-sm font-medium text-white shadow-[0_0_26px_rgba(139,92,246,0.3)] transition-shadow hover:shadow-[0_0_34px_rgba(56,189,248,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <LinkedInLogo className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </motion.a>

                <motion.a
                  href="https://github.com/Harixx21"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-black/40 px-6 py-3.5 text-sm font-medium text-zinc-100 backdrop-blur-sm transition-colors hover:border-sky-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                >
                  <SiGithub className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-sky-400"
                    strokeWidth={1.75}
                  />
                </motion.a>
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <footer className="contact-reveal mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <p className="text-center font-mono text-xs tracking-[0.16em] text-zinc-400 uppercase sm:text-left">
              &copy; 2026 HARISHKUMAR R · BUILT WITH PASSION.
            </p>

            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-black/40 px-4 py-2 font-mono text-xs tracking-wider text-zinc-200 uppercase backdrop-blur-sm transition-colors hover:border-sky-400/45 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-sky-400" strokeWidth={1.75} />
            </motion.button>
          </footer>
        </div>
      </Container>
    </SectionShell>
  );
}
