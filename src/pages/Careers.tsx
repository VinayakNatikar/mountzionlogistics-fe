import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  Globe2,
  TrendingUp,
  Users,
  MessageCircle,
  FileText,
  Handshake,
  CheckCircle2,
  Clock3,
  Target,
  HeartHandshake,
  Mail,
  Send,
} from "lucide-react";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import QuoteCTA from "../components/QuoteCTA";

const benefits = [
  {
    title: "Learn From Experienced Operators",
    description:
      "Work alongside leadership with over 12 years of international logistics experience across India, Qatar and the UAE.",
    icon: GraduationCap,
  },
  {
    title: "Real Responsibility, Early",
    description:
      "Take ownership of accounts and shipments. Your work is visible, valued and makes a difference.",
    icon: Target,
  },
  {
    title: "International Exposure",
    description:
      "Work with overseas agents, shipping lines, airlines and customers across multiple countries and trade lanes.",
    icon: Globe2,
  },
  {
    title: "Broad Skill Development",
    description:
      "Build skills across freight operations, documentation, customs procedures, commercial negotiation and client management.",
    icon: TrendingUp,
  },
  {
    title: "A Culture of Straight Talk",
    description:
      "We encourage clear communication, early problem-solving and learning from every experience.",
    icon: MessageCircle,
  },
  {
    title: "Growth That Follows Performance",
    description:
      "We value ownership, practical problem-solving and the quality of work you deliver.",
    icon: HeartHandshake,
  },
];

const benefitsOffered = [
  "Competitive salary based on experience and local market benchmarks.",
  "Performance-linked incentives for sales and business development roles.",
  "Hands-on training in freight operations, documentation and customs procedures.",
  "Opportunities to grow from executive to senior executive and team lead.",
  "Direct mentorship from experienced leadership and operations staff.",
  "A supportive work environment with a direct and collaborative structure.",
];

const positions = [
  {
    title: "HR Executive",
    experience: "1–3 years",
    description:
      "Support day-to-day human resources activities, including recruitment, candidate coordination, employee onboarding, attendance management, employee records and HR administration.",
    requirements: [
      "Experience in HR, recruitment or personnel administration.",
      "Good communication and interpersonal skills.",
      "Ability to coordinate interviews and manage candidate follow-ups.",
      "Knowledge of employee documentation, attendance and leave management.",
      "Basic knowledge of HR policies and employment procedures.",
      "Proficiency in MS Office and HR-related software is an advantage.",
    ],
  },
  {
    title: "Freight Forwarding Executive – Operations",
    experience: "1–3 years",
    description:
      "Handle day-to-day sea and air freight operations end to end, including carrier and airline bookings, overseas agent coordination, shipment tracking, cut-off management and customer updates.",
    requirements: [
      "Experience in freight forwarding, shipping or logistics operations.",
      "Working knowledge of FCL, LCL and air freight processes.",
      "Familiarity with B/L, AWB, invoices and packing lists.",
      "Strong coordination skills and comfort working to deadlines.",
      "Proficiency in MS Excel and email correspondence.",
    ],
  },
  {
    title: "Documentation Executive",
    experience: "1–4 years",
    description:
      "Prepare, verify and issue export and import documentation, including bills of lading, air waybills, commercial invoices, packing lists, certificates of origin and shipping instructions.",
    requirements: [
      "Experience in shipping or freight documentation.",
      "Strong attention to detail and accuracy.",
      "Understanding of Incoterms and export–import documentation.",
      "Experience coordinating with CHAs and shipping lines.",
      "Good written English.",
    ],
  },
  {
    title: "Sales / Business Development Executive",
    experience: "2–5 years",
    description:
      "Identify and develop new importer and exporter accounts, build a qualified sales pipeline, prepare freight quotations, negotiate rates and maintain customer relationships.",
    requirements: [
      "Sales experience in freight forwarding, shipping or logistics.",
      "Existing importer and exporter network is an advantage.",
      "Ability to understand rate sheets and prepare quotations.",
      "Confident communication and client relationship skills.",
      "Self-driven and target-oriented approach.",
    ],
  },
  {
    title: "Customer Service / Shipment Coordinator",
    experience: "0–3 years",
    description:
      "Act as the primary contact for assigned customers, acknowledge bookings, share shipment updates, resolve queries and escalate issues early.",
    requirements: [
      "Customer service experience, preferably in logistics or shipping.",
      "Clear spoken and written communication.",
      "Calm approach under pressure.",
      "Willingness to learn freight operations.",
      "Freshers with the right attitude will be considered.",
    ],
  },
  {
    title: "Accounts Executive",
    experience: "2–4 years",
    description:
      "Manage invoicing, vendor and carrier payables, customer receivables, GST compliance and shipment-wise cost reconciliation.",
    requirements: [
      "Accounts experience, preferably in logistics or freight forwarding.",
      "Working knowledge of Tally or relevant accounting software.",
      "Understanding of GST filings.",
      "Strong Excel and reconciliation skills.",
      "B.Com or equivalent qualification.",
    ],
  },
  {
    title: "Internship – Logistics Operations",
    experience: "Students & fresh graduates",
    description:
      "Gain practical exposure to international freight forwarding by supporting live shipments, documentation and operations teams under supervision.",
    requirements: [
      "Studying or recently completed logistics, supply chain, commerce or international business.",
      "Eagerness to learn and willingness to start with the basics.",
      "Good communication and basic computer skills.",
      "Availability for an internship period to be agreed.",
      "Strong performers may be considered for full-time opportunities.",
    ],
  },
];

const hiringSteps = [
  {
    number: "01",
    title: "Apply",
    description:
      "Send your CV with the role name in the email subject line. Include your contact details and relevant experience.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Initial Conversation",
    description:
      "A short conversation with our team to understand your experience, reasons for moving and career goals.",
    icon: MessageCircle,
  },
  {
    number: "03",
    title: "Interview",
    description:
      "A detailed discussion with leadership or the relevant department, including practical questions based on real logistics scenarios.",
    icon: Users,
  },
  {
    number: "04",
    title: "Offer & Onboarding",
    description:
      "Successful candidates receive a written offer followed by onboarding and guidance on our systems, processes and customers.",
    icon: Handshake,
  },
];

export default function Careers() {
  const applicationEmail = "info@mountzionlogistics.com";

  return (
    <main className="bg-white">
      <PageHero
        title="Build Your Career in Mount Zion Logistics"
        subtitle="Join a team that takes ownership, communicates clearly and cares about getting every shipment right."
        description="We are a growing international freight forwarding company looking for people who want to learn, take responsibility and grow with the business."
        breadcrumb="Join Our Team"
        image="/images/careers.png"
      />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#FCECEF]/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Careers at Mount Zion"
              title="Grow With Us. Make Your Work Count."
            />

            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              <p>
                Logistics is a demanding industry. Cut-offs do not move because
                you are busy, and a documentation error at 6 PM is still a
                documentation error. What makes it worth it is the breadth — in
                freight forwarding you learn international trade, commercial
                negotiation, regulatory compliance, customer management and
                operations all at once.
              </p>

              <p>
                At Mount Zion Logistics you will work directly with experienced
                leadership rather than through layers of management. Because we
                are a growing company, responsibility arrives early and visibly:
                the accounts you handle are yours, the problems you solve are
                noticed, and the way you handle a customer matters.
              </p>

              <p>
                If you want to understand how international trade actually works
                and be trusted with real responsibilities, we would like to hear
                from you.
              </p>
            </div>

            <a
              href="#open-positions"
              className="mt-7 inline-flex items-center gap-3 bg-[#C8102E] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#A50D25] hover:shadow-md"
            >
              View Open Positions
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="relative pb-5 pl-3 sm:pl-5">
            <div className="absolute -right-2 -top-3 h-28 w-28 border-r-4 border-t-4 border-[#D6B342]" />

            <img
              src="/images/logistics-careers.jpg"
              alt="Logistics professionals working together"
              className="relative h-[340px] w-full border border-gray-100 object-cover shadow-lg sm:h-[430px]"
            />

            <div className="absolute -bottom-1 left-0 max-w-[280px] border-l-4 border-[#D6B342] bg-[#0B223D] p-5 text-white shadow-xl sm:-left-2 sm:p-6">
              <BriefcaseBusiness size={26} className="text-[#D6B342]" />
              <p className="mt-3 text-lg font-extrabold">
                Build Skills That Travel
              </p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Learn international logistics through real work and
                responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY WORK WITH US */}
      <section className="bg-[#F5F7FA] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Join Us"
            title="Why Build Your Career Here"
            description="We believe people grow faster when they have the opportunity to learn, contribute and take ownership."
            align="center"
          />

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C8102E]/30 hover:shadow-xl"
                >
                  <div className="absolute right-0 top-0 h-16 w-16 border-r-2 border-t-2 border-[#D6B342]/40 transition group-hover:border-[#C8102E]/50" />

                  <div className="flex h-12 w-12 items-center justify-center bg-[#FCECEF] text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-[#0B223D]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-5 h-0.5 w-10 bg-[#D6B342] transition-all duration-300 group-hover:w-16" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIFE AT MOUNT ZION */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Our Culture"
              title="Life at Mount Zion Logistics"
            />

            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              <p>
                We are a small, direct and fast-moving team. Decisions get made
                in conversations rather than in meeting cycles, and nobody is
                too senior to pick up a documentation query or chase a
                container.
              </p>

              <p>
                We expect ownership — if a shipment is yours, it is yours until
                it lands — and in return we give autonomy, direct access to
                leadership and the space to learn by doing.
              </p>

              <p>
                If you want to understand how international trade works and take
                responsibility for real accounts, this is a place where your
                contribution can make a difference.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3 border-l-4 border-[#D6B342] bg-[#F5F7FA] px-5 py-4">
              <Handshake size={25} className="shrink-0 text-[#C8102E]" />
              <p className="text-sm font-semibold leading-6 text-[#0B223D]">
                A workplace built on teamwork, trust and shared responsibility.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="border border-gray-100 bg-[#F5F7FA] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-7">
              <Users size={25} className="text-[#C8102E]" />
              <h3 className="mt-4 text-base font-bold text-[#0B223D]">
                Direct Teamwork
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                Work closely with experienced colleagues and leadership.
              </p>
              <div className="mt-5 h-1 w-10 bg-[#D6B342]" />
            </div>

            <div className="mt-7 border border-[#F2D8DE] bg-[#FCECEF] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:mt-9 sm:p-7">
              <Target size={25} className="text-[#C8102E]" />
              <h3 className="mt-4 text-base font-bold text-[#0B223D]">
                Ownership
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                Take responsibility and see the impact of your work.
              </p>
              <div className="mt-5 h-1 w-10 bg-[#C8102E]" />
            </div>

            <div className="-mt-7 border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:-mt-9 sm:p-7">
              <Globe2 size={25} className="text-[#C8102E]" />
              <h3 className="mt-4 text-base font-bold text-[#0B223D]">
                Global Exposure
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                Understand international trade and global logistics.
              </p>
              <div className="mt-5 h-1 w-10 bg-[#D6B342]" />
            </div>

            <div className="border border-gray-100 bg-[#F5F7FA] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-7">
              <TrendingUp size={25} className="text-[#C8102E]" />
              <h3 className="mt-4 text-base font-bold text-[#0B223D]">
                Career Growth
              </h3>
              <p className="mt-2 text-xs leading-6 text-gray-600 sm:text-sm">
                Develop practical skills and grow through performance.
              </p>
              <div className="mt-5 h-1 w-10 bg-[#D6B342]" />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="bg-[#F5F7FA] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Employee Opportunities"
            title="What We Offer"
            description="We aim to create an environment where people can develop practical skills and build a meaningful career."
            align="center"
          />

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2">
            {benefitsOffered.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-4 border border-gray-100 bg-white p-5 shadow-sm transition hover:border-[#C8102E]/30 hover:shadow-md"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#FCECEF] text-[#C8102E]">
                  <CheckCircle2 size={19} />
                </div>
                <p className="pt-1 text-sm leading-7 text-gray-600">
                  {benefit}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-7 max-w-4xl text-center text-xs leading-6 text-gray-500">
            Employment benefits and statutory provisions are subject to the
            applicable company policies and eligibility requirements.
          </p>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section
        id="open-positions"
        className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Career Opportunities"
            title="Explore Opportunities"
            description="Explore the roles below and find an opportunity that matches your skills and experience."
            align="center"
          />

          <div className="mt-11 space-y-5">
            {positions.map((position, index) => {
              const subject = encodeURIComponent(
                `Job Application – ${position.title}`,
              );

              return (
                <article
                  key={position.title}
                  className="group border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:border-[#C8102E]/40 hover:shadow-lg sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="border border-[#F2D8DE] bg-[#FCECEF] px-3 py-1 text-[10px] font-bold tracking-wider text-[#C8102E]">
                          POSITION {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                          <Clock3 size={14} className="text-[#C8102E]" />
                          {position.experience}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-extrabold text-[#0B223D] sm:text-xl">
                        {position.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        {position.description}
                      </p>
                    </div>

                    {/* ONLY REQUIRED CHANGE: OPEN GMAIL WITH JOB TITLE */}
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${applicationEmail}&su=${subject}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#C8102E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#A50D25]"
                    >
                      Apply Now
                      <ArrowRight size={16} />
                    </a>
                  </div>

                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <h4 className="text-sm font-bold text-[#0B223D]">
                      What We Are Looking For
                    </h4>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {position.requirements.map((requirement) => (
                        <div
                          key={requirement}
                          className="flex items-start gap-2"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-1 shrink-0 text-[#C8102E]"
                          />
                          <span className="text-xs leading-6 text-gray-600 sm:text-sm">
                            {requirement}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-gray-500">
            Please confirm current vacancies, work location and experience
            requirements with our team before applying.
          </p>
        </div>
      </section>

      {/* HIRING PROCESS */}
      <section className="bg-[#F5F7FA] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How We Hire"
            title="Our Hiring Process"
            description="A straightforward process designed to understand your experience and help you understand the role."
            align="center"
          />

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-[#FCECEF] text-[#C8102E]">
                    <Icon size={22} />
                  </div>

                  <p className="mt-5 text-[10px] font-bold tracking-[0.18em] text-[#C8102E]">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-2 text-base font-bold text-[#0B223D]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {step.description}
                  </p>

                  <div className="mt-5 h-1 w-10 bg-[#D6B342]" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPLICATION CTA */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="relative mx-auto max-w-5xl overflow-hidden border border-gray-200 bg-[#F5F7FA] px-6 py-12 text-center shadow-sm sm:px-12 sm:py-14">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[24px] border-[#D6B342]/10" />
          <div className="absolute -bottom-16 -left-12 h-48 w-48 rounded-full border-[24px] border-[#C8102E]/5" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#F2D8DE] bg-white text-[#C8102E] shadow-sm">
              <GraduationCap size={34} />
            </div>

            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E]">
              Your Next Opportunity
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-[#0B223D] sm:text-4xl">
              Don’t See the Right Role?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              We are always interested in hearing from people who are passionate
              about logistics and international trade. Send us your CV and tell
              us how you could contribute to our team.
            </p>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${applicationEmail}&su=${encodeURIComponent(
                "Career Application – Mount Zion Logistics",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-3 bg-[#C8102E] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#A50D25] hover:shadow-md"
            >
              <Send size={16} />
              Send Your CV
            </a>

            <p className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
              <Mail size={14} className="text-[#C8102E]" />
              {applicationEmail}
            </p>
          </div>
        </div>
      </section>

      <QuoteCTA
        eyebrow="Join Mount Zion"
        title="Ready to Move Your Career Forward?"
        description="Take the next step in your logistics career. Connect with our team and explore opportunities to grow with Mount Zion Logistics."
        primaryText="Explore Our Expertise"
        primaryLink="/expertise"
        secondaryText="Contact Us"
        secondaryLink="/contact"
      />
    </main>
  );
}