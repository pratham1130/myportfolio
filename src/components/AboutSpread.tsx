import { useState } from 'react';
import {
  DESIGNER_PROFILE,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  SKILL_TILES,
  TEMPORARY_ICON_SLOTS,
} from '../data/portfolioData';

function TemporaryBrandIconSvg({ index }: { index: number }) {
  const strokeProps = {
    viewBox: '0 0 48 48',
    className: 'h-10 w-10',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (index) {
    case 0:
      // Alignment
      return (
        <svg {...strokeProps}>
          <line x1="9" y1="8" x2="9" y2="40" />
          <rect x="14" y="10" width="25" height="6.5" rx="2" />
          <rect x="14" y="20.75" width="16" height="6.5" rx="2" />
          <rect x="14" y="31.5" width="21" height="6.5" rx="2" />
        </svg>
      );
    case 1:
      // User research
      return (
        <svg {...strokeProps}>
          <circle cx="21" cy="21" r="13.5" />
          <line x1="30.8" y1="30.8" x2="40" y2="40" />
          <circle cx="21" cy="17.2" r="4" />
          <path d="M13.2 31.8C13.8 27.2 17 24.4 21 24.4C25 24.4 28.2 27.2 28.8 31.8" />
        </svg>
      );
    case 2:
      // Typography
      return (
        <svg {...strokeProps}>
          <circle cx="10" cy="10" r="3" />
          <circle cx="38" cy="10" r="3" />
          <circle cx="10" cy="38" r="3" />
          <circle cx="38" cy="38" r="3" />
          <line x1="13" y1="10" x2="35" y2="10" />
          <line x1="13" y1="38" x2="35" y2="38" />
          <line x1="10" y1="13" x2="10" y2="35" />
          <line x1="38" y1="13" x2="38" y2="35" />
          <path d="M17 20V17.5H31V20" />
          <line x1="24" y1="17.5" x2="24" y2="31.5" />
          <line x1="19.5" y1="31.5" x2="28.5" y2="31.5" />
        </svg>
      );
    case 3:
      // Visual hierarchy
      return (
        <svg {...strokeProps}>
          <rect x="8" y="9" width="32" height="12.5" rx="2.5" />
          <rect x="8" y="26" width="18" height="6.5" rx="2" />
          <rect x="30" y="26" width="10" height="6.5" rx="2" />
          <line x1="8" y1="38.5" x2="30" y2="38.5" />
        </svg>
      );
    case 4:
      // Storyboarding
      return (
        <svg {...strokeProps}>
          <rect x="6" y="7" width="36" height="25" rx="4" />
          <rect x="10" y="11" width="7" height="6.75" rx="1.6" />
          <rect x="20.5" y="11" width="7" height="6.75" rx="1.6" />
          <rect x="31" y="11" width="7" height="6.75" rx="1.6" />
          <rect x="10" y="21.25" width="7" height="6.75" rx="1.6" />
          <rect x="20.5" y="21.25" width="7" height="6.75" rx="1.6" />
          <rect x="31" y="21.25" width="7" height="6.75" rx="1.6" />
          <line x1="16" y1="32" x2="12" y2="41" />
          <line x1="32" y1="32" x2="36" y2="41" />
          <line x1="14" y1="37" x2="34" y2="37" />
        </svg>
      );
    default:
      // Prompting
      return (
        <svg {...strokeProps}>
          <rect x="7" y="10" width="34" height="28" rx="4" />
          <path d="M13.5 20L19 24.5L13.5 29" />
          <line x1="22" y1="29" x2="29.5" y2="29" />
          <path d="M33.5 14.5L34.7 18.3L38.5 19.5L34.7 20.7L33.5 24.5L32.3 20.7L28.5 19.5L32.3 18.3Z" />
        </svg>
      );
  }
}

export function AboutSpread() {
  const [activeSlot, setActiveSlot] = useState<string>(TEMPORARY_ICON_SLOTS[0].id);

  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1280px] scroll-mt-16 px-5 py-10 sm:px-8 sm:py-12"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN: Iconic Blue Vector Selection Bounding Box with 2x3 Craft Grid */}
        <div className="lg:col-span-4">
          <div className="relative mx-auto w-full max-w-[360px] border-[1.5px] border-[#1D4ED8] bg-[#F6F5F0]/80 p-5 sm:p-6 lg:mx-0 lg:max-w-none">
            {/* 8 Vector Selection Anchor Handles */}
            <span className="pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 border-[1.5px] border-[#1D4ED8] bg-white" />
            <span className="pointer-events-none absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 border-[1.5px] border-[#1D4ED8] bg-white" />
            <span className="pointer-events-none absolute -top-1.5 -right-1.5 h-3 w-3 border-[1.5px] border-[#1D4ED8] bg-white" />
            <span className="pointer-events-none absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 border-[1.5px] border-[#1D4ED8] bg-white" />
            <span className="pointer-events-none absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 border-[1.5px] border-[#1D4ED8] bg-white" />
            <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 border-[1.5px] border-[#1D4ED8] bg-white" />
            <span className="pointer-events-none absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 border-[1.5px] border-[#1D4ED8] bg-white" />
            <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 border-[1.5px] border-[#1D4ED8] bg-white" />

            {/* 2x3 Grid of 6 Core Design & AI Principles */}
            <div className="grid grid-cols-2 grid-rows-3 gap-3">
              {TEMPORARY_ICON_SLOTS.map((slot, idx) => {
                const isSelected = slot.id === activeSlot;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setActiveSlot(slot.id)}
                    className={`group flex flex-col items-center justify-center rounded-lg border px-3 py-5 text-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                      isSelected
                        ? 'border-[#111111] bg-white text-[#111111] shadow-sm'
                        : 'border-black/10 bg-[#ECEAE3]/75 text-[#222220] hover:border-black/30 hover:bg-white'
                    }`}
                  >
                    <div className="mb-2.5 transition-transform duration-150 group-hover:scale-105">
                      <TemporaryBrandIconSvg index={idx} />
                    </div>
                    <span className="font-display text-xs font-bold tracking-tight text-[#111111] whitespace-nowrap">
                      {slot.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN: HELLO + Bio + EDUCATION */}
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2.5rem,4.5vw,3.5rem)] font-black leading-[0.92] tracking-[-0.03em] text-[#111111]">
            HELLO
          </h2>

          <div className="mt-4 space-y-3.5 text-[15px] leading-[1.65] text-[#292927]">
            <div>
              <p className="font-bold text-[#111111]">
                Hi, I&apos;m {DESIGNER_PROFILE.name}
              </p>
              <p className="mt-1 text-xs font-bold tracking-wide text-[#1D4ED8]">
                {DESIGNER_PROFILE.tagline}
              </p>
            </div>
            {DESIGNER_PROFILE.bioParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-black/10 pt-6">
            <h3 className="font-display text-xl font-black tracking-tight text-[#111111] sm:text-2xl">
              EDUCATION
            </h3>
            <div className="mt-3 space-y-3">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.degree}>
                  <p className="text-sm font-bold text-[#111111]">{edu.degree}</p>
                  <p className="mt-0.5 text-sm text-[#52524E]">
                    {edu.institution} <span aria-hidden="true">·</span>{' '}
                    <span className="tabular-nums">{edu.period}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SKILLS (2x3 App Icons) + EXPERIENCE */}
        <div id="skills" className="scroll-mt-20 lg:col-span-4">
          <h3 className="font-display text-2xl font-black tracking-tight text-[#111111] sm:text-[1.75rem]">
            SKILLS
          </h3>

          {/* 2x3 Tool Icons Cluster */}
          <div className="mt-4 grid max-w-[270px] grid-cols-3 gap-3">
            {SKILL_TILES.map((tool) => (
              <div
                key={tool.id}
                title={`${tool.name} — ${tool.proficiency}`}
                className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border p-3 shadow-xs transition-transform duration-150 hover:-translate-y-0.5"
                style={{
                  backgroundColor: tool.bgColor,
                  borderColor: tool.borderColor,
                }}
              >
                <img
                  src={tool.logoUrl}
                  alt={`${tool.name} logo`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className={`h-full w-full object-contain ${
                    tool.id === 'canva' ? 'rounded-lg' : ''
                  }`}
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52524E]">
            {SKILL_TILES.map((t, i) => (
              <span key={t.id} className="inline-flex items-center">
                {t.name}
                {i < SKILL_TILES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-2.5 inline-block h-1 w-1 rounded-full bg-black/40"
                  />
                )}
              </span>
            ))}
          </div>

          {/* EXPERIENCE */}
          <div id="experience" className="mt-8 scroll-mt-20 border-t border-black/10 pt-6">
            <h3 className="font-display text-2xl font-black tracking-tight text-[#111111] sm:text-[1.75rem]">
              EXPERIENCE
            </h3>
            <div className="mt-4 space-y-5">
              {EXPERIENCE_LIST.map((item) => (
                <div key={item.role} className="space-y-1">
                  <p className="font-display text-sm font-extrabold tracking-tight text-[#111111] tabular-nums">
                    {item.period}
                  </p>
                  <p className="text-sm font-bold text-[#111111]">{item.role}</p>
                  <p className="text-xs font-semibold italic text-[#52524E]">{item.company}</p>
                  <p className="pt-0.5 text-sm leading-relaxed text-[#3F3F3C]">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
