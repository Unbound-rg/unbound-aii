"use client";

import { cn } from "@/lib/utils";
import { ExternalLink, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Variant = "lime" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

type Button3DProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

const variantStyles: Record<Variant, string> = {
  lime: "bg-lime text-black border-lime-dark shadow-[0_4px_0_0_#7ba61d] hover:shadow-[0_6px_0_0_#7ba61d] hover:brightness-105 active:shadow-[0_2px_0_0_#7ba61d]",
  outline:
    "bg-transparent text-lime border-2 border-lime shadow-[0_4px_0_0_rgba(198,255,52,0.4)] hover:shadow-[0_6px_0_0_rgba(198,255,52,0.5)] hover:bg-lime/5 active:shadow-[0_2px_0_0_rgba(198,255,52,0.4)]",
  ghost:
    "bg-white/5 text-white border border-white/10 shadow-[0_4px_0_0_rgba(255,255,255,0.1)] hover:shadow-[0_6px_0_0_rgba(255,255,255,0.15)] hover:bg-white/10 active:shadow-[0_2px_0_0_rgba(255,255,255,0.1)]",
  dark: "bg-neutral-900 text-lime border border-neutral-700 shadow-[0_4px_0_0_#171717] hover:shadow-[0_6px_0_0_#171717] hover:bg-neutral-800 active:shadow-[0_2px_0_0_#171717]",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-sm gap-2",
  lg: "px-6 py-3 text-base gap-2",
};

export function Button3D({
  href,
  children,
  variant = "lime",
  size = "md",
  icon: Icon,
  external = true,
  className,
  ariaLabel,
}: Button3DProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer sponsored" : undefined}
      aria-label={ariaLabel}
      className={cn(
        "btn-3d inline-flex items-center justify-center rounded-lg border-2 font-bold uppercase tracking-wide select-none",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {Icon && <Icon className="h-4 w-4" strokeWidth={2.5} />}
      <span>{children}</span>
    </a>
  );
}

// Specialized presets for the cards
export function SourceButton({
  href,
  label = "Source",
}: {
  href: string;
  label?: string;
}) {
  return (
    <Button3D
      href={href}
      variant="lime"
      size="md"
      icon={ExternalLink}
      ariaLabel={`${label} — opens in new tab`}
    >
      {label}
    </Button3D>
  );
}

export function ReadMoreButton({
  href,
  label = "Read more",
}: {
  href: string;
  label?: string;
}) {
  return (
    <Button3D
      href={href}
      variant="outline"
      size="md"
      icon={BookOpen}
      ariaLabel={`${label} — opens in new tab`}
    >
      {label}
    </Button3D>
  );
}
