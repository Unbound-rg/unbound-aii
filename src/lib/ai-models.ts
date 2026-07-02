export type AIModel = {
  id: string;
  name: string;
  nameFa: string;
  category: string;
  categoryFa: string;
  description: string;
  features: string[];
  referralUrl: string;
  referralLabel: string;
  badge?: string;
  gradient: string;
  emoji: string;
};

export const aiModels: AIModel[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    nameFa: "چت‌جی‌پی‌تی",
    category: "chatbot",
    categoryFa: "چت‌بات",
    description:
      "محبوب‌ترین چت‌بات OpenAI با مدل GPT-4o. مناسب تولید متن، کدنویسی، ترجمه، تحلیل و مکالمه چندوجهی (تصویر، صوت). بهترین گزینه برای استفاده روزمره از هوش مصنوعی.",
    features: ["GPT-4o", "تصویر و صوت", "کدنویسی", "پلاگین"],
    referralUrl: "https://chat.openai.com",
    referralLabel: "دسترسی به ChatGPT",
    badge: "محبوب‌ترین",
    gradient: "from-emerald-500 to-teal-600",
    emoji: "💬",
  },
  {
    id: "claude",
    name: "Claude",
    nameFa: "کلود",
    category: "chatbot",
    categoryFa: "چت‌بات",
    description:
      "چت‌بات Anthropic با مدل Claude 3.5 Sonnet. در درک متن طولانی، نوشتن محتوای طبیعی و تحلیل دقیق برتری دارد. مناسب نویسندگان، پژوهشگران و توسعه‌دهندگان.",
    features: ["Claude 3.5", "متن 200K", "نوشتار طبیعی", "Artifacts"],
    referralUrl: "https://claude.ai",
    referralLabel: "دسترسی به Claude",
    badge: "نویسنده برتر",
    gradient: "from-orange-500 to-amber-600",
    emoji: "🧠",
  },
  {
    id: "gemini",
    name: "Google Gemini",
    nameFa: "جمینای گوگل",
    category: "chatbot",
    categoryFa: "چت‌بات",
    description:
      "مدل چندوجهی گوگل با قابلیت پردازش متن، تصویر، ویدئو و صوت. ادغام عمیق با سرویس‌های گوگل مثل Docs، Gmail و Drive. دسترسی به اطلاعات لحظه‌ای وب.",
    features: ["Gemini 2.0", "چندوجهی", "Google ادغام", "جستجوی زنده"],
    referralUrl: "https://gemini.google.com",
    referralLabel: "دسترسی به Gemini",
    gradient: "from-blue-500 to-indigo-600",
    emoji: "✨",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    nameFa: "پرپلکسیتی",
    category: "search",
    categoryFa: "جستجوی هوشمند",
    description:
      "موتور جستجوی مبتنی بر AI که پاسخ‌ها را با منابع و ارجاعات معتبر ارائه می‌دهد. عالی برای تحقیق، اخبار و یافتن اطلاعات به‌روز همراه با citation.",
    features: ["جستجوی زنده", "ارجاع منابع", "Focus Mode", "Pro Search"],
    referralUrl: "https://www.perplexity.ai",
    referralLabel: "دسترسی به Perplexity",
    badge: "بهترین برای تحقیق",
    gradient: "from-cyan-500 to-blue-600",
    emoji: "🔍",
  },
  {
    id: "midjourney",
    name: "Midjourney",
    nameFa: "میدجورنی",
    category: "image",
    categoryFa: "تولید تصویر",
    description:
      "قدرتمندترین ابزار تولید تصویر با AI. کیفیت هنری و فتورئالیستیک فوق‌العاده. مناسب طراحان، هنرمندان و تولیدکنندگان محتوا. نسخه v6 جزو بهترین‌های جهان است.",
    features: ["v6", "کیفیت هنری", "Style Reference", "پشتیبانی فارسی"],
    referralUrl: "https://www.midjourney.com",
    referralLabel: "دسترسی به Midjourney",
    badge: "هنر تصویر",
    gradient: "from-fuchsia-500 to-purple-600",
    emoji: "🎨",
  },
  {
    id: "cursor",
    name: "Cursor",
    nameFa: "کرسر",
    category: "code",
    categoryFa: "کدنویسی",
    description:
      "ویرایشگر کد مبتنی بر AI با مدل‌های Claude و GPT-4. تکمیل کد هوشمند، ریفکتورینگ، دیباگ و گفتگوی کدنویسی. محبوب‌ترین IDE برای توسعه‌دهندگان مدرن.",
    features: ["AI Code Editor", "Composer", "Codebase Chat", "Multi-model"],
    referralUrl: "https://www.cursor.com",
    referralLabel: "دسترسی به Cursor",
    badge: "کدنویس‌ها",
    gradient: "from-slate-600 to-gray-800",
    emoji: "⌨️",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    nameFa: "گیت‌هاب کوپایلوت",
    category: "code",
    categoryFa: "کدنویسی",
    description:
      "دستیار کدنویسی GitHub و Microsoft. تکمیل خودکار کد، تولید تابع، توضیح کد و رفع باگ. ادغام با VS Code، JetBrains و نئوویم.",
    features: ["تکمیل کد", "Chat", "Pull Request", "CLI"],
    referralUrl: "https://github.com/features/copilot",
    referralLabel: "دسترسی به Copilot",
    gradient: "from-gray-700 to-slate-900",
    emoji: "🐙",
  },
  {
    id: "suno",
    name: "Suno",
    nameFa: "سونو",
    category: "audio",
    categoryFa: "تولید موسیقی",
    description:
      "تولید آهنگ کامل با AI فقط با یک پرامپت متنی. آواز، موسیقی و ترانه فارسی. مناسب تولیدکنندگان محتوا، پادکسترها و علاقه‌مندان به موسیقی.",
    features: ["آهنگ کامل", "آواز", "زبان فارسی", "v4"],
    referralUrl: "https://suno.com",
    referralLabel: "دسترسی به Suno",
    badge: "موسیقی AI",
    gradient: "from-pink-500 to-rose-600",
    emoji: "🎵",
  },
  {
    id: "runway",
    name: "Runway",
    nameFa: "رانوی",
    category: "video",
    categoryFa: "تولید ویدئو",
    description:
      "پلتفرم تولید و ویرایش ویدئو با AI. مدل Gen-3 برای تولید ویدئو از متن یا تصویر. ابزارهای حرفه‌ای ویرایش، Motion Brush و Inpainting ویدئو.",
    features: ["Gen-3 Alpha", "Text-to-Video", "Image-to-Video", "Motion Brush"],
    referralUrl: "https://runwayml.com",
    referralLabel: "دسترسی به Runway",
    gradient: "from-green-500 to-emerald-700",
    emoji: "🎬",
  },
  {
    id: "notion-ai",
    name: "Notion AI",
    nameFa: "نوشن AI",
    category: "productivity",
    categoryFa: "بهره‌وری",
    description:
      "دستیار هوش مصنوعی درون Notion برای نوشتن، خلاصه‌سازی، ترجمه و مدیریت دانش. بهترین گزینه برای تیم‌ها و افرادی که از Notion استفاده می‌کنند.",
    features: ["Q&A", "Auto-fill", "خلاصه‌سازی", "ترجمه"],
    referralUrl: "https://www.notion.so/product/ai",
    referralLabel: "دسترسی به Notion AI",
    gradient: "from-zinc-700 to-neutral-900",
    emoji: "📝",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    nameFa: "الون‌لبز",
    category: "audio",
    categoryFa: "تولید صوت",
    description:
      "بهترین پلتفرم تولید صوت طبیعی با AI. صدای فارسی با کیفیت بالا، کلون صدا، صداگذاری ویدئو و تولید پادکست. مناسب سازندگان محتوا و گیمرها.",
    features: ["صدای فارسی", "Voice Cloning", "Dubbing", "Voice Library"],
    referralUrl: "https://elevenlabs.io",
    referralLabel: "دسترسی به ElevenLabs",
    badge: "صوت طبیعی",
    gradient: "from-violet-500 to-purple-700",
    emoji: "🎙️",
  },
  {
    id: "leonardo",
    name: "Leonardo AI",
    nameFa: "لئوناردو AI",
    category: "image",
    categoryFa: "تولید تصویر",
    description:
      "پلتفرم تولید تصویر با مدل‌های متنوع. ابزارهای آماده برای طراحی گیم، کاراکتر، لوگو و تصاویر تبلیغاتی. رابط کاربری ساده و خروجی باکیفیت.",
    features: ["مدل‌های متنوع", "Realtime Canvas", "3D Generation", "Motion"],
    referralUrl: "https://leonardo.ai",
    referralLabel: "دسترسی به Leonardo",
    gradient: "from-amber-500 to-orange-700",
    emoji: "🖼️",
  },
];

export const categories = [
  { id: "all", label: "همه" },
  { id: "chatbot", label: "چت‌بات" },
  { id: "search", label: "جستجو" },
  { id: "image", label: "تصویر" },
  { id: "video", label: "ویدئو" },
  { id: "audio", label: "صوت و موسیقی" },
  { id: "code", label: "کدنویسی" },
  { id: "productivity", label: "بهره‌وری" },
];
