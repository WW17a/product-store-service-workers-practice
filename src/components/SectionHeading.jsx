export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        {eyebrow && <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b7955]">{eyebrow}</p>}
        <h2 className="font-display text-3xl tracking-[-1px] text-[#293027] sm:text-[38px]">{title}</h2>
        {description && <p className="mt-2 max-w-lg text-sm leading-6 text-[#77796f]">{description}</p>}
      </div>
      {action}
    </div>
  );
}
