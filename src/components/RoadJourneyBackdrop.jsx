import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import roadTown from '../assets/road-1-town.jpg';
import roadRain from '../assets/road-2-rain.jpg';
import roadGhat from '../assets/road-3-ghat.jpg';
import roadExpressway from '../assets/road-4-expressway.jpg';

/**
 * Crystal-clear first-person windshield road backdrop:
 * - Vivid, un-dimmed realistic roads visible through the car windshield
 * - Forward-drive zoom & horizon motion as you scroll from road to road
 */
export function RoadJourneyBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const road1Opacity = useTransform(smoothProgress, [0, 0.23, 0.31], [1, 1, 0]);
  const road2Opacity = useTransform(
    smoothProgress,
    [0.23, 0.31, 0.49, 0.57],
    [0, 1, 1, 0]
  );
  const road3Opacity = useTransform(
    smoothProgress,
    [0.49, 0.57, 0.73, 0.81],
    [0, 1, 1, 0]
  );
  const road4Opacity = useTransform(smoothProgress, [0.73, 0.81, 1], [0, 1, 1]);

  const road1Scale = useTransform(smoothProgress, [0, 0.31], [1.0, 1.32]);
  const road2Scale = useTransform(smoothProgress, [0.23, 0.57], [1.0, 1.32]);
  const road3Scale = useTransform(smoothProgress, [0.49, 0.81], [1.0, 1.32]);
  const road4Scale = useTransform(smoothProgress, [0.73, 1], [1.0, 1.32]);

  const road1Y = useTransform(smoothProgress, [0, 0.31], ['0%', '-3%']);
  const road2Y = useTransform(smoothProgress, [0.23, 0.57], ['0%', '-3%']);
  const road3Y = useTransform(smoothProgress, [0.49, 0.81], ['0%', '-3%']);
  const road4Y = useTransform(smoothProgress, [0.73, 1], ['0%', '-3%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      {/* Road 1: Dindigul Town Dusk */}
      <motion.img
        src={roadTown}
        alt=""
        style={
          shouldReduceMotion
            ? { opacity: 0.85 }
            : { opacity: road1Opacity, scale: road1Scale, y: road1Y }
        }
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {!shouldReduceMotion && (
        <>
          {/* Road 2: Wet Night Highway */}
          <motion.img
            src={roadRain}
            alt=""
            style={{ opacity: road2Opacity, scale: road2Scale, y: road2Y }}
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />

          {/* Road 3: Twilight Mountain Ghat Highway */}
          <motion.img
            src={roadGhat}
            alt=""
            style={{ opacity: road3Opacity, scale: road3Scale, y: road3Y }}
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />

          {/* Road 4: Modern Tech City Expressway */}
          <motion.img
            src={roadExpressway}
            alt=""
            style={{ opacity: road4Opacity, scale: road4Scale, y: road4Y }}
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />
        </>
      )}

      {/* Minimal edge vignette only — keeps the road crystal clear */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/45" />
    </div>
  );
}
