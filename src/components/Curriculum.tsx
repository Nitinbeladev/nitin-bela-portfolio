import {
  ChartColumn,
  Globe,
  Mail,
  MapPin,
  Megaphone,
  MousePointerClick,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { SectionHead } from "./SectionHead";
import { Reveal } from "./Reveal";

const MODULES = [
  {
    icon: Search,
    title: "Google Ads",
    body: "Search, Display, YouTube and Performance Max. Keyword research, bidding and conversion tracking that holds up.",
    tags: ["Search", "PMax", "Keyword Planner"],
    accent: "bg-lime",
  },
  {
    icon: Globe,
    title: "SEO",
    body: "On-page, off-page and technical SEO. How Google reads a site and how to climb, with Search Console as your scoreboard.",
    tags: ["On-page", "Off-page", "Technical"],
    accent: "bg-orange",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    body: "Google Business Profile, local citations and reviews, so nearby customers find you first.",
    tags: ["GBP", "Maps", "Reviews"],
    accent: "bg-pink",
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    body: "Content calendars, Reels, Canva workflows and community. Organic that warms people up for your ads.",
    tags: ["Instagram", "Facebook", "LinkedIn"],
    accent: "bg-blue",
  },
  {
    icon: ChartColumn,
    title: "Analytics & Tracking",
    body: "GA4, Search Console and pixels. If you can't measure it, you can't scale it.",
    tags: ["GA4", "GSC", "Pixel"],
    accent: "bg-google",
  },
  {
    icon: Sparkles,
    title: "AI for Marketers",
    body: "Generative AI for ad copy, creatives and content automation, without losing the brand voice.",
    tags: ["ChatGPT", "Creatives", "Automation"],
    accent: "bg-ink",
  },
  {
    icon: Mail,
    title: "Email & Content Strategy",
    body: "Funnels that keep working after the click: lead magnets, nurture emails and content that sells.",
    tags: ["Lead magnets", "Nurture", "Copy"],
    accent: "bg-meta",
  },
  {
    icon: MousePointerClick,
    title: "WordPress & Landing Pages",
    body: "Build and speed up the pages your ads send traffic to. A faster page means a cheaper lead.",
    tags: ["WordPress", "WooCommerce", "Speed"],
    accent: "bg-orange",
  },
];

export function Curriculum() {
  return (
    <section id="teach" className="px-5 py-24 md:py-32">
      <SectionHead
        eyebrow="What I teach"
        title={
          <>
            Everything it takes to <span className="text-muted">sell online.</span>
          </>
        }
        sub="Every module is taught inside the real tools, Ads Manager, Google Ads, GA4 and Search Console, not on slides."
      />

      <div className="mx-auto grid max-w-[1180px] gap-4 md:grid-cols-6">
        {/* Flagship */}
        <Reveal className="card relative overflow-hidden p-7 md:col-span-6 md:p-10 lg:col-span-4 lg:row-span-2">
          <div className="flex items-center gap-3">
            <span className="pill bg-ink px-3 py-1 text-xs text-white">Flagship</span>
            <span className="eyebrow">Meta Ads + Google Ads</span>
          </div>
          <h3 className="section-title mt-6 max-w-[520px] text-4xl md:text-[52px]">
            Performance Marketing <span className="text-blue">Masterclass</span>
          </h3>
          <p className="mt-5 max-w-[520px] text-lg text-ink-soft lg:max-w-[400px]">
            Plan, launch and scale paid campaigns that pay for themselves. Audiences, creatives, budgets, pixels
            and the numbers that matter: CTR, CPC, CPL, CPA and ROAS.
          </p>
          <ul className="mt-7 grid max-w-[560px] gap-2.5 text-[15px] sm:grid-cols-2 lg:max-w-[400px] lg:grid-cols-1">
            {[
              "Campaign structure & objectives",
              "Audience research & targeting",
              "Creatives & ad copy that stop the scroll",
              "Pixel, CAPI & conversion tracking",
              "Budgeting, bidding & A/B tests",
              "Reading reports & scaling winners",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <Target className="mt-0.5 size-4 shrink-0 text-blue" />
                {t}
              </li>
            ))}
          </ul>

          <AdMock />
        </Reveal>

        {MODULES.map((m, i) => (
          <Reveal
            key={m.title}
            delay={i * 0.04}
            className="card group p-6 md:col-span-3 lg:col-span-2"
          >
            <div className={`grid size-11 place-items-center rounded-2xl ${m.accent} ${m.accent === "bg-lime" ? "text-ink" : "text-white"}`}>
              <m.icon className="size-5" />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">{m.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{m.body}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {m.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium text-ink-soft">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AdMock() {
  return (
    <div
      aria-hidden
      className="pointer-events-none mt-10 w-full max-w-[280px] rotate-[3deg] rounded-[22px] border-2 border-ink bg-card p-3 shadow-[var(--shadow-chunky-lg)] lg:absolute lg:bottom-12 lg:right-8 lg:mt-0"
    >
      <div className="flex items-center gap-2 px-1">
        <div className="grid size-7 place-items-center rounded-full bg-ink font-display text-[10px] font-bold text-white">
          NB
        </div>
        <div className="text-left leading-tight">
          <div className="text-[12px] font-semibold">Your Brand</div>
          <div className="text-[10px] text-muted">Sponsored</div>
        </div>
      </div>
      <div className="mt-2.5 aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-blue via-[#7a5cff] to-pink p-4 text-left">
        <div className="font-display text-xl font-extrabold leading-tight text-white">
          Stop boosting posts.
          <br />
          Start running ads.
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between px-1">
        <span className="text-[11px] text-muted">yourbrand.com</span>
        <span className="rounded-md bg-meta px-2.5 py-1 text-[11px] font-semibold text-white">Learn more</span>
      </div>
    </div>
  );
}
