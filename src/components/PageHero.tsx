import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight, Home } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  description?: string;
  image?: string;
  breadcrumb?: string;
}

export default function PageHero({
  title,
  subtitle,
  description,
  image = "/images/logistics-hero.jpg",
  breadcrumb,
}: PageHeroProps) {
  return (
    // <section className="relative flex min-h-[290px] items-center overflow-hidden bg-[#171717] sm:min-h-[330px] lg:min-h-[370px]">
    <section className="relative flex min-h-[360px] items-center overflow-hidden bg-[#171717] sm:min-h-[420px] lg:min-h-[480px]">
      {/* Background Image */}
      {/* <div
        className="absolute inset-0 scale-[1.02] bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      /> */}
      <div
        className="absolute inset-0 bg-cover bg-top"
        style={{ backgroundImage: `url(${image})` }}
      />
      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />

      {/* Subtle Red Accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-20 bg-[#C8102E] sm:w-28" />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-[11px] font-medium tracking-wide text-white/60 sm:text-xs">
          <Link
            to="/"
            className="flex items-center gap-1.5 transition hover:text-white"
          >
            <Home size={13} />
            Home
          </Link>

          <ChevronRight size={13} className="text-white/40" />

          <span className="text-white">{breadcrumb || title}</span>
        </div>

        {/* Content */}
        <div className="max-w-3xl">
          {/* Subtitle */}
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#C8102E]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/85 sm:text-xs">
              {subtitle}
            </p>
          </div>

          {/* Title */}
          <h1 className="max-w-3xl text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[52px]">
            {title}
          </h1>

          {/* Description */}
          {description && (
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-[15px] sm:leading-8">
              {description}
            </p>
          )}

          {/* CTA */}
          <Link
            to="/contact"
            className="group mt-7 inline-flex items-center gap-4 border border-white/35 bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#222222] transition-all duration-300 hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-black"
          >
            Get In Touch
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
