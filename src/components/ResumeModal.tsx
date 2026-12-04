import { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, Printer, X } from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function FormattedResumeSheet() {
  return (
    <div id="resume-print-sheet" className="p-6 sm:p-10">
      <header className="border-b-2 border-[#111111] pb-5">
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-4xl">
          VYAS PRATHAM
        </h2>
        <p className="mt-1 text-sm font-bold text-[#1D4ED8]">
          {DESIGNER_PROFILE.tagline}
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52524E]">
          <a href="mailto:vyaspratham07@gmail.com" className="hover:text-[#111111]">
            vyaspratham07@gmail.com
          </a>
          <span aria-hidden="true">·</span>
          <a href="tel:7779034841" className="tabular-nums hover:text-[#111111]">
            7779034841
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="https://linkedin.com/in/vyaspratham"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#111111] underline underline-offset-2"
          >
            linkedin.com/in/vyaspratham
          </a>
        </div>
      </header>

      <div className="mt-6 space-y-6">
        <section>
          <h3 className="font-display text-sm font-black tracking-wide text-[#111111]">
            PROFESSIONAL SUMMARY
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#3F3F3C]">
            UI/UX Designer with 1.5+ years of internship experience designing user-centered web and
            mobile experiences. Skilled in UX research, user flows, wireframing, information
            architecture, UI design, interactive prototyping, usability testing, responsive design,
            and design systems. Proficient in Figma and experienced in collaborating with product
            managers and developers to translate requirements into intuitive, production-ready
            digital experiences.
          </p>
        </section>

        <section>
          <h3 className="font-display text-sm font-black tracking-wide text-[#111111]">
            PROFESSIONAL EXPERIENCE
          </h3>
          <div className="mt-3">
            <p className="text-sm font-bold text-[#111111]">
              UI/UX Designer · Graphics Designer · AI Video Creator —{' '}
              <span className="font-medium text-[#52524E]">Excelsior Technologies</span>
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#3F3F3C]">
              <li>
                Designed user-centered interfaces for web and mobile applications, integrating
                effective UX copywriting and translating product requirements into intuitive UI
                solutions.
              </li>
              <li>
                Conducted user research and moderated usability testing with 7–10 participants,
                identifying and prioritizing UX improvements that enhanced the experience for
                hundreds of end users.
              </li>
              <li>
                Created wireframes, user flows, high-fidelity UI designs, and interactive
                prototypes in Figma to validate design concepts before development across multiple
                feature releases.
              </li>
              <li>
                Designed branded social media graphics and produced AI-generated promotional videos
                for Growth Planet, taking campaign concepts from storyboard to final edit.
              </li>
            </ul>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <section>
            <h3 className="font-display text-sm font-black tracking-wide text-[#111111]">
              EDUCATION
            </h3>
            <div className="mt-2">
              <p className="text-sm font-bold text-[#111111]">LJ University, Ahmedabad, Gujarat</p>
              <p className="mt-0.5 text-xs text-[#52524E]">
                Pursuing Integrated Master of Computer Applications (MCA) · Expected March 2027
              </p>
            </div>
          </section>

          <section>
            <h3 className="font-display text-sm font-black tracking-wide text-[#111111]">
              TOOLS &amp; LANGUAGES
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#3F3F3C]">
              <strong className="text-[#111111]">Figma:</strong> Auto Layout, Components, Variants,
              Prototyping · <strong className="text-[#111111]">Canva:</strong> Graphic Design,
              Social Media Graphics, Video Editing
            </p>
            <p className="mt-1.5 text-xs text-[#52524E]">
              <strong className="text-[#111111]">Languages:</strong> English, Hindi, Gujarati
            </p>
          </section>
        </div>

        <section>
          <h3 className="font-display text-sm font-black tracking-wide text-[#111111]">
            CORE SKILLS
          </h3>
          <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3F3F3C]">
            <p>
              <strong className="text-[#111111]">UI/UX:</strong> User Research, Usability Testing,
              User Flows, Information Architecture, Wireframing, Prototyping, Interaction Design,
              Responsive Design, Design Systems, Accessibility, Design Handoff
            </p>
            <p>
              <strong className="text-[#111111]">AI Tools for Design:</strong> ChatGPT, Figma AI,
              Canva AI, Claude, Google Flow, Lovable
            </p>
            <p>
              <strong className="text-[#111111]">Game Design:</strong> Created game levels using
              TMX files and Tileset Software. Designed and developed game concepts including Color
              Swap, Tactix, Slide Puzzle, NSG Zero Hour, and Darkness Dungeon for Excelsior
              Technologies.
            </p>
          </div>
        </section>

        <section>
          <h3 className="font-display text-sm font-black tracking-wide text-[#111111]">
            PROJECTS
          </h3>
          <div className="mt-2.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-black/10 bg-[#F8F7F3] p-3.5">
              <p className="text-sm font-bold text-[#111111]">
                Physiotherapy Healthcare Platform — UI/UX Design
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#3F3F3C]">
                Designed responsive experiences for expert discovery, session booking,
                clinic/home/virtual visits, session management, invoices and billing, and
                patient-doctor communication.
              </p>
            </div>
            <div className="rounded-lg border border-black/10 bg-[#F8F7F3] p-3.5">
              <p className="text-sm font-bold text-[#111111]">
                QuickPass Visa Website — UI/UX Design
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#3F3F3C]">
                Designed a streamlined visa application experience with intuitive navigation,
                application flows, document management, and responsive layouts.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>('pdf');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-black/15 bg-white text-[#111111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#F2F1EC] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span id="resume-modal-title" className="text-xs font-bold tracking-wide text-[#111111]">
              {DESIGNER_PROFILE.name} · Resume
            </span>

            {/* Toggle between Embedded PDF and Formatted Summary */}
            <div className="inline-flex items-center rounded-md border border-black/12 bg-white/80 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`inline-flex items-center gap-1 rounded px-2.5 py-1 transition-colors cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#52524E] hover:text-[#111111]'
                }`}
              >
                <FileText className="h-3 w-3" aria-hidden="true" />
                <span>PDF</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('summary')}
                className={`rounded px-2.5 py-1 transition-colors cursor-pointer ${
                  viewMode === 'summary'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#52524E] hover:text-[#111111]'
                }`}
              >
                <span>Formatted</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={DESIGNER_PROFILE.resumeUrl}
              download="Vyas_Pratham_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#111111] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#E11D2A]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={DESIGNER_PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-black/5"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Tab</span>
            </a>
            {viewMode === 'summary' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-black/5 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-black/15 bg-white text-[#111111] hover:bg-black/5 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="flex-1 overflow-y-auto bg-[#E8E6DF]">
          {viewMode === 'pdf' ? (
            <object
              data={`${DESIGNER_PROFILE.resumeUrl}#view=FitH`}
              type="application/pdf"
              aria-label="Vyas Pratham Resume PDF"
              className="block h-[76vh] w-full bg-[#E8E6DF]"
            >
              {/* Fallback for mobile/browsers without inline PDF viewer */}
              <div className="bg-white">
                <FormattedResumeSheet />
              </div>
            </object>
          ) : (
            <div className="bg-white">
              <FormattedResumeSheet />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
