"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SourceButton, ReadMoreButton } from "@/components/button-3d";
import { CheckCircle2, AlertTriangle, Clock, ShieldCheck, ShieldAlert, Gift } from "lucide-react";
import { cn } from "@/lib/utils";

type CardKind = "safe" | "risky" | "free";

type CommonProps = {
  id: string;
  name: string;
  logo: string;
  description: string;
  sourceUrl: string;
  readMoreUrl: string;
  tested: boolean;
  postedAt: string;
  badge?: string;
};

type SafeCardProps = CommonProps & { kind: "safe" };
type RiskyCardProps = CommonProps & { kind: "risky"; riskLevel: "high" | "medium" | "critical" };
type FreeCardProps = CommonProps & { kind: "free"; freeTierLimit: string };

type ContentCardProps = SafeCardProps | RiskyCardProps | FreeCardProps;

const kindConfig = {
  safe: {
    accent: "lime",
    accentBorder: "border-lime/40",
    accentBg: "bg-lime/10",
    accentText: "text-lime",
    Icon: ShieldCheck,
    label: "Safe",
  },
  risky: {
    accent: "red",
    accentBorder: "border-red-500/40",
    accentBg: "bg-red-500/10",
    accentText: "text-red-400",
    Icon: ShieldAlert,
    label: "Risky",
  },
  free: {
    accent: "cyan",
    accentBorder: "border-cyan-400/40",
    accentBg: "bg-cyan-400/10",
    accentText: "text-cyan-300",
    Icon: Gift,
    label: "Free",
  },
} as const;

const riskLevelMap = {
  critical: { label: "Critical risk", color: "bg-red-600 text-white" },
  high: { label: "High risk", color: "bg-orange-500 text-white" },
  medium: { label: "Medium risk", color: "bg-amber-500 text-black" },
} as const;

export function ContentCard(props: ContentCardProps) {
  const cfg = kindConfig[props.kind];
  const KindIcon = cfg.Icon;

  return (
    <Card
      className={cn(
        "card-3d group relative flex flex-col overflow-hidden border-2 bg-card",
        cfg.accentBorder,
      )}
      itemScope
      itemType="https://schema.org/SoftwareApplication"
    >
      {/* Top accent stripe */}
      <div className={cn("h-1 w-full", cfg.accentBg)} />

      {/* Hover glow */}
      <div
        className={cn(
          "pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          cfg.accentBg,
          "blur-2xl -z-10",
        )}
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col p-5">
        {/* Header: logo + name + kind icon */}
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* Logo box — supports custom logo or fallback to first letter */}
            <div
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 overflow-hidden",
                cfg.accentBorder,
                cfg.accentBg,
              )}
            >
              {props.logo ? (
                <img
                  src={props.logo}
                  alt={`${props.name} logo`}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              ) : (
                <span className={cn("text-2xl font-black", cfg.accentText)}>
                  {props.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <h3
                className="truncate text-lg font-black leading-tight"
                itemProp="name"
              >
                {props.name}
              </h3>
              <div className="mt-1 flex items-center gap-1.5">
                <KindIcon
                  className={cn("h-3.5 w-3.5", cfg.accentText)}
                  strokeWidth={2.5}
                />
                <span className={cn("text-[11px] font-bold", cfg.accentText)}>
                  {cfg.label}
                </span>
                <span className="text-muted-foreground text-[11px]">•</span>
                <time
                  className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium"
                  dateTime={props.postedAt}
                >
                  <Clock className="h-3 w-3" />
                  {formatDate(props.postedAt)}
                </time>
              </div>
            </div>
          </div>

          {/* Tested/not-tested tag */}
          {props.tested ? (
            <Badge className="shrink-0 gap-1 bg-lime/15 text-lime border border-lime/40">
              <CheckCircle2 className="h-3 w-3" strokeWidth={2.5} />
              Tested
            </Badge>
          ) : (
            <Badge
              variant="outline"
              className="shrink-0 gap-1 border-amber-500/40 bg-amber-500/10 text-amber-300"
            >
              <AlertTriangle className="h-3 w-3" strokeWidth={2.5} />
              Untested
            </Badge>
          )}
        </div>

        {/* Optional badge */}
        {(props.badge || props.kind === "risky") && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {props.badge && (
              <span
                className={cn(
                  "rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider",
                  cfg.accentBg,
                  cfg.accentText,
                )}
              >
                {props.badge}
              </span>
            )}
            {props.kind === "risky" && (
              <span
                className={cn(
                  "rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider",
                  riskLevelMap[props.riskLevel].color,
                )}
              >
                {riskLevelMap[props.riskLevel].label}
              </span>
            )}
          </div>
        )}

        {/* Description */}
        <p
          className="mb-4 flex-1 text-sm text-muted-foreground leading-relaxed"
          itemProp="description"
        >
          {props.description}
        </p>

        {/* Free tier line for free cards */}
        {props.kind === "free" && (
          <div className="mb-4 flex items-center justify-between rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-3 py-2">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              Free tier
            </span>
            <span className="text-sm font-black text-cyan-300">
              {props.freeTierLimit}
            </span>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <SourceButton href={props.sourceUrl} />
          <ReadMoreButton href={props.readMoreUrl} />
        </div>
      </div>

      <meta itemProp="operatingSystem" content="Web" />
    </Card>
  );
}

function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(d);
  } catch {
    return iso;
  }
}
