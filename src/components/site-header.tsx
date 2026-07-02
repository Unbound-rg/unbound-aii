"use client";

import { Zap, Send, Instagram, Twitter, Youtube, Github, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type SocialKey = keyof typeof siteConfig.social;

const socialIcons: Record<
  SocialKey,
  { icon: typeof Send; label: string; hover: string }
> = {
  telegram: {
    icon: Send,
    label: "Telegram",
    hover: "hover:bg-[#0088cc] hover:border-[#0088cc] hover:text-white",
  },
  instagram: {
    icon: Instagram,
    label: "Instagram",
    hover:
      "hover:bg-gradient-to-br hover:from-fuchsia-500 hover:to-amber-400 hover:border-transparent hover:text-white",
  },
  twitter: {
    icon: Twitter,
    label: "Twitter",
    hover: "hover:bg-black hover:text-white",
  },
  youtube: {
    icon: Youtube,
    label: "YouTube",
    hover: "hover:bg-[#ff0000] hover:border-[#ff0000] hover:text-white",
  },
  github: {
    icon: Github,
    label: "GitHub",
    hover: "hover:bg-white hover:text-black",
  },
  email: {
    icon: Mail,
    label: "Email",
    hover: "hover:bg-lime hover:text-black hover:border-lime",
  },
};

export function SiteHeader() {
  const { brandName, brandTagline, social, lastUpdated } = siteConfig;

  const socials = (Object.keys(social) as SocialKey[]).filter(
    (k) => social[k],
  );

  return (
    <header className="sticky top-0 z-50 border-b-2 border-lime/20 bg-background/85 backdrop-blur-xl">
      {/* Top thin strip with brand pulse */}
      <div className="h-1 w-full bg-gradient-to-r from-lime via-lime-dark to-lime bg-[length:200%_100%] animate-marquee" />

      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <a href="/" className="group flex items-center gap-3 shrink-0">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-lime text-black shadow-lime">
              <Zap
                className="h-5 w-5 transition-transform group-hover:scale-110"
                fill="currentColor"
                strokeWidth={2.5}
              />
              <span className="absolute -inset-px rounded-xl ring-2 ring-lime/30 animate-pulse-ring" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tight text-lime">
                {brandName}
              </span>
              <span className="text-[10px] text-muted-foreground font-medium">
                {brandTagline}
              </span>
            </div>
          </a>

          {/* Nav (desktop) */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: "Safe", target: "safe" },
              { label: "Risky", target: "risky" },
              { label: "Free", target: "free" },
              { label: "Videos", target: "videos" },
              { label: "About", target: "about" },
            ].map((item) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                className="rounded-md px-3 py-1.5 text-sm font-bold text-muted-foreground transition-colors hover:bg-lime/10 hover:text-lime"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Last updated badge */}
          <div className="hidden lg:flex items-center gap-2 rounded-full border border-lime/30 bg-lime/5 px-3 py-1.5 text-xs font-semibold text-lime">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            <span>Last updated: {formatDate(lastUpdated)}</span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-1.5">
            {socials.map((key) => {
              const cfg = socialIcons[key];
              const Icon = cfg.icon;
              return (
                <a
                  key={key}
                  href={social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={cfg.label}
                  title={cfg.label}
                  className={cn(
                    "btn-3d flex h-9 w-9 items-center justify-center rounded-lg border-2 border-border bg-card text-muted-foreground transition-colors",
                    cfg.hover,
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.2} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}

function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(d);
  } catch {
    return iso;
  }
}
