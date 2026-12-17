interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto text-center" : "text-left"} max-w-3xl ${className}`}
    >
      {/* Eyebrow */}
      {eyebrow && (
        <div
          className={`mb-3 flex items-center gap-2.5 ${
            centered ? "justify-center" : "justify-start"
          }`}
        >
          <span className="h-[2px] w-7 bg-[#C8102E]" />

          <span
            className={`text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs ${
              light ? "text-white/70" : "text-[#C8102E]"
            }`}
          >
            {eyebrow}
          </span>

          {centered && <span className="h-[2px] w-7 bg-[#C8102E]" />}
        </div>
      )}

      {/* Heading */}
      <h2
        className={`text-[28px] font-bold leading-[1.2] tracking-tight sm:text-3xl lg:text-[40px] ${
          light ? "text-white" : "text-[#242424]"
        }`}
      >
        {title}
      </h2>

      {/* Red Accent */}
      <div
        className={`mt-4 h-[3px] w-10 rounded-full bg-[#C8102E] ${
          centered ? "mx-auto" : ""
        }`}
      />

      {/* Description */}
      {description && (
        <p
          className={`mt-4 text-[13px] leading-7 sm:text-sm sm:leading-7 ${
            light ? "text-white/65" : "text-gray-500"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
