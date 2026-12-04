import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { DESIGNER_PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Web Design');
  const [budget, setBudget] = useState('₹1k – ₹5k');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, and project brief.');
      return;
    }
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <>
      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="mx-auto max-w-[1280px] scroll-mt-16 border-t border-black/10 px-5 py-10 sm:px-8 sm:py-12"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Details & Availability */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#52524E]">
              05. Commissions &amp; Collaborations
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] font-black leading-[0.95] tracking-[-0.03em] text-[#111111]">
              LET&apos;S BUILD SOMETHING BOLD
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#3F3F3C]">
              Available for select freelance commissions, UI/UX &amp; brand design, social campaign graphics, and AI-powered promotional video production.
            </p>

            {/* Required Personal & Studio Contact Details */}
            <div className="mt-6 space-y-4 border-t border-black/10 pt-5">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#52524E]">Direct Email</p>
                  <a
                    href={`mailto:${DESIGNER_PROFILE.email}`}
                    className="text-sm font-bold text-[#111111] hover:text-[#1D4ED8] transition-colors"
                  >
                    {DESIGNER_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#52524E]">Contact Me</p>
                  <a
                    href={`tel:${DESIGNER_PROFILE.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-bold text-[#111111] tabular-nums hover:text-[#1D4ED8] transition-colors"
                  >
                    {DESIGNER_PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#52524E]">Location &amp; Hours</p>
                  <p className="text-sm font-bold text-[#111111]">{DESIGNER_PROFILE.location}</p>
                  <p className="mt-0.5 text-xs text-[#52524E]">
                    {DESIGNER_PROFILE.availability} · {DESIGNER_PROFILE.responseTime}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="border border-black/15 bg-[#F8F7F3] p-5 sm:p-6">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-[#15803D]" aria-hidden="true" />
                  <h3 className="font-display mt-4 text-2xl font-black tracking-tight text-[#111111]">
                    Inquiry Received
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#3F3F3C]">
                    Thank you, <strong className="text-[#111111]">{name}</strong>. Your brief for{' '}
                    <strong className="text-[#111111]">{projectType}</strong> has been logged. I&apos;ll reply to{' '}
                    <span className="underline">{email}</span> within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-md bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#E11D2A] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#111111]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Kabir Sharma"
                        className="mt-1.5 w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#8A8A84] focus:border-[#111111] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#111111]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@studio.com"
                        className="mt-1.5 w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#8A8A84] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-scope" className="block text-xs font-bold text-[#111111]">
                        Project Discipline
                      </label>
                      <div className="relative mt-1.5">
                        <select
                          id="contact-scope"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full appearance-none rounded-md border border-black/15 bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#111111] transition-colors focus:border-[#111111] focus:outline-none cursor-pointer"
                        >
                          <option>Web Design</option>
                          <option>App Design</option>
                          <option>Web &amp; App Design</option>
                          <option>Social Media Graphics</option>
                          <option>AI Product Promotional Video</option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52524E]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-budget" className="block text-xs font-bold text-[#111111]">
                        Estimated Budget
                      </label>
                      <div className="relative mt-1.5">
                        <IndianRupee
                          className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52524E]"
                          aria-hidden="true"
                        />
                        <select
                          id="contact-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full appearance-none rounded-md border border-black/15 bg-white py-2.5 pl-9 pr-10 text-sm text-[#111111] transition-colors focus:border-[#111111] focus:outline-none cursor-pointer"
                        >
                          <option value="₹1k – ₹5k">1k – 5k</option>
                          <option value="₹5k – ₹10k">5k – 10k</option>
                          <option value="₹10k – ₹20k">10k – 20k</option>
                          <option value="₹20k – ₹50k">20k – 50k</option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52524E]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[#111111]">
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your timeline, goals, and deliverables..."
                      className="mt-1.5 w-full rounded-md border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#8A8A84] focus:border-[#111111] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-semibold text-[#E11D2A]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#52524E]">
                      Direct response guaranteed within one business day.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-md bg-[#111111] px-6 py-3 text-xs font-bold tracking-wide text-white transition-all duration-150 hover:bg-[#E11D2A] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SLEEK DARK FOOTER WITH SOCIAL MEDIA LINKS */}
      <footer className="dark-paper-texture border-t border-white/10 text-white">
        <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Summary + Social Cards */}
            <div className="md:col-span-8">
              <a href="#top" className="font-display text-2xl font-black tracking-tight text-white">
                {DESIGNER_PROFILE.name}
              </a>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
                UI/UX designer, graphic designer, and AI video creator designing intuitive websites and apps, campaign graphics, and generative AI promo videos.
              </p>

              <div className="mt-6 grid max-w-md grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-2 rounded-md border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-xs transition-colors hover:border-[#1D4ED8] hover:bg-white/[0.07]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-white">{social.name}</p>
                      <p className="mt-0.5 truncate text-[11px] text-white/55">
                        {social.handle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-white/50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-4 md:justify-self-end">
              <h3 className="text-xs font-bold tracking-wide text-white/50">Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About &amp; Icons
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-white transition-colors">
                    Skills &amp; Experience
                  </a>
                </li>
                <li>
                  <a href="#works" className="hover:text-white transition-colors">
                    Selected Works
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact Form
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 text-xs text-white/50 sm:flex-row sm:items-center">
            <p className="tabular-nums">
              © {DESIGNER_PROFILE.year} {DESIGNER_PROFILE.name}. All rights reserved.
            </p>
            <p>{DESIGNER_PROFILE.location}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
