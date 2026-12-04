/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroMasthead } from './components/HeroMasthead';
import { AboutSpread } from './components/AboutSpread';
import { TornCutoutBand } from './components/TornCutoutBand';
import { SelectedWorks } from './components/SelectedWorks';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="paper-grid-bg min-h-screen text-[#111111]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        {/* 1st Section: Poster Masthead Hero */}
        <HeroMasthead />

        {/* 2nd Section: Red Bounding Box 2x3 Icons + HELLO Bio + Skills & Experience */}
        <AboutSpread />

        {/* 3rd Section: Torn Paper Black Ribbon + Hyper-Realistic Red-Cutout Portrait */}
        <TornCutoutBand />

        {/* 4th Section: Selected Works Gallery & Lightbox */}
        <SelectedWorks />

        {/* 5th Section: Contact Form + Sleek Footer with Social Links */}
        <ContactFooter onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
