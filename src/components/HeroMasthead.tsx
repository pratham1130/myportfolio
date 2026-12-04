import { DESIGNER_PROFILE } from '../data/portfolioData';

export function ThreeSymbolsMotif({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-3 text-current ${className}`} aria-hidden="true">
      {/* 8-point starburst */}
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12 0L14.3 7.7L21.6 4.4L16.7 10.7L24 12L16.7 13.3L21.6 19.6L14.3 16.3L12 24L9.7 16.3L2.4 19.6L7.3 13.3L0 12L7.3 10.7L2.4 4.4L9.7 7.7L12 0Z" />
      </svg>
      {/* 4-point sparkle */}
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z" />
      </svg>
      {/* Club / clover */}
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12 2.2C9.6 2.2 7.8 4 7.8 6.3C7.8 7.6 8.4 8.8 9.4 9.6C8.8 9.4 8.2 9.2 7.5 9.2C5.1 9.2 3.2 11.1 3.2 13.5C3.2 15.9 5.1 17.8 7.5 17.8C9 17.8 10.3 17 11.1 15.8L9.6 21.8H14.4L12.9 15.8C13.7 17 15 17.8 16.5 17.8C18.9 17.8 20.8 15.9 20.8 13.5C20.8 11.1 18.9 9.2 16.5 9.2C15.8 9.2 15.2 9.4 14.6 9.6C15.6 8.8 16.2 7.6 16.2 6.3C16.2 4 14.4 2.2 12 2.2Z" />
      </svg>
    </div>
  );
}

export function HeroMasthead() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-[1280px] scroll-mt-16 px-5 py-10 sm:px-8 sm:py-12"
    >
      {/* Masthead Lockup */}
      <div className="mx-auto flex w-fit max-w-full flex-col items-center">
        <div className="flex w-fit max-w-full flex-col">
          {/* Top Metadata Row aligned flush with outer edges of PORTFOLIO */}
          <div className="mb-1.5 flex items-baseline justify-between px-0.5 sm:px-1">
            <span className="font-display text-[11px] font-bold tracking-[0.06em] text-[#111111] sm:text-sm md:text-base">
              {DESIGNER_PROFILE.role}
            </span>
            <span className="font-display text-[11px] font-bold tracking-[0.06em] text-[#111111] tabular-nums sm:text-sm md:text-base">
              {DESIGNER_PROFILE.year}
            </span>
          </div>

          {/* Giant PORTFOLIO Display Title with Solid Black Play-Button 'O' */}
          <h1
            aria-label="Portfolio"
            className="font-display flex items-center justify-center text-center text-[clamp(3.15rem,12.2vw,8.75rem)] font-black leading-[0.82] tracking-[-0.04em] text-[#111111] select-none cursor-default"
          >
            <span>PORTF</span>

            <span className="relative inline-block tracking-normal mr-[-0.04em] cursor-default">
              <span>O</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[48.78%] flex h-[0.50em] w-[0.44em] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[50%] bg-[#111111]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[0.36em] w-[0.36em] shrink-0 fill-white"
                >
                  <polygon points="6,3 23.5,12 6,21" />
                </svg>
              </span>
            </span>

            <span>LIO</span>
          </h1>

          {/* Curved Handwritten Arrow + Signature anchored proportionally beneath the first O */}
          <div className="mt-1.5 flex w-full items-start sm:mt-2">
            <div className="w-[57%] shrink-0 sm:w-[59%]" aria-hidden="true" />
            <div className="inline-flex items-start gap-1.5 sm:gap-2">
              <svg
                viewBox="0 0 64 56"
                className="-mt-2 h-8 w-9 shrink-0 stroke-[#111111] fill-none sm:-mt-3 sm:h-12 sm:w-14"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M44 46 C 18 46, 12 24, 15 6" />
                <path d="M8 14 L 15 5 L 23 13" />
              </svg>
              <div className="pt-3 sm:pt-5">
                <span className="font-display whitespace-nowrap text-xs font-semibold italic tracking-tight text-[#111111]/85 sm:text-base">
                  {DESIGNER_PROFILE.name}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Centered 3-symbol motif */}
        <div className="mt-6 flex justify-center sm:mt-8">
          <ThreeSymbolsMotif className="text-[#111111]" />
        </div>
      </div>
    </section>
  );
}
