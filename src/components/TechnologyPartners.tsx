import { partners } from "@/data/site";
import RevealSection from "./RevealSection";
import SectionIndex from "./SectionIndex";
import Emphasis from "./Emphasis";

/**
 * Placeholder partner wall. Each slot names a technology category only —
 * no brands or logos are shown until approved assets are supplied.
 */
export default function TechnologyPartners() {
  return (
    <RevealSection id="partners" aria-labelledby="partners-title" className="relative bg-ink-2 py-28 sm:py-36 lg:py-44">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex index="06" label={partners.eyebrow} />
            <h2 id="partners-title" data-split className="display mt-10 text-[clamp(2.75rem,6vw,5.75rem)]">
              <Emphasis text={partners.heading} />
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-[15px] leading-[1.85] text-stone lg:col-span-4 lg:col-start-9 lg:pb-4">
            {partners.body}
          </p>
        </div>

        <ul className="mt-20 grid grid-cols-2 border-l border-t border-line lg:mt-28 lg:grid-cols-4">
          {partners.slots.map((slot, i) => (
            <li
              key={slot.category}
              data-reveal
              className="group relative flex aspect-[4/3] flex-col justify-between border-b border-r border-line p-5 transition-colors duration-700 hover:bg-ink-3 sm:aspect-[16/10] sm:p-8"
            >
              <span className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-stone/70">
                <span>{slot.category}</span>
                <span className="hidden font-serif text-sm normal-case italic tracking-normal sm:inline">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="flex flex-col items-center justify-center gap-2 text-center">
                <span className="font-serif text-xl tracking-[0.18em] text-bone/35 transition-colors duration-700 group-hover:text-bone/70 sm:text-2xl">
                  {slot.name.toUpperCase()}
                </span>
                <span className="block h-px w-6 bg-bronze/40 transition-all duration-700 group-hover:w-12 group-hover:bg-bronze" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-stone/40">Logo placeholder</span>
            </li>
          ))}
        </ul>
        <p data-reveal className="mt-6 text-[11px] uppercase tracking-[0.22em] text-stone/50">
          Partner brands shown once approved assets are available.
        </p>
      </div>
    </RevealSection>
  );
}
