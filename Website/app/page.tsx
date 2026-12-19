import Link from "next/link"
import DownloadsSection from "./components/DownloadsSection";
import HeroSection from "./components/HeroSection";
import FeaturesMotion from "./components/FeaturesMotion";

const FEATURES = [
  {
    title: "1.2 MB Windows installer",
    description: "Built with Tauri 2 and Rust using plain HTML, CSS, and JS--no bundled browser or node_modules.",
  },
  {
    title: "Run Rust, JS & Python",
    description: "Execute file directly with output in an integrated terminal, plus drag-to-reorder tabs and regex search.",
  },
  {
    title: "Built-In Source Control",
    description: "Review changes, stage, unstage, commit, push, pull, and initialize repositories right inside the editor.",
  },
  {
    title: "Phone Mode Over Wi-Fi",
    description: "Open the editor from your phone browser via QR code while files, Git, and execution stay on your laptop."
  },
  {
    title: "AI Ghost-Text Autocomplete",
    description: "Accept inline suggestions with Tab using your own API key or a local model via Ollama or LM Studio.",
  },
  {
    title: "Themes & File Safety",
    description: "Eight themes (including window acrylic blur), English/Spanish UI, CRLF preservation, and unsaved-file guards.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100">


      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-bold tracking-tight text-white">Dragon<span className="text-[#a78bfa]">IDE</span></Link>

          <nav aria-label="Main navigation" className="flex items-center gap-2 text-xs sm:gap-6 sm:text-sm">

            <a href="#features" className="hidden sm:inline text-zinc-400 transition-colors hover:text-white">Features</a>

            <a href="#downloads" className="inline-flex min-h-10 items-center rounded-md bg-[#a78bfa] px-3 font-semibold text-zinc-950 transition-colors hover:bg-[#c4b5fd]">Download</a>

            <a href="https://github.com/cyberworrier8088/DragonIDE" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center rounded-md border border-zinc-800 bg-zinc-900 px-3 text-zinc-200 transition-colors hover:border-[#a78bfa]/60 sm:min-h-0 sm:py-1.5">GitHub</a>
          </nav>

        </div>
      </header >

      <main className="flex-1">

        <HeroSection />

        <section id="features" className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">

          <FeaturesMotion />

          <div className="grid gap-8 border-t border-zinc-700/70 pt-7 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#a78bfa]">
                01 / The editor
              </p>
            </div>

            <div>
              <h2 className="features-heading max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
                Tools you need.
                <span className="block text-zinc-500">Nothing you don&apos;t.</span>

              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400">
                The essentials for writing, running, and managing code, in one lightweight editor.
              </p>
            </div>
          </div>

          <div className="mt-20 divide-y divide-zinc-800 border-y border-zinc-800">
            {FEATURES.map((features, index) => (
              <article key={features.title} className="feature-row grid gap-3 py-8 md:grid-cols-[80px_minmax(0,1fr)_minmax(0,0.9fr)] md:items-baseline md:gap-8 md:py-10">

                <span className="font-mono text-xs text-[#a78bfa]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="text-xl font-medium tracking-tight text-white sm:text-2xl">
                  {features.title}
                </h3>

                <p className="max-w-md text-sm leading-7 text-zinc-400">
                  {features.description}
                </p>

              </article>
            ))}

          </div>

        </section>

        <DownloadsSection />
      </main>
    </div >
  );
}