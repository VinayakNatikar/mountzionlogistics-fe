import {
  ArrowRight,
  Ship,
  Plane,
  Anchor,
  Package,
  FileCheck,
  Warehouse,
  Truck,
  Boxes,
  Container,
  Factory,
  Shirt,
  FlaskConical,
  Wheat,
  Car,
  Building2,
  Laptop,
  ShoppingCart,
  Pill,
  CheckCircle2,
  Globe2,
  Clock3,
  ShieldCheck,
  ClipboardCheck,
  Scale,
} from "lucide-react";
import { Link } from "react-router-dom";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import QuoteCTA from "../components/QuoteCTA";

const seaFreight = [
  {
    title: "FCL – Full Container Load",
    description:
      "20ft, 40ft, 40ft HC, reefer and special equipment. Carrier selection, booking, empty container pickup, stuffing supervision and on-time gate-in.",
    icon: Container,
  },
  {
    title: "LCL – Less than Container Load",
    description:
      "Reliable consolidation services for smaller consignments, with competitive rates and clear, realistic transit times.",
    icon: Boxes,
  },
  {
    title: "Break Bulk & Out-of-Gauge",
    description:
      "Cargo that will not fit a standard container, handled with lashing, securing and stowage planning on flat racks and open tops.",
    icon: Package,
  },
  {
    title: "Project & Heavy Lift Cargo",
    description:
      "Over-dimensional and heavy consignments, including route surveys, lifting plans and specialised equipment coordination.",
    icon: Scale,
  },
  {
    title: "Door-to-Door Sea Freight",
    description:
      "Complete movement from your shipper's premises to the consignee's door, including inland haulage at both ends.",
    icon: Truck,
  },
  {
    title: "Reefer & Temperature-Controlled",
    description:
      "Temperature-sensitive cargo requiring appropriate equipment, monitored set points, pre-trip inspections and priority handling. Availability is subject to confirmation.",
    icon: Warehouse,
  },
];

const airFreight = [
  {
    title: "Standard & Economy Air Freight",
    description:
      "Cost-effective airline space for shipments that need speed but can accept a consolidated service.",
    icon: Plane,
  },
  {
    title: "Express & Time-Critical",
    description:
      "Priority bookings and direct routings for urgent consignments, with close monitoring from acceptance to arrival.",
    icon: Clock3,
  },
  {
    title: "Air Consolidation",
    description:
      "Shared-load services that reduce costs for smaller shipments without losing reliability.",
    icon: Boxes,
  },
  {
    title: "Charter Arrangements",
    description:
      "Full or part charter coordination for outsized, urgent or exceptionally large consignments.",
    icon: Globe2,
  },
  {
    title: "High-Value & Sensitive Cargo",
    description:
      "Careful handling for cargo where value or fragility justifies air movement.",
    icon: ShieldCheck,
  },
  {
    title: "Airport-to-Airport or Door-to-Door",
    description:
      "Choose terminal handover or a complete movement including pickup, clearance and final delivery.",
    icon: Truck,
  },
];

const importServices = [
  "Overseas pickup and origin handling through our agent network.",
  "Carrier and airline booking, with routing advice and transit comparison.",
  "Pre-shipment document verification to avoid clearance delays.",
  "Bill of lading and air waybill management.",
  "Import customs clearance and documentation through licensed brokers.",
  "Duty and tax assessment support and classification guidance.",
  "Port and terminal handling, including detention and demurrage monitoring.",
  "Inland transportation and final-mile delivery.",
  "Shipment tracking and proactive status updates at every milestone.",
];

const exportServices = [
  "Export booking and space confirmation with the carrier or airline.",
  "Pickup from your factory or warehouse and inland haulage to port or airport.",
  "Container stuffing supervision and load planning.",
  "Export documentation including invoice, packing list, shipping bill coordination, B/L and AWB.",
  "Certificate of origin and regulatory certificate coordination.",
  "Export customs clearance and documentation through licensed brokers.",
  "Cut-off and gate-in management, with early warning if the schedule is at risk.",
  "Destination coordination through our overseas agents.",
  "Document dispatch and release coordination with the consignee or bank.",
];

const customsServices = [
  "Import and export customs clearance and documentation through licensed CHAs.",
  "Documentation review and pre-submission verification.",
  "HS code classification guidance and duty assessment support.",
  "Regulatory approvals and inspection requirements handled on your behalf.",
  "Guidance on export incentive and duty drawback documentation, subject to scope confirmation.",
  "Bonded movement and transhipment handled where required.",
  "Resolution support for queries, examinations and held consignments.",
];

const supplyChain = [
  {
    title: "Warehousing & Storage",
    description:
      "Short and long-term storage at origin or destination, with inventory visibility. Facilities and locations are subject to availability.",
    icon: Warehouse,
  },
  {
    title: "Cargo Consolidation",
    description:
      "Combining shipments from multiple suppliers into one movement to reduce freight cost per unit.",
    icon: Boxes,
  },
  {
    title: "Inland Transportation",
    description:
      "Road movement across India through FTL and LTL services between factory, warehouse, port and airport.",
    icon: Truck,
  },
  {
    title: "Multi-Modal Movements",
    description:
      "Sea–air, sea–road and air–road combinations designed around cost and transit priorities.",
    icon: Globe2,
  },
  {
    title: "Strategic Procurement Support",
    description:
      "Vendor identification, sourcing support and commercial negotiation, drawing on our leadership's procurement experience.",
    icon: ClipboardCheck,
  },
  {
    title: "Cargo Insurance Coordination",
    description:
      "Marine and air cargo insurance coordination through partners, with guidance on appropriate cover. Subject to partner availability.",
    icon: ShieldCheck,
  },
];

const projectCargo = [
  "Route surveys and feasibility assessment.",
  "Lifting, lashing and stowage planning.",
  "Flat rack, open top and break bulk loading.",
  "Permits and escort coordination for over-dimensional road movement.",
  "Multi-vendor coordination and milestone-based project reporting.",
];

const industries = [
  {
    name: "Engineering & Machinery",
    description:
      "Capital equipment, machine parts and industrial components, including heavy-lift and out-of-gauge movements.",
    icon: Factory,
  },
  {
    name: "Textiles & Garments",
    description:
      "High-volume FCL and LCL movement with tight seasonal cut-offs and buyer-nominated routings.",
    icon: Shirt,
  },
  {
    name: "Chemicals",
    description:
      "Hazardous and non-hazardous chemical cargo with appropriate classification, packaging and documentation. Dangerous goods capability must be confirmed.",
    icon: FlaskConical,
  },
  {
    name: "Food & Agro Products",
    description:
      "Food and agricultural cargo with shelf-life considerations and certificate coordination.",
    icon: Wheat,
  },
  {
    name: "Automotive & Spare Parts",
    description:
      "Automotive components and aftermarket parts, with consolidation across multiple suppliers.",
    icon: Car,
  },
  {
    name: "Building Materials",
    description:
      "Tiles, stone, fittings and heavy consignments where weight limits and stowage planning matter.",
    icon: Building2,
  },
  {
    name: "Electronics & Consumer Goods",
    description:
      "High-value cargo requiring secure handling and, frequently, air freight.",
    icon: Laptop,
  },
  {
    name: "Retail & FMCG",
    description:
      "Regular inbound programmes with predictable schedules and inventory-linked delivery timing.",
    icon: ShoppingCart,
  },
  {
    name: "Pharmaceuticals",
    description:
      "Compliance-sensitive movements with documentation and temperature requirements. Capability is subject to confirmation.",
    icon: Pill,
  },
];

const stats = [
  { value: "12+", label: "Years of Experience" },
  { value: "5,000+", label: "Shipments Handled" },
  { value: "20+", label: "Countries Reached" },
  { value: "100+", label: "Customers Served" },
];

function ServiceCard({
  title,
  description,
  icon: Icon,
  number,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  number?: string;
}) {
  return (
    <div className="group relative flex h-full flex-col border border-gray-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C8102E]/40 hover:shadow-md sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#C8102E]/10 text-[#C8102E] transition duration-300 group-hover:bg-[#C8102E] group-hover:text-white">
          <Icon size={21} strokeWidth={1.8} />
        </div>

        {number && (
          <span className="text-xl font-extrabold text-gray-100">{number}</span>
        )}
      </div>

      <h3 className="mt-5 text-base font-bold leading-snug text-[#222222]">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-xs leading-6 text-gray-500 sm:text-sm">
        {description}
      </p>

      <div className="mt-5 h-[2px] w-8 bg-[#C8102E] transition-all duration-300 group-hover:w-14" />
    </div>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={index} className="flex items-start gap-3">
          <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#C8102E]" />
          <p className="text-sm leading-6 text-gray-600">{item}</p>
        </div>
      ))}
    </div>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8102E] sm:text-xs">
      <span className="h-[2px] w-6 bg-[#C8102E]" />
      {children}
    </p>
  );
}

export default function Expertise() {
  return (
    <main className="overflow-hidden">
      <PageHero
        title="Our Expertise"
        subtitle="End-to-end freight forwarding by sea and air — 5,000+ shipments handled across 20+ countries, planned, documented and delivered by people who have done it for over a decade."
        breadcrumb="Our Expertise"
        image="/images/logistics-expertise-banner.jpg"
      />

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="What We Handle"
              title="International Logistics, Managed Properly"
              align="center"
            />

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
              International logistics is a sequence of details, and any one of
              them can stop a shipment: a mis-declared HS code, a missed
              cut-off, a certificate that arrives after the vessel sails. Our
              expertise lies in managing that sequence properly — selecting the
              right routing and carrier, handling customs clearance and
              documentation accurately through licensed brokers, and keeping you
              informed at every milestone. Below is what we handle, and how we
              handle it.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 border-y border-gray-100 sm:grid-cols-4">
            {stats.map((item, index) => (
              <div
                key={item.label}
                className={`px-3 py-6 text-center sm:py-7 ${
                  index !== 0 ? "border-l border-gray-100" : ""
                }`}
              >
                <p className="text-2xl font-extrabold tracking-tight text-[#C8102E] sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-2 text-[11px] font-medium text-gray-500 sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEA FREIGHT */}
      <section
        id="sea-freight"
        className="scroll-mt-24 bg-[#F8F8F8] px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <div className="lg:sticky lg:top-28">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#C8102E]/10 text-[#C8102E]">
                <Ship size={24} />
              </div>

              <div className="mt-5">
                <SectionEyebrow>01 / Ocean Logistics</SectionEyebrow>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#222222] sm:text-4xl">
                Sea Freight Solutions
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-500">
                Sea freight is the backbone of international trade and the core
                of what we do. We book and manage ocean movements across major
                global trade lanes through established relationships with
                shipping lines and NVOCC partners, allowing us to offer
                competitive rates alongside realistic, honest transit advice.
              </p>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                We plan every booking around your cargo readiness and the
                cut-off dates that matter — and tell you early if a sailing is
                at risk of roll-over rather than after it has happened.
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-3 rounded-sm bg-[#C8102E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#A30D25]"
              >
                Enquire About Sea Freight
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {seaFreight.map((item) => (
                <ServiceCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AIR FREIGHT */}
      <section
        id="air-freight"
        className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-9 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
            <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1">
              {airFreight.map((item) => (
                <ServiceCard key={item.title} {...item} />
              ))}
            </div>

            <div className="order-1 lg:order-2 lg:sticky lg:top-28">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#C8102E]/10 text-[#C8102E]">
                <Plane size={24} />
              </div>

              <div className="mt-5">
                <SectionEyebrow>02 / Air Cargo</SectionEyebrow>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#222222] sm:text-4xl">
                Air Freight Solutions
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-500">
                When the cargo cannot wait, air freight is the answer — and the
                difference between a good and a bad air shipment is almost
                always in the booking and the paperwork. We arrange airline
                space across major carriers, advise honestly on the trade-off
                between cost and transit time, and ensure the air waybill and
                supporting documents are correct before the cargo reaches the
                terminal.
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-3 rounded-sm bg-[#C8102E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#A30D25]"
              >
                Enquire About Air Freight
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* IMPORT SERVICES */}
      <section
        id="import-services"
        className="scroll-mt-24 bg-[#F8F8F8] px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#C8102E]/10 text-[#C8102E]">
              <Anchor size={24} />
            </div>

            <div className="mt-5">
              <SectionEyebrow>03 / Inbound Logistics</SectionEyebrow>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#222222] sm:text-4xl">
              Import Services
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500">
              We manage inbound shipments from origin to your door. That begins
              before the cargo moves — confirming the supplier is ready,
              verifying that the documents will satisfy customs, and selecting a
              routing that matches your requirement. From there we coordinate
              overseas pickup through our agent network, book the carrier,
              monitor transit, arrange clearance through licensed customs
              brokers and deliver to your facility.
            </p>
          </div>

          <div className="border border-gray-100 bg-white p-6 sm:p-8">
            <h3 className="mb-6 text-lg font-bold text-gray-900">
              What We Handle
            </h3>
            <Checklist items={importServices} />
          </div>
        </div>
      </section>

      {/* EXPORT SERVICES */}
      <section
        id="export-services"
        className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 border border-gray-100 bg-[#F8F8F8] p-6 sm:p-8 lg:order-1">
            <h3 className="mb-6 text-lg font-bold text-gray-900">
              What We Handle
            </h3>
            <Checklist items={exportServices} />
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#C8102E]/10 text-[#C8102E]">
              <Package size={24} />
            </div>

            <div className="mt-5">
              <SectionEyebrow>04 / Outbound Logistics</SectionEyebrow>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#222222] sm:text-4xl">
              Export Services
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500">
              Exports live and die by cut-off dates. We work backwards from the
              sailing or flight to build a plan that gets your cargo loaded on
              the intended service, with every document in place — because a
              shipment that misses a cut-off does not just lose a week, it often
              loses the customer's confidence as well.
            </p>
          </div>
        </div>
      </section>

      {/* CUSTOMS */}
      {/* <section
        id="customs"
        className="scroll-mt-24 bg-[#242424] px-5 py-14 text-white sm:px-8 lg:py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#C8102E] text-white">
              <FileCheck size={24} />
            </div>

            <div className="mt-5">
              <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F16A7B] sm:text-xs">
                <span className="h-[2px] w-6 bg-[#C8102E]" />
                05 / Compliance & Documentation
              </p>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Customs Clearance and Documentation
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-300">
              Customs is where good shipments go wrong. We handle customs
              clearance and documentation at origin and destination through
              licensed customs brokers, and make sure the paperwork reaching
              them is complete, consistent and correct — matching invoice
              values, accurate HS classification and the right certificates
              attached.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-300">
              Getting that right is one of the most effective ways to avoid
              detention charges, examinations and delays.
            </p>

            <div className="mt-6 border-l-2 border-[#C8102E] bg-white/5 p-5">
              <p className="text-sm leading-7 text-gray-300">
                Customs clearance is executed through licensed customs broker
                partners where applicable. We coordinate the documentation and
                clearance process with the relevant parties.
              </p>
            </div>
          </div>

          <div className="border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="mb-6 text-lg font-bold text-white">
              Customs Support
            </h3>

            <div className="space-y-5">
              {customsServices.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-[#F16A7B]"
                  />
                  <p className="text-sm leading-6 text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      <section
        id="customs"
        className="scroll-mt-24 relative overflow-hidden bg-[#F5F7FA] px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#0B223D]/[0.05]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* LEFT CONTENT */}
          <div>
            <div className="flex h-14 w-14 items-center justify-center bg-[#0B223D] text-white shadow-sm">
              <FileCheck size={27} />
            </div>

            <div className="mt-6">
              <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8102E] sm:text-xs">
                <span className="h-[2px] w-7 bg-[#C8102E]" />
                05 / Compliance & Documentation
              </p>
            </div>

            <h2 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-[#0B223D] sm:text-4xl lg:text-[42px]">
              Customs Clearance and Documentation
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 sm:text-base">
              Customs is where good shipments go wrong. We handle customs
              clearance and documentation at origin and destination through
              licensed customs brokers, and make sure the paperwork reaching
              them is complete, consistent and correct — matching invoice
              values, accurate HS classification and the right certificates
              attached.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
              Getting that right is one of the most effective ways to avoid
              detention charges, examinations and delays.
            </p>

            {/* COMPLIANCE NOTE */}
            <div className="mt-7 flex gap-4 border-l-[3px] border-[#C8102E] bg-white p-5 shadow-sm sm:p-6">
              <ShieldCheck size={23} className="mt-1 shrink-0 text-[#C8102E]" />

              <p className="text-sm leading-7 text-gray-600">
                Customs clearance is executed through licensed customs broker
                partners where applicable. We coordinate the documentation and
                clearance process with the relevant parties.
              </p>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative">
            <div className="absolute -bottom-3 -right-3 h-full w-full border border-[#D6B342]/50" />

            <div className="relative border border-gray-200 bg-white p-6 shadow-lg sm:p-9">
              {/* CARD HEADER */}
              <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                    Our Capabilities
                  </p>

                  <h3 className="mt-2 text-xl font-extrabold text-[#0B223D] sm:text-2xl">
                    Customs Support
                  </h3>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-red-50 text-[#C8102E]">
                  <FileCheck size={25} />
                </div>
              </div>

              {/* SERVICE LIST */}
              <div className="mt-7 space-y-5">
                {customsServices.map((item, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-4 border-b border-gray-100 pb-5 last:border-0 last:pb-0"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-red-50 text-[#C8102E] transition duration-300 group-hover:bg-[#C8102E] group-hover:text-white">
                      <CheckCircle2 size={17} />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-medium leading-7 text-gray-700">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* BOTTOM LABEL */}
              <div className="mt-8 flex items-center gap-3 border-t border-gray-100 pt-6">
                <Globe2 size={20} className="text-[#C8102E]" />

                <span className="text-xs font-bold uppercase tracking-wider text-[#0B223D]">
                  Reliable Global Trade Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPLY CHAIN */}
      <section
        id="supply-chain"
        className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="06 / Beyond Freight"
            title="Supply Chain & Logistics Solutions"
            description="Freight is one link in a longer chain. Where it helps, we take on more of that chain — consolidating cargo from multiple suppliers, holding stock close to the port, managing inland movements and sequencing deliveries so that your inventory arrives when you need it."
            align="center"
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supplyChain.map((item) => (
              <ServiceCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT CARGO */}
      <section
        id="project-cargo"
        className="scroll-mt-24 bg-[#F8F8F8] px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#C8102E]/10 text-[#C8102E]">
              <Container size={24} />
            </div>

            <div className="mt-5">
              <SectionEyebrow>07 / Specialised Logistics</SectionEyebrow>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#222222] sm:text-4xl">
              Project & Specialised Cargo
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500">
              Some consignments cannot simply be booked. Heavy machinery, plant
              equipment, over-dimensional structures and industrial project
              cargo need route surveys, lifting plans, permits, specialised
              equipment and sequencing across multiple vendors. We plan these
              movements in detail before anything is lifted, coordinating every
              party involved so responsibility sits in one place.
            </p>
          </div>

          <div className="border border-gray-100 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-gray-900">
              Project Cargo Capabilities
            </h3>

            <div className="mt-6">
              <Checklist items={projectCargo} />
            </div>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-3 rounded-sm bg-[#C8102E] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#A30D25]"
            >
              Discuss Your Project Cargo
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section
        id="industries"
        className="scroll-mt-24 bg-white px-5 py-14 sm:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="08 / Industry Experience"
            title="Industries We Serve"
            description="Different industries have different cargo requirements, documentation standards and delivery priorities. We plan each shipment around the needs of the cargo and the business."
            align="center"
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <ServiceCard
                key={industry.name}
                title={industry.name}
                description={industry.description}
                icon={industry.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* WHY EXPERIENCE MATTERS */}
      <section className="bg-[#F8F8F8] px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Our Difference"
              title="Experience That Shows Up in the Details"
            />

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
              Anyone can book a container. The value of experience appears in
              the decisions around it: knowing which carrier actually performs
              on a given lane, spotting a documentation problem on Tuesday
              rather than at the port on Friday, recognising when a cheaper
              routing will cost more in demurrage than it saves in freight, and
              knowing who to call when a consignment is held.
            </p>

            <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
              That judgement comes from over 12 years of handling shipments
              across India, Qatar and the UAE — and it is what you are really
              buying when you choose a forwarder.
            </p>

            <Link
              to="/our-story"
              className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-[#C8102E] transition hover:gap-5"
            >
              Discover Our Story
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-[#242424] p-5 text-white sm:p-7">
              <Globe2 size={25} className="text-[#F16A7B]" />
              <h3 className="mt-4 text-sm font-bold">Global Network</h3>
              <p className="mt-2 text-xs leading-6 text-gray-400">
                Relationships across more than 20 countries.
              </p>
            </div>

            <div className="mt-6 bg-[#C8102E] p-5 text-white sm:mt-8 sm:p-7">
              <ClipboardCheck size={25} />
              <h3 className="mt-4 text-sm font-bold">Accurate Documents</h3>
              <p className="mt-2 text-xs leading-6 text-white/80">
                Careful verification and documentation coordination.
              </p>
            </div>

            <div className="-mt-6 bg-white p-5 shadow-sm sm:-mt-8 sm:p-7">
              <Clock3 size={25} className="text-[#C8102E]" />
              <h3 className="mt-4 text-sm font-bold text-gray-900">
                Deadline Focused
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-500">
                Planning around real cut-offs and delivery requirements.
              </p>
            </div>

            <div className="bg-white p-5 shadow-sm sm:p-7">
              <CheckCircle2 size={25} className="text-[#C8102E]" />
              <h3 className="mt-4 text-sm font-bold text-gray-900">
                Personal Service
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-500">
                Direct access to the people handling your shipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <QuoteCTA
        eyebrow="Let's Move Your Cargo"
        title="Need a Freight Solution for Your Shipment?"
        description="Tell us what you are shipping, where it needs to go and when it needs to arrive. Our team will help you understand the right logistics solution."
        primaryText="Request a Quote"
        primaryLink="/contact"
        secondaryText="Speak to Our Team"
        secondaryLink="/contact"
      />
    </main>
  );
}
