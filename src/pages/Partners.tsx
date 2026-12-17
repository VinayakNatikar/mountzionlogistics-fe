import {
  ArrowRight,
  Ship,
  Plane,
  Globe2,
  FileCheck,
  Truck,
  Warehouse,
  Package,
  ShieldCheck,
  Handshake,
  Network,
  Building2,
  Mail,
  MapPin,
  CheckCircle2,
  Users,
  Anchor,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import QuoteCTA from "../components/QuoteCTA";

const partnerCategories = [
  {
    title: "Shipping Lines & NVOCC Partners",
    description:
      "Carrier and consolidator relationships across major trade lanes, helping us coordinate competitive rates and dependable cargo space.",
    icon: Ship,
  },
  {
    title: "Airline & Air Cargo Partners",
    description:
      "International airline and cargo handling arrangements for standard, express and charter movements.",
    icon: Plane,
  },
  {
    title: "Overseas Agent Network",
    description:
      "Agents at origin and destination who coordinate pickup, clearance and delivery with clear communication.",
    icon: Globe2,
  },
  {
    title: "Licensed Customs Brokers",
    description:
      "Experienced customs broker partners who coordinate clearance documentation and help resolve shipment queries.",
    icon: FileCheck,
  },
  {
    title: "Transportation Partners",
    description:
      "FTL, LTL, trailer and over-dimensional cargo operators for inland movements across India.",
    icon: Truck,
  },
  {
    title: "Warehousing & CFS Partners",
    description:
      "Container freight stations, bonded facilities and warehouses for consolidation, storage and cargo handling.",
    icon: Warehouse,
  },
  {
    title: "Packing & Fumigation Services",
    description:
      "Export packing, crating, palletisation and ISPM-15 compliant treatment coordination through service partners.",
    icon: Package,
  },
  {
    title: "Insurance Partners",
    description:
      "Marine and air cargo insurance coordination through partners, with guidance on appropriate transit cover.",
    icon: ShieldCheck,
  },
];

const partnerBenefits = [
  {
    title: "Transparent Communication",
    description:
      "Clear updates, responsive coordination and honest communication throughout every shipment.",
    icon: Mail,
  },
  {
    title: "Reliable Coordination",
    description:
      "A practical approach to working together, managing milestones and addressing shipment requirements.",
    icon: Network,
  },
  {
    title: "Long-Term Relationships",
    description:
      "We value consistent performance, fair commercial practices and partnerships built on trust.",
    icon: Handshake,
  },
];

const tradeLanes = [
  {
    title: "India ↔ Middle East",
    description: "UAE, Qatar, Saudi Arabia and the wider GCC region.",
  },
  {
    title: "India ↔ Southeast Asia",
    description: "Singapore, Malaysia and surrounding markets.",
  },
  {
    title: "India ↔ Far East",
    description: "China, Hong Kong and other Far East markets.",
  },
  {
    title: "India ↔ Europe",
    description: "European markets including Rotterdam, Hamburg and Antwerp.",
  },
  {
    title: "India ↔ United States",
    description: "East Coast and West Coast trade movements.",
  },
  {
    title: "India ↔ Africa",
    description: "East and Southern African markets.",
  },
];

const partnerRequirements = [
  "A proven track record on the lanes you serve, with references we can check.",
  "Responsive communication — we expect replies within the working day, and we give the same.",
  "Transparent, itemised pricing with no undisclosed local charges.",
  "Sound financial standing and clear payment practices.",
  "A genuine commitment to the cargo, not just the commission.",
];

const partnerTypes = [
  "Overseas Freight Forwarding Agent",
  "Shipping Line / NVOCC",
  "Airline / Air Cargo Agent",
  "Customs Broker / CHA",
  "Transporter",
  "Warehousing / CFS Operator",
  "Packing / Fumigation Partner",
  "Other",
];

function PartnerCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="group border border-gray-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-lg sm:p-7">
      <div className="flex h-12 w-12 items-center justify-center bg-red-50 text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
        <Icon size={24} />
      </div>

      <h3 className="mt-5 text-lg font-bold text-gray-900">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-gray-600">{description}</p>
    </div>
  );
}

export default function Partners() {
  return (
    <main className="overflow-hidden bg-white">
      <PageHero
        title="Our Partners & Network"
        subtitle="No freight forwarder moves cargo alone. Our reliability rests on a carefully built network of carriers, airlines, overseas agents and licensed brokers — and on the customers who keep coming back."
        breadcrumb="Our Partners"
        image="/images/logistics-partners.jpg"
      />

      {/* INTRODUCTION */}
      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading
            eyebrow="The Strength Behind Every Shipment"
            title="The Network Behind Every Shipment"
            align="center"
          />

          <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
            <p>
              When you hand us a consignment, you draw on relationships built
              through years of logistics experience and shipment coordination
              across international markets. Shipping lines that help secure
              space when the market is tight. Overseas agents who coordinate
              cargo at origin and destination. Customs brokers who help resolve
              documentation and clearance queries. Transporters who deliver
              cargo as planned.
            </p>

            <p>
              Those relationships are the real infrastructure of freight
              forwarding. We treat them with the same care as our customer
              relationships — through timely communication, transparent
              commercial practices and accountability.
            </p>
          </div>
        </div>
      </section>

      {/* NETWORK STATS */}
      <section className="bg-[#181818] px-5 py-10 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 text-center sm:grid-cols-3">
          {[
            {
              icon: Globe2,
              value: "20+",
              label: "Countries Reached",
            },
            {
              icon: Package,
              value: "5,000+",
              label: "Shipments Handled",
            },
            {
              icon: Users,
              value: "100+",
              label: "Customers Served",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label}>
                <Icon className="mx-auto text-red-400" size={27} />

                <p className="mt-3 text-3xl font-extrabold text-white">
                  {item.value}
                </p>

                <p className="mt-2 text-sm text-gray-400">{item.label}</p>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-7 max-w-4xl text-center text-xs leading-6 text-gray-500">
          Figures are based on the company content document and should be
          verified against current company records before publication.
        </p>
      </section>

      {/* PARTNER CATEGORIES */}
      <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Global Network"
            title="The Partners Who Make It Possible"
            description="Our logistics network brings together the service providers and specialists needed to coordinate cargo movements across borders."
            align="center"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnerCategories.map((partner) => (
              <PartnerCard
                key={partner.title}
                title={partner.title}
                description={partner.description}
                icon={partner.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CARRIER APPROACH */}
      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex h-12 w-12 items-center justify-center bg-red-50 text-[#C8102E]">
              <Anchor size={26} />
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#C8102E]">
              Carrier Relationships
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Carriers We Work With
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              We book across major global shipping lines and international
              airlines, selecting the carrier for each shipment on the basis of
              schedule reliability, equipment availability and rate — not on who
              pays us the most commission.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Our focus is on finding a suitable service for each cargo
              requirement and coordinating the movement with the relevant
              carrier and service partners.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-3 bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Discuss Your Shipment
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative overflow-hidden bg-[#181818] p-7 sm:p-9">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[30px] border-white/5" />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                How We Select
              </p>

              <h3 className="mt-3 text-2xl font-extrabold text-white">
                The Right Carrier for Every Cargo
              </h3>

              <div className="mt-7 space-y-5">
                {[
                  {
                    title: "Schedule Reliability",
                    text: "Choosing services that align with cargo readiness and delivery requirements.",
                  },
                  {
                    title: "Equipment Availability",
                    text: "Considering the equipment and space needed for the shipment.",
                  },
                  {
                    title: "Competitive Rates",
                    text: "Evaluating the overall freight cost and service value.",
                  },
                  {
                    title: "Operational Coordination",
                    text: "Working with relevant service partners to manage shipment milestones.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-red-400"
                    />

                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-gray-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER TRUST */}
      <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Our Customers"
              title="Trusted By Businesses Across India and Beyond"
            />

            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              <p>
                Our leadership has handled logistics requirements for customers
                across India and international markets — including
                manufacturers, exporters, importers, traders and distributors.
                From first-time shippers sending a single consignment to
                established businesses running regular container programmes, we
                understand that every shipment matters.
              </p>

              <p>
                What these businesses have in common is the need to move cargo
                predictably. They value a logistics partner who communicates
                honestly, takes responsibility and provides practical support
                when plans change.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-3 font-bold text-[#C8102E] transition hover:gap-5"
            >
              Work With Our Team
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="bg-[#181818] p-6 text-white sm:col-span-2 sm:p-8">
              <Building2 size={28} className="text-red-400" />

              <h3 className="mt-4 text-xl font-bold">
                Businesses Across Industries
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-300">
                Supporting manufacturers, exporters, importers, traders and
                distributors with international freight and logistics
                coordination.
              </p>
            </div>

            <div className="border border-gray-200 bg-white p-6">
              <Package size={25} className="text-[#C8102E]" />

              <h3 className="mt-4 font-bold text-gray-900">
                Every Shipment Matters
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Careful coordination for both individual consignments and
                regular cargo programmes.
              </p>
            </div>

            <div className="border border-red-100 bg-red-50 p-6">
              <Handshake size={25} className="text-[#C8102E]" />

              <h3 className="mt-4 font-bold text-gray-900">
                Built on Relationships
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                Long-term business relationships supported by clear
                communication and accountability.
              </p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-9 max-w-5xl text-center text-xs leading-6 text-gray-500">
          Customer names, logos and testimonials should only be published with
          appropriate permission and verified attribution.
        </p>
      </section>

      {/* GLOBAL COVERAGE */}
      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="International Reach"
            title="Where We Reach"
            description="Through our agent network and carrier relationships, we coordinate international shipments across multiple global markets."
            align="center"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tradeLanes.map((lane) => (
              <div
                key={lane.title}
                className="group border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#C8102E] hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center bg-red-50 text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
                  <MapPin size={21} />
                </div>

                <h3 className="mt-4 font-bold text-gray-900">{lane.title}</h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {lane.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-gray-500">
            Trade lanes shown are examples from the company content document.
            Confirm active routes and coverage before publishing them as
            currently serviced lanes.
          </p>
        </div>
      </section>

      {/* MEMBERSHIPS */}
      <section className="bg-[#181818] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
              Compliance & Credentials
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Memberships & Accreditations
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
              We recognise the importance of regulatory compliance, professional
              standards and transparent business practices in international
              logistics. Relevant company registrations, licences and
              memberships should be shared with customers where applicable.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
              For specific registration details or credentials, please contact
              our team.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-3 bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Contact Our Team
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="border border-white/10 bg-white/[0.04] p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <ShieldCheck size={27} className="text-red-400" />

              <h3 className="text-xl font-bold text-white">
                Credentials & Registrations
              </h3>
            </div>

            <p className="mt-4 text-sm leading-7 text-gray-300">
              Company registration, GST registration, Import Export Code (IEC),
              applicable transport and customs-related licences, professional
              memberships and quality certifications can be listed here once
              their details have been verified.
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs leading-6 text-gray-400">
                Only credentials genuinely held by the company should be
                displayed. Do not publish unverified certification logos,
                membership numbers or licence claims.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER REQUIREMENTS */}
      <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Work With Us"
              title="Partner With Us"
              description="We are always open to building new relationships with overseas freight forwarding agents, customs brokers, transporters, warehousing operators and carriers — particularly on trade lanes where we are growing."
            />

            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              If you are looking for a dependable, communicative and financially
              straightforward partner in India, we would like to hear from you.
            </p>
          </div>

          <div className="border border-gray-200 bg-white p-7 shadow-sm sm:p-8">
            <h3 className="text-xl font-bold text-gray-900">
              What We Look for in a Partner
            </h3>

            <div className="mt-6 space-y-4">
              {partnerRequirements.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-1 shrink-0 text-[#C8102E]"
                  />

                  <p className="text-sm leading-7 text-gray-600">{item}</p>
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
            >
              Submit a Partnership Enquiry
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* PARTNER TYPES */}
      <section className="px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8102E]">
            Partnership Opportunities
          </p>

          <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Let's Build a Stronger Logistics Network
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600">
            We welcome enquiries from service providers and logistics
            professionals interested in building long-term business
            relationships.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            {partnerTypes.map((type) => (
              <span
                key={type}
                className="border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-700 sm:text-sm"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <QuoteCTA
        eyebrow="Let's Work Together"
        title="Join the Businesses Who Trust Us With Their Cargo"
        description="Send us your shipment details and we will come back with a clear quotation and a realistic schedule. If we are not the right fit for a particular movement, we will tell you that too."
        primaryText="Get Your Quote"
        primaryLink="/contact"
        secondaryText="Contact Our Team"
        secondaryLink="/contact"
      />
    </main>
  );
}
