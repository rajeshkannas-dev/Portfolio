import Image from "next/image";
import { HiOutlineArrowRight, HiOutlineDownload } from "react-icons/hi";

export function Hero() {
  return (
    <section id="home" className="section">
      <div className="container-page grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="mb-5">
            <span className="badge">UI/UX • Product Design • Prototyping</span>
          </div>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
            Hi, I’m <span className="text-brand">Rajeshkanna</span>
            <br />
            UI/UX Designer
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-muted">
            I design clean, premium interfaces and user experiences that feel simple, modern, and easy to use.
            I love turning complex problems into beautiful, usable products.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View projects <HiOutlineArrowRight className="h-5 w-5" />
            </a>
            <a href="#contact" className="btn-secondary">
              Download CV <HiOutlineDownload className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-muted">
            <div>
              <div className="font-semibold text-text">Available for freelance</div>
              <div>Remote • On-site • Contract</div>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-brand/25 via-brand2/15 to-transparent blur-2xl" />
          <div className="card overflow-hidden rounded-full p-3">
            <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(245,124,0,0.22),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(255,167,38,0.18),transparent_55%),#ffffff]">
              <Image
                src="/profile.jpg"
                alt="Profile photo"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 320px, 420px"
              />
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-white/75 px-4 py-3 text-sm shadow-soft backdrop-blur md:block">
            <div className="font-semibold text-text">4+ Years</div>
            <div className="text-muted">Design experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}

