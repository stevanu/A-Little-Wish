import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

/**
 * Shared heading block for a chapter.
 */
export default function SectionHeading({
  label,
  title,
  subtitle,
  light = false,
  align = "center",
  className = "",
}) {
  const alignCls =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col ${alignCls} ${className}`}>
      {label && (
        <Reveal>
          <SectionLabel light={light}>{label}</SectionLabel>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2
          className={`mt-6 font-serif text-[2rem] font-normal leading-[1.12] tracking-tight sm:text-4xl md:text-[2.9rem] ${
            light ? "text-midnight" : "text-ivory"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 max-w-xl font-serif text-lg italic leading-relaxed sm:text-xl ${
              light ? "text-midnight/60" : "text-silver/72"
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
