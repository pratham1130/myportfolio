import { DESIGNER_PROFILE } from '../data/portfolioData';

export function TornCutoutBand() {
  return (
    <section
      aria-label="Creative Director Statement"
      className="relative w-full overflow-x-clip py-0"
    >
      <img
        src="/assets/aistudio/image_f0446cb7.png"
        alt={`${DESIGNER_PROFILE.name} — Creative Creator`}
        className="torn-band-clip block h-auto w-full select-none"
      />
    </section>
  );
}
