export default function SectionLabel({ children, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] ${
        light ? "text-midnight/50" : "text-lavender/70"
      }`}
    >
      <span
        className={`h-px w-7 ${light ? "bg-midnight/25" : "bg-lavender/35"}`}
      />
      {children}
      <span
        className={`h-px w-7 ${light ? "bg-midnight/25" : "bg-lavender/35"}`}
      />
    </span>
  );
}
