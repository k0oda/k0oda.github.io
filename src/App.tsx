import './App.css'

import { cn } from "@/lib/utils";
import "@/lib/i18n";

import { Dither } from '@/components/ui/dither';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { LanguageToggle } from './components/ui/lang-toggle';

import Hero from '@/components/layout/Hero';
import About from '@/components/layout/About';

export function App() {
  return (
    <>
      <Dither
        pattern="aurora"
        colors="hsl(var(--foreground))"
        intensity={0.6}
        interactive={true}
        className={cn("fixed")}
      />
      <div className="absolute top-10 right-10 flex items-center space-x-2">
        <LanguageToggle />
        <ModeToggle />
      </div>
      <Hero />
      <About />
    </>
  )
}

export default App;
