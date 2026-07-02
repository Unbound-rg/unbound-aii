"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VideoItem } from "@/lib/site-config";

export function VideoCard({ video }: { video: VideoItem }) {
  return (
    <Card
      className="card-3d group relative flex flex-col overflow-hidden border-2 border-fuchsia-500/30 bg-card hover:border-fuchsia-500/60"
    >
      {/* Thumbnail area */}
      <a
        href={video.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Play video: ${video.title}`}
        className="relative block aspect-video overflow-hidden bg-gradient-to-br from-fuchsia-900/40 via-neutral-900 to-black"
      >
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 bg-dots opacity-30" />
        )}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Duration badge */}
        {video.duration && (
          <Badge className="absolute top-2 right-2 gap-1 bg-black/80 text-white border border-white/10">
            <Clock className="h-3 w-3" />
            {video.duration}
          </Badge>
        )}

        {/* Optional badge */}
        {video.badge && (
          <Badge className="absolute top-2 left-2 bg-fuchsia-500 text-white border border-fuchsia-400">
            {video.badge}
          </Badge>
        )}

        {/* Play button — appears on hover */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-full bg-lime text-black shadow-lime-lg",
              "transition-transform duration-300 group-hover:scale-110",
              "ring-4 ring-lime/30",
            )}
          >
            <Play className="h-6 w-6 mr-0.5" fill="currentColor" strokeWidth={0} />
          </div>
        </div>

        {/* Circular avatar at bottom-left */}
        <div className="absolute -bottom-5 left-4">
          <div className="h-14 w-14 rounded-full border-4 border-card bg-card overflow-hidden ring-2 ring-lime shadow-lime-lg">
            {video.avatar ? (
              <img
                src={video.avatar}
                alt={video.avatarAlt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-lime text-black">
                <Play className="h-5 w-5" fill="currentColor" strokeWidth={0} />
              </div>
            )}
          </div>
        </div>
      </a>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 pt-7">
        <time
          dateTime={video.postedAt}
          className="mb-2 flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium"
        >
          <Clock className="h-3 w-3" />
          {formatDate(video.postedAt)}
        </time>

        <h3 className="mb-3 text-base font-black leading-snug line-clamp-2 group-hover:text-lime transition-colors">
          <a
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0"
          >
            {video.title}
          </a>
        </h3>

        <div className="mt-auto pt-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-fuchsia-400 group-hover:text-fuchsia-300 transition-colors">
            <span>Watch video</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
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
