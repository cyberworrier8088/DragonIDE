"use client";

import { useEffect, useState, useSyncExternalStore } from "react";


interface ReleaseAsset {
    id: number;
    name: string;
    size: number;
    browser_download_url: string;
}

interface GitHubRelease {
    id: number;
    tag_name: string;
    name: string | null;
    published_at: string;
    prerelease: boolean;
    assets: ReleaseAsset[];
}

type OsKind = "windows" | "macos" | "linux";

function detectOs(): OsKind {
    if (typeof navigator === "undefined") return "windows";
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("mac")) return "macos";
    if (ua.includes("linux") || ua.includes("x11")) return "linux";
    return "windows";
}

function formatBytes(bytes: number): string {
    if (!bytes) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`;
}


function pickPrimaryAsset(
    assets: ReleaseAsset[],
    os: OsKind
): ReleaseAsset | undefined {

    const extensions = os === "windows" ? [".exe", ".msi"] : os === "macos" ? [".dmg"] : [".appimage", ".deb", ".rpm"];

    for (const extension of extensions) {
        const match = assets.find((asset) => asset.name.toLocaleLowerCase().endsWith(extension));

        if (match) return match;
    }

    return undefined;
}


function subscribeToOs() {
    return () => { };
}

function getServerOs(): OsKind {
    return "windows";
}


export default function DownloadsSection() {
    const [releases, setReleases] = useState<GitHubRelease[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showOlder, setShowOlder] = useState(false);

    const detectedOs = useSyncExternalStore(
        subscribeToOs,
        detectOs,
        getServerOs
    );

    const [osOverride, setOsOverride] = useState<OsKind | null>(null);
    const selectedOs = osOverride ?? detectedOs;

    useEffect(() => {

        let active = true;
        fetch("https://api.github.com/repos/cyberworrier8088/DragonIDE/releases?per_page=20").then((res) => {
            if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
            return res.json() as Promise<GitHubRelease[]>;
        }).then((data) => {
            if (!active) return;
            const published = data.filter((r) => !r.prerelease);
            setReleases(published);
            setLoading(false);
        }).catch((err: unknown) => {
            if (!active) return;
            setError(err instanceof Error ? err.message : "Could not load releases");
            setLoading(false);
        });

        return () => {
            active = false;
        };
    }, []);


    const latest = releases[0];
    const olderReleases = releases.slice(1);
    const availableAssets = latest ? latest.assets.filter((asset) => {
        const name = asset.name.toLowerCase();

        if (selectedOs === "windows") {
            return name.endsWith(".exe") || name.endsWith(".msi");
        }

        if (selectedOs === "macos") {
            return name.endsWith(".dmg");
        }

        return [".appimage", ".deb", ".rpm"].some((ext) =>
            name.endsWith(ext)
        );
    }) : [];

    const primaryAsset = pickPrimaryAsset(availableAssets, selectedOs);

    return (
        <section id="downloads" className="mx-auto max-w-6xl px-6 py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        Download DragonIDE
                    </h2>
                    <p className="mt-2 text-sm text-zinc-400">
                        Direct installer downloads from DragonIDE releases. Windows builds are not code-signed yet—click{" "}
                        <span className="text-zinc-200">More info</span> then{" "}
                        <span className="text-zinc-200">Run anyway</span> if SmartScreen appears.
                    </p>
                </div>

                {/* OS Switcher */}
                <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-900/70 p-1 text-xs">
                    {(["windows", "macos", "linux"] as OsKind[]).map((os) => (
                        <button
                            key={os}
                            type="button"
                            onClick={() => setOsOverride(os)}
                            className={`rounded-md px-3 py-1.5 font-medium capitalize transition-colors ${selectedOs === os
                                ? "bg-[#a78bfa] text-zinc-950"
                                : "text-zinc-400 hover:text-white"
                                }`}
                        >
                            {os === "macos" ? "macOS" : os}
                        </button>
                    ))}
                </div>
            </div>

            {loading && (
                <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-zinc-400">
                    Checking latest release on GitHub...
                </div>
            )}

            {error && (
                <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 text-sm text-zinc-300">
                    Could not fetch release list automatically ({error}).{" "}
                    <a href="https://github.com/cyberworrier8088/DragonIDE/releases/latest" target="_blank" rel="noreferrer" className="text-[#a78bfa] underline">Open latest release assets</a>
                </div>
            )}

            {!loading && !error && releases.length === 0 && (
                <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
                    <p className="text-sm font-medium text-zinc-200">No stable release is available yet.</p>

                    <p className="mt-2 text-sm text-zinc-400">DragonIDE is still being prepared for its next public release.</p>

                    <a href="https://github.com/cyberworrier8088/DragonIDE/releases" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-medium text-[#a78bfa] hover:underline">View all releases</a>
                </div>
            )}

            {latest && (
                <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
                        <div>
                            <span className="inline-block rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 px-3 py-0.5 text-xs font-medium text-[#a78bfa]">Latest • {latest.tag_name}</span>

                            <h3 className="mt-2 text-lg font-semibold text-white">
                                {latest.name || `DragonIDE ${latest.tag_name}`}
                            </h3>
                        </div>

                        {primaryAsset && (
                            <a href={primaryAsset.browser_download_url} download={primaryAsset.name} className="rounded-lg bg-[#a78bfa] px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-[#b794f4] transition-colors">Download {primaryAsset.name} {primaryAsset.size ? ` (${formatBytes(primaryAsset.size)})` : ""}</a>
                        )}
                    </div>

                    {/* All assets in latest release */}
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {availableAssets.map((asset) => (
                            <a key={asset.id} href={asset.browser_download_url} download={asset.name} className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm hover:border-[#a78bfa]/60 transition-colors">
                                <span className="truncate font-mono text-xs text-zinc-200">{asset.name}</span>
                                <span className="ml-3 shrink-0 text-xs text-zinc-400">{formatBytes(asset.size)}</span>
                            </a>
                        ))}
                    </div>

                    {availableAssets.length === 0 && (
                        <p className="mt-4 text-sm text-zinc-400">
                            No installer is available for this operating system in the latest release.{" "}

                            <a href="https://github.com/cyberworrier8088/DragonIDE/releases/latest" target="_blank" rel="noreferrer" className="text-[#a78bfa] underline">View GitHub releases</a>
                        </p>
                    )}

                    {/* Older Releases Toggle & List */}
                    {olderReleases.length > 0 && (
                        <div className="mt-8 border-t border-zinc-800/80 pt-6">
                            <button type="button" onClick={() => setShowOlder((prev) => !prev)} className="text-sm font-medium text-[#a78bfa] hover:underline">
                                {showOlder ? `Hide older releases (${olderReleases.length})` : `Show older releases (${olderReleases.length})`}
                            </button>

                            {showOlder && (
                                <div className="mt-4 space-y-4">
                                    {olderReleases.map((rel) => (
                                        <div key={rel.id} className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="font-mono text-sm font-semibold text-white">{rel.tag_name}</span>

                                                <span className="text-xs text-zinc-500">{new Date(rel.published_at).toLocaleDateString()}</span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {rel.assets.map((asset) => (
                                                    <a key={asset.id} href={asset.browser_download_url} download={asset.name} className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-[#a78bfa]/50 hover:text-white transition-colors">{asset.name} ({formatBytes(asset.size)})</a>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}