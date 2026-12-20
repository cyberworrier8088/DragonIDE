# DragonIDE Website

The official website for DragonIDE, a lightweight desktop code editor built with Rust and Tauri.

Website: https://dragonide.app

## Description

DragonIDE's website lets visitors explore the editor's features, watch a product demo, and download the latest releases for Windows, macOS, and Linux.

Built with Next.js, TypeScript, Tailwind CSS, and GSAP, the site includes animated sections, a custom cursor, smooth scrolling, and a draggable background music player. Installer information is fetched from GitHub Releases.

### Screenshots

Add at least one screenshot of the live DragonIDE website here.

## Getting Started

### Dependencies

- Node.js
- npm
- A modern web browser

### Installing

Clone the repository:

```bash
git clone https://github.com/cyberworrier8088/DragonIDE.git
```

Navigate to the website directory:

```bash
cd DragonIDE/Website
```

Install dependencies:

```bash
npm install
```

### Executing program

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

To create and run a production build:

```bash
npm run build
npm run start
```

To check the code with ESLint:

```bash
npm run lint
```

## Help

**Website does not start**

Check that Node.js and npm are installed, then run `npm install` inside the `Website` directory.

**Downloads are not loading**

The download section requests release information from GitHub. Check your internet connection or visit the [DragonIDE releases page](https://github.com/cyberworrier8088/DragonIDE/releases).

**Background music does not start automatically**

Browsers may block audio playback until the visitor interacts with the page. Use the music player's play button.

**Animations are reduced or disabled**

Some animations respect your operating system's reduced-motion preference.

For other problems, [open a GitHub issue](https://github.com/cyberworrier8088/DragonIDE/issues).

## License

This project is licensed under the MIT License. See the [LICENSE](https://github.com/cyberworrier8088/DragonIDE/blob/main/LICENSE) file for details.
