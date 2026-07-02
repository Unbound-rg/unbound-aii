"use client";

import { ShieldCheck, ShieldAlert, Gift, Video } from "lucide-react";
import { cn } from "@/lib/utils";

export type TabId = "safe" | "risky" | "free" | "videos";

type TabDef = {
  id: TabId;
  label: string;
  short: string;
  icon: typeof ShieldCheck;
  accent: string;
  activeBg: string;
  activeText: string;
  activeShadow: string;
};

export function TabNav({
  active,
  onChange,
  counts,
}: {
  active: TabId;
  onChange: (id: TabId) => void;
  counts: Record<TabId, number>;
}) {
  const tabs: TabDef[] = [
    {
      id: "safe",
      label: "Safe Platforms",
      short: "Safe",
      icon: ShieldCheck,
      accent: "border-lime",
      activeBg: "bg-lime",
      activeText: "text-black",
      activeShadow: "shadow-[0_4px_0_0_#7ba61d]",
    },
    {
      id: "risky",
      label: "Risky Platforms",
      short: "Risky",
      icon: ShieldAlert,
      accent: "border-red-500",
      activeBg: "bg-red-500",
      activeText: "text-white",
      activeShadow: "shadow-[0_4px_0_0_#7f1d1d]",
    },
    {
      id: "free",
      label: "Free Models",
      short: "Free",
      icon: Gift,
      accent: "border-cyan-400",
      activeBg: "bg-cyan-400",
      activeText: "text-black",
      activeShadow: "shadow-[0_4px_0_0_#155e75]",
    },
    {
      id: "videos",
      label: "Videos",
      short: "Videos",
      icon: Video,
      accent: "border-fuchsia-500",
      activeBg: "bg-fuchsia-500",
      activeText: "text-white",
      activeShadow: "shadow-[0_4px_0_0_#6b21a8]",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3" role="tablist">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={cn(
              "btn-3d group relative flex items-center gap-2.5 overflow-hidden rounded-xl border-2 px-3 py-3 sm:px-4 sm:py-3.5 text-left transition-all",
              isActive
                ? cn(
                    tab.activeBg,
                    tab.activeText,
                    tab.activeShadow,
                    "border-transparent",
                  )
                : "bg-card text-muted-foreground border-border shadow-[0_4px_0_0_#171717] hover:border-lime/40 hover:text-foreground",
            )}
          >
            <div
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-2",
                isActive
                  ? "bg-black/20 ring-black/20"
                  : "bg-background ring-border group-hover:ring-lime/30",
              )}
            >
              <Icon
                className="h-5 w-5"
                strokeWidth={2.5}
              />
            </div>
            <div className="flex flex-col leading-tight min-w-0 flex-1">
              <span className="text-xs sm:text-sm font-black truncate">
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.short}</span>
              </span>
              <span
                className={cn(
                  "text-[10px] font-bold",
                  isActive ? "text-black/70" : "text-muted-foreground/70",
                )}
              >
                {counts[tab.id]} items
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
