import {
  ArrowRight,
  Award,
  Globe2,
  Handshake,
  HeartHandshake,
  ShieldCheck,
  Target,
  Eye,
  Users,
  CheckCircle2,
  Clock3,
  Ship,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import QuoteCTA from "../components/QuoteCTA";

const values = [
  {
    title: "Integrity",
    description:
      "We do what we said we would do, and we say so plainly when something goes wrong. Trust is the only asset in this business that cannot be bought.",
    icon: ShieldCheck,
  },
  {
    title: "Reliability",
    description:
      "Schedules are commitments, not estimates. When we confirm a cut-off, a sailing or a delivery, we plan backwards from it.",
    icon: Clock3,
  },
  {
    title: "Transparency",
    description:
      "Open pricing, clear documentation and honest status updates. No hidden charges, no vague answers, no silence.",
    icon: Eye,
  },
  {
    title: "Customer Focus",
    description:
      "Every shipment belongs to a business with a deadline behind it. We build the solution around that deadline.",
    icon: HeartHandshake,
  },
  {
    title: "Global Partnership",
    description:
      "Our strength is our network. We invest in long-term relationships with carriers, agents and vendors worldwide.",
    icon: Globe2,
  },
  {
    title: "Excellence",
    description:
      "We measure ourselves on accuracy, response time and problem resolution — and we keep improving all three.",
    icon: Award,
  },
];

const commitments = [
  "Move cargo reliably and plan every shipment around the customer's deadline.",
  "Quote clearly, explain every charge and avoid unexpected costs.",
  "Communicate proactively when schedules or shipment details change.",
  "Treat documentation as a core discipline.",
  "Build long-term relationships through performance and trust.",
  "Comply with customs and trade regulations and conduct business honestly.",
];

const leaders = [
  {
    name: "Uttam Shetty",
    role: "Managing Director",
    image: "/images/uttam-shetty.png",
    description:
      "Uttam Shetty is an accomplished logistics and operations professional with over 12 years of industry experience across India, Qatar and the United Arab Emirates.",
    paragraphs: [
      "He possesses extensive expertise in international procurement, logistics management, supply chain operations, strategic sourcing, commercial negotiations and vendor relationship management. His professional experience includes managing procurement functions and coordinating complex operational and international business requirements across multiple markets.",
      "As Managing Director of Mount Zion Logistics, he brings a strong operational perspective, commercial insight and a commitment to excellence. He is focused on developing reliable, efficient and cost-effective international logistics solutions, with expertise spanning sea freight, air freight, import and export services.",
      "His leadership vision is centred on building strong global partnerships, delivering dependable customer service and establishing Mount Zion Logistics as a trusted name in the international logistics and shipping industry.",
    ],
    expertise: [
      "International Freight & Logistics",
      "Sea Freight and Air Freight",
      "Import & Export Operations",
      "Business Operations & Development",
      "Supply Chain Management",
      "Strategic Procurement",
      "Commercial Negotiations",
      "Vendor & Partner Management",
    ],
    initials: "US",
  },
  {
    name: "Ms. Nandini",
    role: "Chief Executive Officer (CEO)",
    description:
      "Ms. Nandini is an accomplished logistics professional with over 12 years of comprehensive industry experience across India and international markets.",
    paragraphs: [
      "She possesses extensive knowledge of end-to-end logistics operations, international freight forwarding, import and export management, shipment coordination and global supply chain solutions.",
      "Throughout her professional career she has successfully handled and managed logistics requirements for more than 100 customers across India and international markets, building strong business relationships and delivering solutions tailored to diverse customer requirements.",
      "Her expertise spans international sea freight, air freight, import and export operations, freight forwarding, customs clearance and documentation, shipment management and end-to-end logistics solutions.",
      "As Chief Executive Officer of Mount Zion Logistics, she brings valuable industry experience, deep operational knowledge and a consistently customer-focused approach to strengthening the company's global presence.",
    ],
    expertise: [
      "International Freight Forwarding",
      "Sea Freight and Air Freight",
      "Import & Export Management",
      "End-to-End Logistics Solutions",
      "Logistics Documentation",
      "Customs Clearance and Documentation",
      "Shipment Management & Tracking",
      "Client Relationship Management",
    ],
    initials: "MN",
  },
];

const statistics = [
  { value: "12+", label: "Years of Experience" },
  { value: "5,000+", label: "Shipments Handled" },
  { value: "20+", label: "Countries Reached" },
  { value: "100+", label: "Customers Served" },
];

const companyFeatures = [
  {
    icon: Ship,
    title: "Complete Freight Solutions",
    description:
      "We operate across sea freight, air freight, import and export services, customs clearance and documentation, warehousing support, inland transportation and project cargo movements.",
  },
  {
    icon: Users,
    title: "Direct Accountability",
    description:
      "We are deliberately structured to stay close to the cargo. Our teams are small, accountable and directly contactable, without unnecessary layers between the customer and the shipment.",
  },
  {
    icon: Globe2,
    title: "A Global Partner Network",
    description:
      "Our network includes carriers, airlines, overseas agents and licensed customs brokers across more than 20 countries.",
  },
];

export default function OurStory() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        title="Our Story"
        subtitle="Built on experience. Driven by relationships. Measured by the shipments we get right."
        breadcrumb="Our Story"
        image="/images/logistics-about.jpg"
      />

      {/* COMPANY STORY */}
      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Where It Started"
              title="Built to Do Logistics Differently"
            />

            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              <p>
                Mount Zion Logistics began with a straightforward observation,
                drawn from more than a decade of working inside the logistics
                industry across three countries: most shipping problems are not
                caused by ships. They are caused by communication — a document
                raised incorrectly, a cut-off nobody flagged, a cost nobody
                mentioned, a phone call nobody returned.
              </p>

              <p>
                Our founders spent years on the operating side of international
                trade — managing procurement in Qatar and the UAE, coordinating
                freight movements across India, negotiating with carriers,
                chasing clearances and handling the consequences when something
                went wrong. They saw how much time, money and goodwill was lost
                not to genuine operational failures, but to avoidable ones.
              </p>

              <p>
                Mount Zion Logistics was established to address exactly that
                gap: a freight forwarding company where experienced operators
                handle the cargo personally, where quotations are honest, where
                documentation is treated as a discipline, and where the customer
                hears about a problem from us rather than from the port.
              </p>

              <p>
                Today we handle sea freight, air freight, import and export
                operations and complete supply chain solutions for customers
                across India and international markets — and that founding
                principle has not changed. We would rather lose a shipment on
                price than win it on a promise we cannot keep.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 bg-red-50" />

            <img
              src="/images/logistics-about.jpg"
              alt="Mount Zion Logistics freight forwarding operations"
              className="relative z-10 h-[340px] w-full object-cover sm:h-[440px]"
            />

            <div className="absolute -right-2 -top-3 z-20 max-w-[220px] border-l-4 border-[#C8102E] bg-white p-5 shadow-xl sm:-right-4 sm:p-6">
              <Globe2 className="mb-3 text-[#C8102E]" size={28} />

              <p className="text-xl font-extrabold text-gray-900">
                Global Reach
              </p>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Personal service built on experience and trusted relationships.
              </p>
            </div>

            <div className="absolute -bottom-5 right-5 z-20 hidden bg-[#C8102E] px-5 py-3 text-white sm:block">
              <p className="text-xs font-bold uppercase tracking-widest">
                Mount Zion Logistics
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Who We Are"
              title="Experienced People. Accountable Logistics."
              description="Mount Zion Logistics is an international freight forwarding and logistics company serving importers, exporters, manufacturers and traders."
              align="center"
            />
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {companyFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-lg sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-red-50 text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <span className="mt-5 block text-xs font-bold tracking-widest text-[#C8102E]">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-gray-200 py-8 text-center sm:grid-cols-4">
            {statistics.map((item) => (
              <div key={item.label}>
                <p className="text-3xl font-extrabold tracking-tight text-[#C8102E] sm:text-4xl">
                  {item.value}
                </p>

                <p className="mt-2 text-xs font-medium text-gray-500 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      {/* <section className="bg-[#181818] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Direction"
            title="Vision & Mission"
            description="The principles that guide our decisions, our service and the relationships we build."
            align="center"
            light
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center bg-[#C8102E] text-white">
                <Eye size={25} />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                Our Vision
              </p>

              <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                Connecting Businesses Across Continents
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
                To be recognised among the most trusted and dependable names in
                international logistics — connecting businesses across
                continents through reliable freight solutions, transparent
                service and lasting partnerships.
              </p>
            </div>

            <div className="border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center bg-white text-[#C8102E]">
                <Target size={25} />
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                Our Mission
              </p>

              <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                Delivering Logistics with Confidence
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
                To deliver seamless, efficient and cost-effective freight
                forwarding solutions by sea and air — supported by accurate
                documentation, proactive communication and a global partner
                network — so that our customers can trade across borders with
                complete confidence.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* VISION AND MISSION */}
      <section className="relative overflow-hidden bg-[#F5F7FA] px-5 py-20 sm:px-8 lg:py-24">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#0B223D]/[0.05]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full border border-[#C8102E]/[0.05]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C8102E]">
              Our Direction
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0B223D] sm:text-4xl lg:text-5xl">
              Vision & Mission
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              The principles that guide our decisions, our service and the
              relationships we build across the global logistics industry.
            </p>

            <div className="mx-auto mt-6 h-1 w-16 bg-[#C8102E]" />
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {/* VISION */}
            <article className="group relative overflow-hidden border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D6B342] hover:shadow-xl sm:p-10">
              <div className="absolute -right-5 -top-8 text-[130px] font-black leading-none text-[#0B223D]/[0.035]">
                01
              </div>

              <div className="relative z-10 flex h-16 w-16 items-center justify-center bg-[#0B223D] text-white transition duration-300 group-hover:bg-[#C8102E]">
                <Eye size={30} strokeWidth={1.7} />
              </div>

              <p className="relative z-10 mt-8 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C8102E]">
                Our Vision
              </p>

              <h3 className="relative z-10 mt-3 max-w-md text-2xl font-extrabold leading-snug text-[#0B223D] sm:text-3xl">
                Connecting Businesses Across Continents
              </h3>

              <p className="relative z-10 mt-5 text-sm leading-8 text-gray-600 sm:text-base">
                To be recognised among the most trusted and dependable names in
                international logistics — connecting businesses across
                continents through reliable freight solutions, transparent
                service and lasting partnerships.
              </p>

              <div className="relative z-10 mt-8 flex items-center gap-3 border-t border-gray-100 pt-6">
                <Globe2 size={20} className="text-[#C8102E]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B223D]">
                  Building Global Connections
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#C8102E] transition-all duration-500 group-hover:w-full" />
            </article>

            {/* MISSION */}
            <article className="group relative overflow-hidden border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D6B342] hover:shadow-xl sm:p-10">
              <div className="absolute -right-5 -top-8 text-[130px] font-black leading-none text-[#0B223D]/[0.035]">
                02
              </div>

              <div className="relative z-10 flex h-16 w-16 items-center justify-center bg-[#C8102E] text-white transition duration-300 group-hover:bg-[#0B223D]">
                <Target size={30} strokeWidth={1.7} />
              </div>

              <p className="relative z-10 mt-8 text-xs font-extrabold uppercase tracking-[0.22em] text-[#C8102E]">
                Our Mission
              </p>

              <h3 className="relative z-10 mt-3 max-w-md text-2xl font-extrabold leading-snug text-[#0B223D] sm:text-3xl">
                Delivering Logistics with Confidence
              </h3>

              <p className="relative z-10 mt-5 text-sm leading-8 text-gray-600 sm:text-base">
                To deliver seamless, efficient and cost-effective freight
                forwarding solutions by sea and air — supported by accurate
                documentation, proactive communication and a global partner
                network — so that our customers can trade across borders with
                complete confidence.
              </p>

              <div className="relative z-10 mt-8 flex items-center gap-3 border-t border-gray-100 pt-6">
                <Ship size={20} className="text-[#C8102E]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0B223D]">
                  Delivering Dependable Solutions
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#C8102E] transition-all duration-500 group-hover:w-full" />
            </article>
          </div>
        </div>
      </section>

      {/* MISSION COMMITMENTS */}
      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Our Commitments"
              title="Our Mission in Practice"
              description="Our mission is reflected in the way we plan, communicate and manage every shipment."
            />
          </div>

          <div className="space-y-4">
            {commitments.map((commitment, index) => (
              <div
                key={commitment}
                className="flex items-start gap-3 border-b border-gray-100 pb-4 last:border-0"
              >
                <CheckCircle2
                  size={19}
                  className="mt-1 shrink-0 text-[#C8102E]"
                />

                <p className="text-sm leading-7 text-gray-600">
                  <span className="mr-2 font-bold text-gray-900">
                    0{index + 1}.
                  </span>
                  {commitment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Principles"
            title="What We Stand For"
            description="Six values that shape how we work with customers, partners and one another."
            align="center"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-lg sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center bg-red-50 text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
                      <Icon size={24} />
                    </div>

                    <span className="text-3xl font-extrabold text-gray-100">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-gray-900">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      {/* <section
        id="leadership"
        className="scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The People Behind Mount Zion"
            title="Our Leadership"
            description="Mount Zion Logistics is led by a Managing Director and a Chief Executive Officer with over a decade each of hands-on logistics and operations experience across India and international markets."
            align="center"
          />

          <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
            {leaders.map((leader, index) => (
              <article
                key={leader.name}
                className="overflow-hidden border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
              >
                <div className="relative bg-[#181818] p-7 sm:p-8">
                  <div className="absolute right-0 top-0 h-full w-1 bg-[#C8102E]" />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl font-extrabold text-white">
                      {leader.initials}
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-400">
                        {index === 0 ? "Leadership" : "Executive Leadership"}
                      </p>

                      <h3 className="mt-2 text-2xl font-extrabold text-white">
                        {leader.name}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-gray-300">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-sm font-semibold leading-7 text-gray-900">
                    {leader.description}
                  </p>

                  <div className="mt-5 space-y-4 text-sm leading-7 text-gray-600">
                    {leader.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-gray-200 pt-6">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-900">
                      Areas of Expertise
                    </h4>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {leader.expertise.map((item) => (
                        <div key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            size={15}
                            className="mt-1 shrink-0 text-[#C8102E]"
                          />

                          <span className="text-xs leading-5 text-gray-600">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* LEADERSHIP */}
      <section
        id="leadership"
        className="scroll-mt-24 bg-gray-50 px-5 py-16 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C8102E]">
                The People Behind Mount Zion
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0B223D] sm:text-4xl lg:text-5xl">
                Leadership That Moves Us Forward.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-600">
              Experienced leadership, international industry knowledge and a
              commitment to building dependable logistics partnerships.
            </p>
          </div>
          {/* MANAGING DIRECTOR */}
          <div className="grid overflow-hidden bg-[#0B223D] shadow-xl lg:grid-cols-[0.85fr_1.15fr]">
            {/* IMAGE */}
            <div className="relative min-h-[350px] overflow-hidden sm:min-h-[480px]">
              <img
                src="/images/uttam-shetty.png"
                alt="Uttam Shetty - Managing Director"
                className="absolute inset-0 h-full w-full object-cover object-center"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B223D]/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <span className="inline-block bg-[#C8102E] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                  Company Leadership
                </span>
              </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D6B342]">
                Managing Director
              </p>

              <h3 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Uttam Shetty
              </h3>

              <div className="mt-5 h-1 w-16 bg-[#C8102E]" />

              <p className="mt-6 text-sm font-semibold leading-7 text-gray-100">
                {leaders[0].description}
              </p>

              <div className="mt-5 space-y-3 text-sm leading-7 text-gray-300">
                {leaders[0].paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <h4 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#D6B342]">
                  Areas of Expertise
                </h4>

                <div className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                  {leaders[0].expertise.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#D6B342]"
                      />
                      <span className="text-xs leading-5 text-gray-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
       
          {/* CEO PROFILE */}
          <div className="mt-8 grid overflow-hidden bg-[#0B223D] shadow-xl md:grid-cols-[260px_1fr]">
            {/* CEO INTRODUCTION */}
            <div className="relative flex flex-col justify-center overflow-hidden border-b border-white/10 p-7 text-white sm:p-9 md:border-b-0 md:border-r md:border-white/10">
              <div className="absolute right-0 top-0 h-full w-1 bg-[#C8102E]" />

              <div className="absolute -right-5 -top-5 text-[130px] font-black leading-none text-white/[0.035]">
                02
              </div>

              <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl font-extrabold text-white">
                MN
              </div>

              <p className="relative z-10 mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6B342]">
                Executive Leadership
              </p>

              <h3 className="relative z-10 mt-3 text-2xl font-extrabold">
                Ms. Nandini
              </h3>

              <p className="relative z-10 mt-2 text-sm text-gray-300">
                Chief Executive Officer (CEO)
              </p>

              <div className="relative z-10 mt-6 h-1 w-12 bg-[#C8102E]" />
            </div>

            {/* CEO DETAILS */}
            <div className="p-7 text-white sm:p-9 lg:p-10">
              <p className="text-sm font-semibold leading-7 text-gray-100">
                {leaders[1].description}
              </p>

              <div className="mt-5 space-y-3 text-sm leading-7 text-gray-300">
                {leaders[1].paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <h4 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#D6B342]">
                  Areas of Expertise
                </h4>

                <div className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                  {leaders[1].expertise.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#D6B342]"
                      />
                      <span className="text-xs leading-5 text-gray-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        
        </div>
      </section>

      {/* POSITIONING STATEMENT */}
      <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center bg-red-50 text-[#C8102E]">
            <Handshake size={30} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#C8102E]">
            Our Promise
          </p>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
            Global Reach. Personal Accountability.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-gray-600 sm:text-base">
            For importers and exporters who need their cargo to move on time and
            arrive without complications, Mount Zion Logistics combines hands-on
            operational experience across India, Qatar and the UAE with a
            responsive, personally accountable service model. Our customers have
            direct access to the people actually handling their cargo.
          </p>

          <Link
            to="/expertise"
            className="mt-7 inline-flex items-center gap-3 bg-[#C8102E] px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Explore Our Expertise
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <QuoteCTA
        eyebrow="Work With Us"
        title="Let's Build Something Reliable"
        description="Whether you are shipping for the first time or looking for a forwarder who actually calls back, we would like to hear what you are moving."
        primaryText="Talk to Our Team"
        primaryLink="/contact"
        secondaryText="See Our Expertise"
        secondaryLink="/expertise"
      />
    </main>
  );
}


