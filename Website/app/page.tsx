import Link from "next/link"
import DownloadsSection from "./components/DownloadsSection";
import HeroSection from "./components/HeroSection";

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

          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>

            <a href="#downloads" className="hover:text-white transition-colors">Downloads</a>

            <a href="https://github.com/cyberworrier8088/DragonIDE" target="_blank" rel="noreferrer" className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-zinc-200 hover:border-[#a78bfa]/60 transition-colors">GitHub</a>
          </nav>
        </div>
      </header>

      <main className="flex-1">

        <HeroSection/>

        <section id="features" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">What DragonIDE Does</h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((Item) => (
              <div key={Item.title} className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6">
              <h3 className="text-base font-semibold text-white">{Item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{Item.description}</p> 
              </div>                     
            ))}
          </div>
        </section>

        <DownloadsSection/>
      </main>
    </div>
  );
}