import { useEffect, useState, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css'
import 'unfonts.css';

import App from './App.tsx'

import { ThemeProvider } from "next-themes";
import SmoothScroll from '@/components/smooth-scroll';
import { PageErrorBoundary, CursorErrorBoundary } from '@/components/error-boundary';

import AnimatedCursor from 'react-animated-cursor';

function useShouldShowAnimatedCursor(): boolean {
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia)
      return false;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return finePointer && !reducedMotion;
  });

  useEffect(() => {
    if (!window.matchMedia) return;

    const pointerQuery = window.matchMedia("(pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    update();
    pointerQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);

    return () => {
      pointerQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  return enabled;
}

function AnimatedCursorGate() {
  const shouldShow = useShouldShowAnimatedCursor();

  if (!shouldShow) return null;

  return (
    <AnimatedCursor color='245, 245, 245'
      innerStyle={{
        backgroundColor: 'var(--inner-cursor-color)'
      }}
      outerStyle={{
        backgroundColor: 'var(--outer-cursor-color)',
      }}
    />
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" attribute="class" enableSystem>
      <PageErrorBoundary>
        <SmoothScroll>
          <App />
        </SmoothScroll>
      </PageErrorBoundary>
      <CursorErrorBoundary>
        <AnimatedCursorGate />
      </CursorErrorBoundary>
    </ThemeProvider>
  </StrictMode>,
)
