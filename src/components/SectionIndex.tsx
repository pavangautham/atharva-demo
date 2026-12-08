/** Editorial section marker: "01 ——— THE AGASTYA EXPERIENCE" */
export default function SectionIndex({
  index,
  label,
  className = "",
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-5 ${className}`} data-reveal>
      <span className="font-serif text-lg italic text-bronze">{index}</span>
      <span data-line className="block h-px w-12 bg-bronze/60 sm:w-20" />
      <p className="eyebrow">{label}</p>
    </div>
  );
}
