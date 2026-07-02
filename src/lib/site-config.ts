/**
 * ============================================================
 *  UNBOUND — Site Configuration (Editable Content)
 * ============================================================
 *
 *  This is the ONLY file you need to edit to change site content.
 *  Everything — the top alert banner, sidebar banner, social
 *  links, items in each tab, and videos — is defined here.
 *
 *  HOW TO EDIT:
 *  - To add a new item: append a new object to the relevant
 *    array (mind the commas).
 *  - To delete: remove the entire object.
 *  - The `id` field must be unique.
 *  - Dates are in ISO format: "YYYY-MM-DD".
 *  - Empty string ("") for `logo` means: show first letter instead.
 *
 *  After saving, the site auto-updates within ~2 minutes when
 *  deployed on Vercel/Netlify.
 * ============================================================
 */

export type SafePlatform = {
  id: string;
  name: string;
  logo: string;          // URL or path. Empty = use first letter.
  description: string;
  sourceUrl: string;
  readMoreUrl: string;
  tested: boolean;       // true = tested, false = untested
  postedAt: string;      // YYYY-MM-DD
  badge?: string;
};

export type RiskyPlatform = {
  id: string;
  name: string;
  logo: string;
  description: string;
  sourceUrl: string;
  readMoreUrl: string;
  tested: boolean;
  postedAt: string;
  riskLevel: "high" | "medium" | "critical";
  badge?: string;
};

export type FreeModel = {
  id: string;
  name: string;
  logo: string;
  description: string;
  sourceUrl: string;
  readMoreUrl: string;
  tested: boolean;
  postedAt: string;
  freeTierLimit: string;
  badge?: string;
};

export type VideoItem = {
  id: string;
  title: string;
  thumbnail: string;     // Rectangular video thumbnail image
  avatar: string;        // Circular avatar/creator image
  avatarAlt: string;
  videoUrl: string;      // Where clicking the card goes
  postedAt: string;
  duration?: string;
  badge?: string;
};

export type SiteConfig = {
  brandName: string;
  brandTagline: string;
  lastUpdated: string;
  alert: {
    enabled: boolean;
    text: string;
    variant: "warning" | "info" | "success" | "danger";
  };
  social: {
    telegram?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    github?: string;
    email?: string;
  };
  sidebar: {
    bannerTitle: string;
    bannerText: string;
    bannerButtonText: string;
    bannerButtonUrl: string;
    customTextTitle: string;
    customTextBody: string;
    stats: { label: string; value: string }[];
  };
  safePlatforms: SafePlatform[];
  riskyPlatforms: RiskyPlatform[];
  freeModels: FreeModel[];
  videos: VideoItem[];
};

export const siteConfig: SiteConfig = {
  brandName: "Unbound",
  brandTagline: "Your unfiltered guide to AI",
  lastUpdated: "2026-07-02",

  // ===== Top Alert Bar (above everything) =====
  alert: {
    enabled: true,
    text: "This directory is independently maintained. Some links are referral links that may earn Unbound a commission. Always verify each platform's terms before use.",
    variant: "warning",
  },

  // ===== Header Social Links =====
  social: {
    telegram: "https://t.me/unbound",
    instagram: "https://instagram.com/unbound",
    twitter: "https://x.com/unbound",
    youtube: "https://youtube.com/@unbound",
    github: "https://github.com/unbound",
    email: "mailto:hello@unbound.example.com",
  },

  // ===== Right Sidebar =====
  sidebar: {
    bannerTitle: "Join the Unbound Newsletter",
    bannerText:
      "Get the latest AI platforms, security alerts, and tutorials delivered weekly — straight to your Telegram inbox.",
    bannerButtonText: "Join the channel",
    bannerButtonUrl: "https://t.me/unbound",
    customTextTitle: "Why Unbound?",
    customTextBody:
      "We cut through AI hype. Every platform is reviewed, risks are flagged, and direct access links are provided. Our mission: make choosing the right AI tool simple, safe, and fast.",
    stats: [
      { label: "Safe platforms", value: "24+" },
      { label: "Risky platforms", value: "12+" },
      { label: "Free models", value: "30+" },
      { label: "Video tutorials", value: "50+" },
    ],
  },

  // ===== Tab 1: Safe Platforms =====
  safePlatforms: [
    {
      id: "chatgpt",
      name: "ChatGPT",
      logo: "",
      description:
        "OpenAI's flagship chatbot powered by GPT-4o. Excellent for text generation, coding, translation, and multimodal conversations (image, voice). The most popular general-purpose AI assistant.",
      sourceUrl: "https://chat.openai.com",
      readMoreUrl: "https://openai.com/chatgpt",
      tested: true,
      postedAt: "2026-06-28",
      badge: "Most popular",
    },
    {
      id: "claude",
      name: "Claude",
      logo: "",
      description:
        "Anthropic's chatbot powered by Claude 3.5 Sonnet. Excels at long-context comprehension and natural writing. The top choice for writers, researchers, and developers who need nuanced output.",
      sourceUrl: "https://claude.ai",
      readMoreUrl: "https://anthropic.com",
      tested: true,
      postedAt: "2026-06-26",
      badge: "Best for writing",
    },
    {
      id: "gemini",
      name: "Google Gemini",
      logo: "",
      description:
        "Google's multimodal model with text, image, and video processing. Deep integration with Google services (Docs, Gmail, Drive) and live web search access for up-to-date answers.",
      sourceUrl: "https://gemini.google.com",
      readMoreUrl: "https://deepmind.google/technologies/gemini/",
      tested: true,
      postedAt: "2026-06-24",
    },
    {
      id: "perplexity",
      name: "Perplexity",
      logo: "",
      description:
        "AI-powered search engine with cited answers. Excellent for research, news, and finding up-to-date information with verifiable sources. Each answer includes clickable references.",
      sourceUrl: "https://www.perplexity.ai",
      readMoreUrl: "https://perplexity.ai/hub",
      tested: true,
      postedAt: "2026-06-22",
      badge: "Research king",
    },
    {
      id: "notion-ai",
      name: "Notion AI",
      logo: "",
      description:
        "AI assistant built into Notion for writing, summarization, translation, and knowledge management. Best for teams and individuals already using Notion as their workspace.",
      sourceUrl: "https://www.notion.so/product/ai",
      readMoreUrl: "https://notion.so/help/guides",
      tested: false,
      postedAt: "2026-06-20",
    },
    {
      id: "cursor",
      name: "Cursor",
      logo: "",
      description:
        "AI-native code editor powered by Claude and GPT-4. Smart code completion, refactoring, debugging, and codebase-aware chat. The most popular IDE for modern developers.",
      sourceUrl: "https://www.cursor.com",
      readMoreUrl: "https://cursor.com/docs",
      tested: true,
      postedAt: "2026-06-18",
      badge: "For coders",
    },
  ],

  // ===== Tab 2: Risky Platforms =====
  riskyPlatforms: [
    {
      id: "deepfake-tool-x",
      name: "DeepFake Tool X",
      logo: "",
      description:
        "Tools that generate fake videos using people's faces without consent. Using such tools may violate privacy laws and constitute a crime in many jurisdictions. Avoid entirely.",
      sourceUrl: "#",
      readMoreUrl: "#",
      tested: false,
      postedAt: "2026-06-30",
      riskLevel: "critical",
      badge: "Critical risk",
    },
    {
      id: "free-chatbot-leech",
      name: "Free Chatbot Leech",
      logo: "",
      description:
        "Services claiming free GPT access but actually harvest user data and sell it to third-party Telegram accounts. If it sounds too good to be true, it usually is.",
      sourceUrl: "#",
      readMoreUrl: "#",
      tested: false,
      postedAt: "2026-06-27",
      riskLevel: "high",
    },
    {
      id: "ai-invest-bot",
      name: "AI Invest Bot",
      logo: "",
      description:
        "Telegram bots promising guaranteed returns using 'AI'. These are Ponzi schemes. Never deposit real money — you will lose it. Report and block immediately.",
      sourceUrl: "#",
      readMoreUrl: "#",
      tested: true,
      postedAt: "2026-06-25",
      riskLevel: "critical",
      badge: "Scam",
    },
    {
      id: "shady-image-gen",
      name: "Shady Image Gen",
      logo: "",
      description:
        "Image generators that quietly use your uploaded images to train their public datasets without disclosure. Your private photos could end up in someone else's output.",
      sourceUrl: "#",
      readMoreUrl: "#",
      tested: false,
      postedAt: "2026-06-23",
      riskLevel: "medium",
    },
    {
      id: "ai-trading-app",
      name: "AI Trading App",
      logo: "",
      description:
        "Mobile apps claiming AI-powered market analysis. They lack regulatory licenses and target users' banking information. Delete immediately if installed.",
      sourceUrl: "#",
      readMoreUrl: "#",
      tested: true,
      postedAt: "2026-06-21",
      riskLevel: "high",
    },
  ],

  // ===== Tab 3: Free Models =====
  freeModels: [
    {
      id: "hugging-chat",
      name: "HuggingChat",
      logo: "",
      description:
        "Free chatbot by Hugging Face powered by open-source models like Llama 3 and Mistral. No daily limits, completely free, and you can switch between models.",
      sourceUrl: "https://huggingface.co/chat",
      readMoreUrl: "https://huggingface.co/blog",
      tested: true,
      postedAt: "2026-06-29",
      freeTierLimit: "Unlimited",
      badge: "Open source",
    },
    {
      id: "gemini-free",
      name: "Gemini Free Tier",
      logo: "",
      description:
        "Free Gemini tier with access to the Flash model. Great for everyday use, fast, and doesn't require a credit card. Generous rate limits for personal projects.",
      sourceUrl: "https://gemini.google.com",
      readMoreUrl: "https://ai.google.dev/pricing",
      tested: true,
      postedAt: "2026-06-27",
      freeTierLimit: "15 req/min",
    },
    {
      id: "copilot-free",
      name: "Microsoft Copilot Free",
      logo: "",
      description:
        "Free Copilot tier with GPT-4 access and DALL-E image generation. Available via browser or mobile app. Ad-supported but generous for casual users.",
      sourceUrl: "https://copilot.microsoft.com",
      readMoreUrl: "https://learn.microsoft.com/copilot",
      tested: true,
      postedAt: "2026-06-25",
      freeTierLimit: "Unlimited with ads",
      badge: "Popular",
    },
    {
      id: "llama-playground",
      name: "Meta Llama Playground",
      logo: "",
      description:
        "Test Meta's Llama 3.1 models online directly from Meta. Completely free for experimentation and development. Great for developers exploring open models.",
      sourceUrl: "https://www.meta.ai",
      readMoreUrl: "https://llama.meta.com",
      tested: false,
      postedAt: "2026-06-23",
      freeTierLimit: "Unlimited",
    },
    {
      id: "leonardo-free",
      name: "Leonardo AI Free",
      logo: "",
      description:
        "150 free daily tokens for AI image generation across multiple models. Great for designers, content creators, and anyone exploring visual AI tools.",
      sourceUrl: "https://leonardo.ai",
      readMoreUrl: "https://docs.leonardo.ai",
      tested: true,
      postedAt: "2026-06-21",
      freeTierLimit: "150 tokens/day",
    },
    {
      id: "suno-free",
      name: "Suno Free Tier",
      logo: "",
      description:
        "10 free daily credits to generate full songs with AI — including vocals, music, and lyrics. Supports multiple languages. A creative playground for musicians.",
      sourceUrl: "https://suno.com",
      readMoreUrl: "https://suno.com/faq",
      tested: true,
      postedAt: "2026-06-19",
      freeTierLimit: "10 songs/day",
      badge: "Music",
    },
  ],

  // ===== Tab 4: Videos =====
  videos: [
    {
      id: "vid-1",
      title: "ChatGPT Complete Beginner's Guide — From Zero to Pro",
      thumbnail: "",
      avatar: "",
      avatarAlt: "Unbound",
      videoUrl: "https://youtube.com/watch?v=example1",
      postedAt: "2026-06-30",
      duration: "24:15",
      badge: "Beginner",
    },
    {
      id: "vid-2",
      title: "Claude vs ChatGPT — A Real Head-to-Head Comparison",
      thumbnail: "",
      avatar: "",
      avatarAlt: "Unbound",
      videoUrl: "https://youtube.com/watch?v=example2",
      postedAt: "2026-06-28",
      duration: "18:42",
    },
    {
      id: "vid-3",
      title: "Pro Image Generation with Midjourney — Advanced Techniques",
      thumbnail: "",
      avatar: "",
      avatarAlt: "Unbound",
      videoUrl: "https://youtube.com/watch?v=example3",
      postedAt: "2026-06-26",
      duration: "32:08",
      badge: "Advanced",
    },
    {
      id: "vid-4",
      title: "How to Spot and Avoid AI Scams — Full Breakdown",
      thumbnail: "",
      avatar: "",
      avatarAlt: "Unbound",
      videoUrl: "https://youtube.com/watch?v=example4",
      postedAt: "2026-06-24",
      duration: "15:33",
      badge: "Security",
    },
    {
      id: "vid-5",
      title: "Top 5 Free AI Models You Should Be Using in 2026",
      thumbnail: "",
      avatar: "",
      avatarAlt: "Unbound",
      videoUrl: "https://youtube.com/watch?v=example5",
      postedAt: "2026-06-22",
      duration: "21:09",
    },
    {
      id: "vid-6",
      title: "Building a Complete Song with Suno AI — Step by Step",
      thumbnail: "",
      avatar: "",
      avatarAlt: "Unbound",
      videoUrl: "https://youtube.com/watch?v=example6",
      postedAt: "2026-06-20",
      duration: "12:56",
      badge: "Music",
    },
  ],
};
