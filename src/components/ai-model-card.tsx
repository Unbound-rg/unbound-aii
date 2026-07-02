"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";
import type { AIModel } from "@/lib/ai-models";

export function AIModelCard({ model }: { model: AIModel }) {
  return (
    <Card
      className="group relative overflow-hidden border border-border/60 bg-card/60 backdrop-blur-sm transition-all duration-300 hover:border-border hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
      itemScope
      itemType="https://schema.org/SoftwareApplication"
    >
      {/* Gradient glow on hover */}
      <div
        className={`pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${model.gradient} blur-xl -z-10 opacity-20`}
        aria-hidden="true"
      />

      <div className="flex flex-col h-full p-6">
        {/* Header: icon + name + badge */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${model.gradient} text-2xl shadow-lg`}
            >
              <span aria-hidden="true">{model.emoji}</span>
            </div>
            <div>
              <h3
                className="text-lg font-bold leading-tight"
                itemProp="name"
              >
                {model.name}
              </h3>
              <p className="text-xs text-muted-foreground" itemProp="applicationCategory">
                {model.categoryFa}
              </p>
            </div>
          </div>
          {model.badge && (
            <Badge
              variant="secondary"
              className="shrink-0 gap-1 bg-primary/10 text-primary border-primary/20"
            >
              <Sparkles className="h-3 w-3" />
              {model.badge}
            </Badge>
          )}
        </div>

        {/* Description */}
        <p
          className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1"
          itemProp="description"
        >
          {model.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-1.5 mb-5" aria-label="ویژگی‌ها">
          {model.features.map((feature) => (
            <span
              key={feature}
              className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Referral link */}
        <Button
          asChild
          className="w-full group/btn"
          size="lg"
        >
          <a
            href={model.referralUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            itemProp="url"
            aria-label={`${model.referralLabel} - باز شدن در تب جدید`}
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
          >
            <span>{model.referralLabel}</span>
            <ArrowLeft className="h-4 w-4 transition-transform group-hover/btn:-translate-x-1" />
          </a>
        </Button>
      </div>

      {/* Hidden meta for SEO */}
      <meta itemProp="operatingSystem" content="Web" />
    </Card>
  );
}
