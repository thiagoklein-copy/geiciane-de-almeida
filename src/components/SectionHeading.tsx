type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  id,
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${alignment} ${className}`}>
      <span className="text-xs font-semibold tracking-[0.18em] uppercase text-bronze">
        {eyebrow}
      </span>
      <h2
        id={id}
        className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-slate leading-[1.12] text-balance tracking-[-0.02em]"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-base sm:text-lg text-slate-muted leading-relaxed max-w-xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}
