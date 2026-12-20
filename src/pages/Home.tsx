import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Anchor,
  Plane,
  Ship,
  FileCheck,
  Package,
  Truck,
  Globe2,
  BadgeCheck,
  Headset,
  ClipboardCheck,
  Boxes,
  Factory,
  Shirt,
  FlaskConical,
  Wheat,
  Car,
  Building2,
  Laptop,
  CheckCircle2,
  Search,
  CalendarCheck,
  Container,
  MapPin,
  MoveUpRight,
} from "lucide-react";

import QuoteCTA from "../components/QuoteCTA";

const services = [
  {
    title: "Sea Freight",
    description:
      "Reliable FCL, LCL, break bulk and project cargo solutions across major global trade lanes.",
    icon: Ship,
    number: "01",
  },
  {
    title: "Air Freight",
    description:
      "Fast, dependable air cargo solutions for time-sensitive and high-value consignments.",
    icon: Plane,
    number: "02",
  },
  {
    title: "Import Services",
    description:
      "Complete import handling, from overseas pickup and customs clearance to final delivery.",
    icon: Anchor,
    number: "03",
  },
  {
    title: "Export Services",
    description:
      "Coordinated export bookings, documentation, cargo supervision and shipment management.",
    icon: Package,
    number: "04",
  },
  {
    title: "Customs & Documentation",
    description:
      "Accurate documentation and customs coordination through licensed clearing partners.",
    icon: FileCheck,
    number: "05",
  },
  {
    title: "Supply Chain Solutions",
    description:
      "Integrated warehousing, inland transportation and multi-leg logistics solutions.",
    icon: Boxes,
    number: "06",
  },
];

const advantages = [
  {
    title: "Industry Experience",
    description:
      "Over 12 years of leadership experience across India, Qatar and the UAE.",
    icon: Globe2,
  },
  {
    title: "Global Network",
    description:
      "Established relationships with shipping lines, airlines and overseas partners across 20+ countries.",
    icon: MapPin,
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear quotations, itemised charges and no unexpected invoice surprises.",
    icon: BadgeCheck,
  },
  {
    title: "Direct Communication",
    description:
      "Work directly with the people handling your cargo, with one point of contact.",
    icon: Headset,
  },
  {
    title: "Accurate Documentation",
    description:
      "Every document is treated as a critical part of a successful shipment.",
    icon: ClipboardCheck,
  },
  {
    title: "Flexible Solutions",
    description:
      "Logistics planned around your cargo, business requirements and deadlines.",
    icon: Boxes,
  },
];

const process = [
  {
    number: "01",
    title: "Enquiry & Quotation",
    description:
      "Share your shipment requirements and receive a clear, itemised quotation.",
    icon: Search,
  },
  {
    number: "02",
    title: "Booking & Planning",
    description:
      "We coordinate carriers, routing, schedules and required documentation.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Execution & Clearance",
    description:
      "Pickup, shipping documentation and customs coordination are managed.",
    icon: FileCheck,
  },
  {
    number: "04",
    title: "Tracking & Delivery",
    description:
      "Stay informed with shipment updates through to final delivery.",
    icon: Truck,
  },
];

const industries = [
  { name: "Engineering & Machinery", icon: Factory },
  { name: "Textiles & Garments", icon: Shirt },
  { name: "Chemicals", icon: FlaskConical },
  { name: "Food & Agro Products", icon: Wheat },
  { name: "Automotive & Spare Parts", icon: Car },
  { name: "Building Materials", icon: Building2 },
  { name: "Electronics", icon: Laptop },
  { name: "Retail & Consumer Goods", icon: Package },
  { name: "Project Cargo", icon: Container },
];

const trustItems = [
  "Sea Freight",
  "Air Freight",
  "Import & Export",
  "Customs Clearance",
  "Door-to-Door Delivery",
];

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "5,000+", label: "Shipments Handled" },
  { value: "20+", label: "Countries Reached" },
  { value: "100+", label: "Customers Served" },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="h-[2px] w-7 bg-[#C8102E]" />
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E] sm:text-xs">
        {children}
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-[#252525]">
      {/* HERO */}
      {/* <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#202020] sm:min-h-[590px] lg:min-h-[620px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/logistics-hero.jpg')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/25" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#C8102E]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 sm:text-xs">
                Mount Zion Logistics
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Connecting Business
              <br />
              Delivering <span className="text-[#E43B50]">Trust</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              International freight forwarding and supply chain solutions built
              around reliability, transparency and real industry experience.
              From your first enquiry to final delivery, we keep your cargo
              moving.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-[#C8102E] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#C8102E]"
              >
                Get a Free Quote
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/expertise"
                className="inline-flex items-center justify-center gap-3 border border-white/50 px-6 py-3.5 text-xs font-bold text-white transition hover:border-white hover:bg-white hover:text-[#252525]"
              >
                Explore Our Services
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/25 pt-6">
              <div>
                <p className="text-2xl font-bold text-white sm:text-3xl">12+</p>
                <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/60 sm:text-[10px]">
                  Years Experience
                </p>
              </div>

              <div className="border-l border-white/25 pl-4 sm:pl-7">
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  5,000+
                </p>
                <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/60 sm:text-[10px]">
                  Shipments
                </p>
              </div>

              <div className="border-l border-white/25 pl-4 sm:pl-7">
                <p className="text-2xl font-bold text-white sm:text-3xl">20+</p>
                <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/60 sm:text-[10px]">
                  Countries
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* HERO */}

      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#263238] sm:min-h-[590px] lg:min-h-[620px]">
        {/* HERO BACKGROUND */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/logistics-hero.jpg')",
          }}
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/25" />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-20 pb-40 sm:px-8 sm:pb-44 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D97736]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 sm:text-xs">
                Mount Zion Logistics
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Connecting Business
              <br />
              Delivering <span className="text-[#D97736]">Trust</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              International freight forwarding and supply chain solutions built
              around reliability, transparency and real industry experience.
              From your first enquiry to final delivery, we keep your cargo
              moving.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-[#D97736] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#263238]"
              >
                Get a Free Quote
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                to="/expertise"
                className="inline-flex items-center justify-center gap-3 border border-white/50 px-6 py-3.5 text-xs font-bold text-white transition hover:border-white hover:bg-white hover:text-[#263238]"
              >
                Explore Our Services
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/25 pt-6">
              <div>
                <p className="text-2xl font-bold text-white sm:text-3xl">12+</p>
                <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/60 sm:text-[10px]">
                  Years Experience
                </p>
              </div>

              <div className="border-l border-white/25 pl-4 sm:pl-7">
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  5,000+
                </p>
                <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/60 sm:text-[10px]">
                  Shipments
                </p>
              </div>

              <div className="border-l border-white/25 pl-4 sm:pl-7">
                <p className="text-2xl font-bold text-white sm:text-3xl">20+</p>
                <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/60 sm:text-[10px]">
                  Countries
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ANIMATED TRANSPORT TRUCK */}
        <div className="hero-truck-track" aria-hidden="true">
          {/* ROAD */}
          <div className="hero-road">
            <div className="hero-road-dashes" />
          </div>

          {/* TRUCK IMAGE */}
          <img
            src="/images/logistics-truck.png"
            alt=""
            className="hero-truck-image"
            draggable="false"
          />
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-5 py-5 sm:px-8 lg:justify-between">
          {trustItems.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-[11px] font-semibold text-[#444] sm:text-xs"
            >
              <CheckCircle2 size={15} className="shrink-0 text-[#C8102E]" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <img
              src="/images/logistics-about.jpg"
              alt="International freight and logistics operations"
              className="h-[300px] w-full object-cover sm:h-[390px] lg:h-[420px]"
            />

            <div className="absolute -bottom-4 right-4 bg-[#C8102E] px-6 py-4 text-white sm:right-6">
              <p className="text-3xl font-bold">12+</p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-widest text-white/80">
                Years of Experience
              </p>
            </div>
          </div>

          <div>
            <SectionLabel>Who We Are</SectionLabel>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#252525] sm:text-4xl">
              Logistics That
              <br />
              <span className="text-[#C8102E]">Moves You Forward.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Moving cargo across borders should be straightforward. At Mount
              Zion Logistics, we work to make international shipping more
              transparent, coordinated and dependable.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              We are an international freight forwarding company handling sea
              freight, air freight, import and export operations and complete
              supply chain solutions for businesses across India and global
              markets.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              With more than 5,000 shipments handled and leadership experience
              across India, Qatar and the United Arab Emirates, we understand
              what it takes to move cargo efficiently.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              We believe in honest quotations, careful documentation, direct
              communication and keeping customers informed throughout the
              shipment journey.
            </p>

            <Link
              to="/our-story"
              className="group mt-7 inline-flex items-center gap-3 border-b border-[#C8102E] pb-2 text-xs font-bold text-[#252525] transition hover:text-[#C8102E]"
            >
              Discover Our Story
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="border-y border-gray-100 bg-[#FAFAFA] px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 lg:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`text-center ${
                index % 2 !== 0 ? "sm:border-l sm:border-gray-200" : ""
              } ${index > 1 ? "lg:border-l lg:border-gray-200" : ""}`}
            >
              <p className="text-3xl font-bold tracking-tight text-[#C8102E] sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500 sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <SectionLabel>Our Expertise</SectionLabel>

              <h2 className="text-3xl font-bold tracking-tight text-[#252525] sm:text-4xl">
                Complete Logistics.
                <br />
                <span className="text-[#C8102E]">One Reliable Partner.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500">
              From international freight forwarding to customs coordination, we
              bring your logistics requirements together under one coordinated
              solution.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  to="/expertise"
                  key={service.title}
                  className="group relative border border-gray-200 bg-white p-6 transition duration-300 hover:border-[#C8102E] hover:shadow-md sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center bg-[#FCECEF] text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-base font-bold text-[#252525]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-gray-500">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-[11px] font-bold text-[#C8102E]">
                    Explore Service
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#C8102E] transition-all duration-300 group-hover:w-full" />
                </Link>
              );
            })}
          </div>

          <div className="mt-9 flex justify-center">
            <Link
              to="/expertise"
              className="inline-flex items-center gap-3 bg-[#C8102E] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-[#A50C25]"
            >
              View All Services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex items-center justify-center">
              <SectionLabel>Why Mount Zion</SectionLabel>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#252525] sm:text-4xl">
              More Than Moving Cargo.
              <span className="block text-[#C8102E]">Building Confidence.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              Reliable logistics is built on experience, communication and
              accountability. These are the principles behind everything we do.
            </p>
          </div>

   

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden border border-gray-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#C8102E]/40 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] sm:p-7"
                >
                  {/* Number and Icon */}
                  <div className="flex items-center justify-between">
              

                    <div className="flex h-12 w-12 items-center justify-center bg-[#C8102E]/[0.07] transition-all duration-500 group-hover:bg-[#C8102E] ">
                      <Icon
                        size={22}
                        strokeWidth={1.7}
                        className="text-[#C8102E] transition-colors duration-500 group-hover:text-white"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-7">
                    <h3 className="text-base font-bold text-[#252525] transition-colors duration-300 group-hover:text-[#C8102E]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#C8102E] transition-all duration-500 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionLabel>Our Process</SectionLabel>

              <h2 className="text-3xl font-bold leading-tight text-[#252525] sm:text-4xl">
                A Clear Path
                <br />
                <span className="text-[#C8102E]">From Start to Finish.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
                Shipping internationally involves many moving parts. We
                coordinate each stage to make your experience straightforward,
                organised and transparent.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-3 bg-[#C8102E] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-[#A50C25]"
              >
                Start Your Shipment
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="grid gap-0 sm:grid-cols-2">
              {process.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.number}
                    className={`border-gray-200 p-6 transition hover:bg-[#FAFAFA] sm:p-7 ${
                      index < 2 ? "border-b" : ""
                    } ${index % 2 === 0 ? "sm:border-r" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center bg-[#FCECEF] text-[#C8102E]">
                        <Icon size={20} />
                      </div>
                    </div>

                    <h3 className="mt-6 text-sm font-bold text-[#252525]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-gray-500">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-[#FAFAFA] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <SectionLabel>Industries We Serve</SectionLabel>

              <h2 className="text-3xl font-bold leading-tight text-[#252525] sm:text-4xl">
                Supporting
                <br />
                <span className="text-[#C8102E]">Every Industry.</span>
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-gray-500">
              Different industries have different cargo requirements. We
              coordinate logistics and documentation around the specific needs
              of your business and products.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <div
                  key={industry.name}
                  className="group relative flex min-h-[155px] flex-col justify-between overflow-hidden border border-gray-200 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)] sm:p-6"
                >
                  {/* Number and Icon */}
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/[0.07] transition-all duration-500 group-hover:bg-[#C8102E]">
                      <Icon
                        size={23}
                        strokeWidth={1.6}
                        className="!text-[#C8102E] transition-all duration-500 group-hover:!text-white"
                      />
                    </div>
                  </div>

                  {/* Industry Name */}
                  <div className="mt-8">
                    <h3 className="text-sm font-bold leading-5 text-[#333333] transition-colors duration-300 group-hover:text-[#C8102E]">
                      {industry.name}
                    </h3>

                    <div className="mt-3 h-[2px] w-7 bg-[#C8102E] transition-all duration-500 group-hover:w-14" />
                  </div>

                  {/* Decorative background */}
                  <div className="pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-[#C8102E]/[0.035] transition-transform duration-700 group-hover:scale-[2.5]" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GLOBAL MESSAGE */}
      <section className="bg-[#F7F7F7] px-5 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <SectionLabel>Your Global Logistics Partner</SectionLabel>

            <h2 className="text-2xl font-bold leading-tight text-[#222222] sm:text-3xl lg:text-4xl">
              Wherever Business Takes You,
              <span className="text-[#C8102E]"> We Help You Get There.</span>
            </h2>
          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-[#C8102E] px-6 py-3.5 text-xs font-bold text-white transition hover:bg-[#A50D25]"
          >
            Talk to Our Team
            <MoveUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <QuoteCTA
        eyebrow="Let's Move Your Cargo"
        title="Ready to Move Your Cargo?"
        description="Tell us what you are shipping and where it needs to go. We will come back with a clear, itemised quotation and a realistic schedule — no obligation."
        primaryText="Get Your Quote"
        primaryLink="/contact"
        secondaryText="Contact Our Team"
        secondaryLink="/contact"
      />
    </main>
  );
}
