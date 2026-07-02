"use client";

import { useState } from "react";
import { AlertTriangle, Info, CheckCircle2, AlertOctagon, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const variantConfig = {
  warning: {
    icon: AlertTriangle,
    bg: "bg-amber-500/10",
    border: "border-amber-500/40",
    text: "text-amber-300",
    iconColor: "text-amber-400",
    ring: "shadow-[0_0_24px_-4px_rgba(245,158,11,0.4)]",
  },
  info: {
    icon: Info,
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/40",
    text: "text-cyan-300",
    iconColor: "text-cyan-400",
    ring: "shadow-[0_0_24px_-4px_rgba(6,182,212,0.4)]",
  },
  success: {
    icon: CheckCircle2,
    bg: "bg-lime/10",
    border: "border-lime/40",
    text: "text-lime",
    iconColor: "text-lime",
    ring: "shadow-[0_0_24px_-4px_rgba(198,255,52,0.4)]",
  },
  danger: {
    icon: AlertOctagon,
    bg: "bg-red-500/10",
    border: "border-red-500/40",
    text: "text-red-300",
    iconColor: "text-red-400",
    ring: "shadow-[0_0_24px_-4px_rgba(239,68,68,0.4)]",
  },
} as const;

export function AlertBar() {
  const [dismissed, setDismissed] = useState(false);
  if (!siteConfig.alert.enabled || dismissed) return null;

  const v = variantConfig[siteConfig.alert.variant];
  const Icon = v.icon;

  return (
    <div
      role="alert"
      className={cn(
        "relative border-b-2 backdrop-blur-md",
        v.bg,
        v.border,
        v.ring,
      )}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-black/40 ring-1",
              v.border,
              v.iconColor,
            )}
          >
            <Icon className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <p
            className={cn(
              "flex-1 text-sm leading-relaxed font-medium",
              v.text,
            )}
          >
            {siteConfig.alert.text}
          </p>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss alert"
            className={cn(
              "shrink-0 rounded-md p-1.5 transition-colors hover:bg-black/30",
              v.text,
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
