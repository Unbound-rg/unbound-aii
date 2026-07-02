"use client";

import { useMemo, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { SiteHeader } from "@/components/site-header";
import { AlertBar } from "@/components/alert-bar";
import { Sidebar } from "@/components/sidebar";
import { TabNav, type TabId } from "@/components/tab-nav";
import { ContentCard } from "@/components/content-card";
import { VideoCard } from "@/components/video-card";
import { Search, X, Flame, Zap } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("safe");
  const [query, setQuery] = useState("");

  const counts: Record<TabId, number> = {
    safe: siteConfig.safePlatforms.length,
    risky: siteConfig.riskyPlatforms.length,
    free: siteConfig.freeModels.length,
    videos: siteConfig.videos.length,
  };

  // Filter logic
  const filteredSafe = useMemo(
    () => filterItems(siteConfig.safePlatforms, query),
    [query],
  );
  const filteredRisky = useMemo(
    () => filterItems(siteConfig.riskyPlatforms, query),
    [query],
  );
  const filteredFree = useMemo(
    () => filterItems(siteConfig.freeModels, query),
    [query],
  );
  const filteredVideos = useMemo(
    () =>
      siteConfig.videos.filter(
        (v) =>
          query.trim() === "" ||
          v.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  const activeCount = {
    safe: filteredSafe.length,
    risky: filteredRisky.length,
    free: filteredFree.length,
    videos: filteredVideos.length,
  }[activeTab];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute right-1/3 top-0 h-[500px] w-[700px] translate-x-1/2 rounded-full bg-lime/8 blur-3xl" />
        <div className="absolute left-0 top-1/2 h-[400px] w-[400px] rounded-full bg-fuchsia-600/5 blur-3xl" />
      </div>

      <SiteHeader />
      <AlertBar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          {/* HERO */}
          <section className="mb-10 text-center md:mb-14 relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/5 px-4 py-1.5 text-xs font-bold text-lime mb-5">
              <Flame className="h-3.5 w-3.5" fill="currentColor" />
              <span>The most up-to-date AI directory</span>
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]">
              <span className="block">Discover the world of AI</span>
              <span className="text-lime-gradient">without limits</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
              {siteConfig.brandName} is an independent guide to safe platforms, risky tools, free models, and video tutorials in the AI space. Everything you need — all in one place.
            </p>

            {/* Search bar */}
            <div className="mx-auto mt-8 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-lime" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search across all platforms and videos..."
                  aria-label="Global search"
                  className="h-14 w-full rounded-2xl border-2 border-lime/30 bg-card/80 pl-12 pr-12 text-base font-medium text-foreground shadow-lime outline-none backdrop-blur transition-all placeholder:text-muted-foreground focus:border-lime focus:shadow-lime-lg"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground hover:bg-lime/10 hover:text-lime transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* MAIN LAYOUT — content + sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 lg:gap-8">
            {/* ===== MAIN CONTENT ===== */}
            <div id="about" className="space-y-6 scroll-mt-20">
              {/* Tabs */}
              <TabNav active={activeTab} onChange={setActiveTab} counts={counts} />

              {/* Active count + section heading */}
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-lime" fill="currentColor" />
                  <h2 className="text-lg font-black">
                    {sectionTitle(activeTab)}
                  </h2>
                </div>
                <span className="text-xs font-bold text-muted-foreground">
                  {activeCount} items shown
                </span>
              </div>

              {/* Tab panel */}
              <div
                id={`panel-${activeTab}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeTab}`}
                className="animate-slide-up"
                key={activeTab + query} // re-trigger animation on tab change
              >
                {activeTab === "safe" && (
                  <Grid>
                    {filteredSafe.length === 0 ? (
                      <EmptyState query={query} />
                    ) : (
                      filteredSafe.map((item) => (
                        <ContentCard key={item.id} {...item} kind="safe" />
                      ))
                    )}
                  </Grid>
                )}

                {activeTab === "risky" && (
                  <Grid>
                    {filteredRisky.length === 0 ? (
                      <EmptyState query={query} />
                    ) : (
                      filteredRisky.map((item) => (
                        <ContentCard key={item.id} {...item} kind="risky" />
                      ))
                    )}
                  </Grid>
                )}

                {activeTab === "free" && (
                  <Grid>
                    {filteredFree.length === 0 ? (
                      <EmptyState query={query} />
                    ) : (
                      filteredFree.map((item) => (
                        <ContentCard key={item.id} {...item} kind="free" />
                      ))
                    )}
                  </Grid>
                )}

                {activeTab === "videos" && (
                  <VideoGrid>
                    {filteredVideos.length === 0 ? (
                      <EmptyState query={query} />
                    ) : (
                      filteredVideos.map((video) => (
                        <VideoCard key={video.id} video={video} />
                      ))
                    )}
                  </VideoGrid>
                )}
              </div>
            </div>

            {/* ===== SIDEBAR ===== */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Sidebar />
            </div>
          </div>
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="mt-auto border-t-2 border-lime/20 bg-card/40">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand col */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-black">
                  <Zap className="h-4 w-4" fill="currentColor" />
                </div>
                <span className="font-black text-lime">{siteConfig.brandName}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {siteConfig.brandTagline}. An independent AI directory for everyone.
              </p>
            </div>

            {/* Links col */}
            <div>
              <h4 className="mb-3 text-sm font-black uppercase tracking-wider text-lime">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#safe" className="hover:text-lime transition-colors">Safe Platforms</a></li>
                <li><a href="#risky" className="hover:text-lime transition-colors">Risky Platforms</a></li>
                <li><a href="#free" className="hover:text-lime transition-colors">Free Models</a></li>
                <li><a href="#videos" className="hover:text-lime transition-colors">Videos</a></li>
                <li><a href="#about" className="hover:text-lime transition-colors">About Unbound</a></li>
              </ul>
            </div>

            {/* Disclaimer col */}
            <div>
              <h4 className="mb-3 text-sm font-black uppercase tracking-wider text-lime">
                Important Note
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All information on this site is provided based on the {siteConfig.brandName} team's research and experience. This content is not financial or legal advice. Always verify a platform's terms before use. Some links are referral links.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-border pt-5 text-xs text-muted-foreground">
            <span>
              © {new Date().getFullYear()} {siteConfig.brandName} — All rights reserved.
            </span>
            <span>Built with ❤️ and AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ===== Helpers =====

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5">
      {children}
    </div>
  );
}

function VideoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {children}
    </div>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <div className="col-span-full mx-auto max-w-md py-16 text-center">
      <div className="text-6xl mb-4" aria-hidden="true">
        🔍
      </div>
      <h3 className="text-lg font-black mb-2">No results found</h3>
      <p className="text-sm text-muted-foreground">
        {query ? (
          <>
            Nothing found for <span className="text-lime font-bold">"{query}"</span>. Try another search.
          </>
        ) : (
          "No items added yet. Coming soon!"
        )}
      </p>
    </div>
  );
}

function sectionTitle(tab: TabId): string {
  switch (tab) {
    case "safe":
      return "Safe Platforms";
    case "risky":
      return "Risky Platforms";
    case "free":
      return "Free Models";
    case "videos":
      return "Video Tutorials";
  }
}

function filterItems<
  T extends { name: string; description: string; badge?: string },
>(items: T[], query: string): T[] {
  if (query.trim() === "") return items;
  const q = query.toLowerCase();
  return items.filter(
    (i) =>
      i.name.toLowerCase().includes(q) ||
      i.description.toLowerCase().includes(q) ||
      (i.badge?.toLowerCase().includes(q) ?? false),
  );
}
