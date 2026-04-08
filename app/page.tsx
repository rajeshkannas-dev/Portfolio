import { Navbar } from "@/components/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { PremiumTools } from "@/components/sections/PremiumTools";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <PremiumTools />
        <Contact />
      </main>

      <footer className="border-t border-border bg-white/40 py-10">
        <div className="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-sm text-muted">© {new Date().getFullYear()} Rajeshkanna. All rights reserved.</div>
          <div className="flex items-center gap-5 text-sm font-semibold">
            <a className="link" href="#home">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

