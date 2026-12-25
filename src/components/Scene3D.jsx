import { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Subtle 3D WebGL depth particles layer without blocking the center road view.
 */
export function Scene3D() {
  const shouldReduceMotion = useReducedMotion();

  if (typeof window === 'undefined' || shouldReduceMotion) {
    return null;
  }

  return (
    <WebGLErrorBoundary>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-70"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <Sparkles
              count={55}
              scale={[11, 7, 5]}
              size={1.4}
              speed={0.25}
              color="#38bdf8"
              opacity={0.38}
            />
            <Sparkles
              count={35}
              scale={[9, 6, 4]}
              size={1.6}
              speed={0.2}
              color="#a855f7"
              opacity={0.32}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
