import { ArrowUp } from 'lucide-react';
import NavBar from './NavBar';
import Header from './Header';
import Experience from './Experience';
import Projects from './Projects';
import Playground from './Playground';
import Skills from './Skills';
function App() {

  return (
    <div id="top" className="min-h-screen bg-background pb-16 sm:pb-12">
      <NavBar/>
      <hr className="mx-auto mb-8 w-3/5 border-t border-border sm:mb-12 xl:mb-20" />

      <Header/>
      <hr className="mx-auto w-3/5 border-t border-border" />

      <Experience/>
      <hr className="mx-auto w-3/5 border-t border-border" />

      <Projects/>
      <hr className="mx-auto w-3/5 border-t border-border" />

      <Playground/>
      <hr className="mx-auto w-3/5 border-t border-border" />

      <Skills/>
      <hr className="mx-auto mb-5 w-3/5 border-t border-border" />

      <a
        href="#top"
        aria-label="Back to top"
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-11 place-items-center rounded-full border border-border bg-background text-foreground shadow-sm hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <ArrowUp aria-hidden="true" className="size-5" />
      </a>

    </div>
  );
}

export default App
