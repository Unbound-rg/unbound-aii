"use client";

import { Megaphone, ArrowRight, BarChart3 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button3D } from "@/components/button-3d";

export function Sidebar() {
  const { bannerTitle, bannerText, bannerButtonText, bannerButtonUrl, customTextTitle, customTextBody, stats } =
    siteConfig.sidebar;

  return (
    <aside className="space-y-5">
      {/* ===== Banner Card ===== */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-lime/40 bg-gradient-to-br from-lime/15 via-card to-card p-6 shadow-lime">
        {/* Decorative dots */}
        <div className="bg-dots absolute inset-0 opacity-30 pointer-events-none" />
        {/* Big glow */}
        <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-lime/30 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-black shadow-lime">
            <Megaphone className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <h3 className="text-xl font-black text-lime mb-2">{bannerTitle}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            {bannerText}
          </p>
          <Button3D
            href={bannerButtonUrl}
            variant="lime"
            size="md"
            icon={ArrowRight}
            className="w-full"
          >
            {bannerButtonText}
          </Button3D>
        </div>
      </div>

      {/* ===== Stats Block ===== */}
      <div className="rounded-2xl border-2 border-border bg-card p-5">
        <div className="mb-4 flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-lime" strokeWidth={2.5} />
          <h3 className="text-sm font-black uppercase tracking-wider text-lime">
            Unbound Stats
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-background/60 p-3 text-center"
            >
              <div className="text-2xl font-black text-lime leading-none">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Custom Text Block ===== */}
      <div className="rounded-2xl border-2 border-border bg-card p-5">
        <h3 className="mb-3 text-base font-black text-foreground">
          {customTextTitle}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {customTextBody}
        </p>
      </div>

      {/* ===== Decorative quote ===== */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-lime/30 bg-gradient-to-br from-card to-background p-5">
        <div className="absolute top-2 right-3 text-7xl font-black text-lime/15 leading-none select-none pointer-events-none">
          "
        </div>
        <p className="relative text-sm font-bold italic leading-relaxed text-foreground">
          AI is not the future — it's the present. Whoever doesn't learn today will be left behind tomorrow.
        </p>
        <p className="relative mt-2 text-xs text-lime font-bold">— Unbound</p>
      </div>
    </aside>
  );
}
