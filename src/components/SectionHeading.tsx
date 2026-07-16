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
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment} ${className}`}>
      <span className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.14em] uppercase text-terracotta">
        <span className="hidden sm:block h-px w-8 bg-terracotta/50" aria-hidden />
        {eyebrow}
        <span className="hidden sm:block h-px w-8 bg-terracotta/50" aria-hidden />
      </span>
      <h2
        id={id}
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-charcoal leading-[1.15] text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed max-w-xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}
