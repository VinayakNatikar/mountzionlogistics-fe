import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";

interface QuoteCTAProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryText?: string;
  primaryLink?: string;
  secondaryText?: string;
  secondaryLink?: string;
}

export default function QuoteCTA({
  eyebrow = "Let's Move Forward",
  title = "Ready to Simplify Your Logistics?",
  description = "Connect with our team to discuss your logistics requirements and discover a solution built around your business.",
  primaryText = "Request a Quote",
  primaryLink = "/contact",
  secondaryText = "Contact Our Team",
  secondaryLink = "/contact",
}: QuoteCTAProps) {
  return (
    <section className="bg-[#F7F7F7] px-5 py-12 sm:px-8 sm:py-14 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-xl border border-gray-200 bg-white px-6 py-10 shadow-sm sm:px-10 lg:flex-row lg:px-14 lg:py-12">
        <div className="max-w-2xl text-center lg:text-left">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
            {eyebrow}
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#222222] sm:text-4xl">
            {title}
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            {description}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            to={primaryLink}
            className="inline-flex items-center justify-center gap-3 rounded-md bg-[#C8102E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#A80D26]"
          >
            {primaryText}
            <ArrowRight size={17} />
          </Link>

          <Link
            to={secondaryLink}
            className="inline-flex items-center justify-center gap-3 rounded-md border border-gray-300 px-7 py-3.5 text-sm font-semibold text-[#333333] transition hover:border-[#C8102E] hover:text-[#C8102E]"
          >
            <Phone size={16} />
            {secondaryText}
          </Link>
        </div>
      </div>
    </section>
  );
}
