import { useCallback, useState } from 'react';
import {
  CarCockpitOverlay,
  IntroSequence,
  RoadJourneyBackdrop,
  ScrollProgress,
} from './components';
import { useLenisScroll } from './hooks/useLenisScroll';
import {
  Contact,
  Experience,
  Future,
  Hero,
  Journey,
  Projects,
  Skills,
} from './sections';

export default function App() {
  useLenisScroll();
  const [showIntro, setShowIntro] = useState(true);

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }, []);

  return (
    <div className="relative min-h-[100dvh] bg-black text-zinc-100">
      {showIntro && <IntroSequence onComplete={handleCompleteIntro} />}
      <ScrollProgress />
      <RoadJourneyBackdrop />
      <main className="relative z-10 w-full px-4 pt-[15dvh] pb-[40dvh] md:ml-[29vw] md:mr-[9.5vw] md:w-auto md:px-0 md:pt-[17vh] md:pb-[55vh]">
        <Hero />
        <Journey />
        <Skills />
        <Projects />
        <Experience />
        <Future />
        <Contact />
      </main>
      <CarCockpitOverlay onReplayIntro={handleReplayIntro} />
    </div>
  );
}
