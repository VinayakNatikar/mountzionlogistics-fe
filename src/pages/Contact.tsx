// import { useState, type FormEvent } from "react";
// import {
//   ArrowRight,
//   Mail,
//   MapPin,
//   Ship,
//   Plane,
//   FileCheck,
//   Package,
//   Clock3,
//   CheckCircle2,
//   Globe2,
// } from "lucide-react";

// import PageHero from "../components/PageHero";
// import SectionHeading from "../components/SectionHeading";

// const services = [
//   "Sea Freight",
//   "Air Freight",
//   "Import Services",
//   "Export Services",
//   "Customs Clearance and Documentation",
//   "Project Cargo",
//   "Supply Chain & Logistics",
//   "Other",
// ];

// const incoterms = [
//   "EXW",
//   "FCA",
//   "FAS",
//   "FOB",
//   "CFR",
//   "CIF",
//   "CPT",
//   "CIP",
//   "DAP",
//   "DPU",
//   "DDP",
//   "Not Sure",
// ];

// const contactOptions = [
//   {
//     title: "Sea Freight",
//     description: "FCL, LCL and specialised ocean cargo movements.",
//     icon: Ship,
//   },
//   {
//     title: "Air Freight",
//     description: "Standard, express and time-critical air cargo.",
//     icon: Plane,
//   },
//   {
//     title: "Customs & Documentation",
//     description: "Import, export clearance and documentation support.",
//     icon: FileCheck,
//   },
//   {
//     title: "Project Cargo",
//     description: "Specialised cargo and heavy-lift coordination.",
//     icon: Package,
//   },
// ];

// const initialForm = {
//   fullName: "",
//   companyName: "",
//   email: "",
//   phone: "",
//   service: "",
//   origin: "",
//   destination: "",
//   cargoDescription: "",
//   weightDimensions: "",
//   readyDate: "",
//   incoterm: "",
//   message: "",
//   consent: false,
// };

// const inputClass =
//   "w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]/20";

// const labelClass = "mb-2 block text-sm font-semibold text-gray-800";

// export default function Contact() {
//   const [form, setForm] = useState(initialForm);
//   const [submitted, setSubmitted] = useState(false);

//   const handleChange = (
//     event: React.ChangeEvent<
//       HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
//     >,
//   ) => {
//     const { name, value, type } = event.target;

//     setForm((previous) => ({
//       ...previous,
//       [name]:
//         type === "checkbox"
//           ? (event.target as HTMLInputElement).checked
//           : value,
//     }));

//     setSubmitted(false);
//   };

//   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     const subject = encodeURIComponent(`Shipment Enquiry - ${form.service}`);

//     const body = encodeURIComponent(
//       `SHIPMENT ENQUIRY

// Full Name: ${form.fullName}
// Company Name: ${form.companyName}
// Email: ${form.email}
// Phone / WhatsApp: ${form.phone}

// Service Required: ${form.service}
// Origin: ${form.origin}
// Destination: ${form.destination}

// Cargo Description:
// ${form.cargoDescription}

// Weight / Dimensions / Container Type:
// ${form.weightDimensions || "Not provided"}

// Ready Date / Required Delivery Date:
// ${form.readyDate || "Not provided"}

// Incoterm:
// ${form.incoterm || "Not provided"}

// Additional Message:
// ${form.message || "None"}

// Consent to be contacted: Yes`,
//     );

//     window.location.href = `mailto:info@mountzionlogistics.com?subject=${subject}&body=${body}`;

//     setSubmitted(true);
//   };

//   return (
//     <main>
//       <PageHero
//         title="Get in Touch"
//         subtitle="Have a shipment to move or a logistics requirement to discuss? Share your details with us and our team will help you find the right solution."
//         breadcrumb="Contact"
//         image="/images/logistics-contact.jpg"
//       />

//       {/* INTRODUCTION */}
//       <section className="bg-white px-5 py-14 sm:px-8 lg:py-16">
//         <div className="mx-auto max-w-5xl text-center">
//           <SectionHeading
//             eyebrow="Let's Start a Conversation"
//             title="Tell Us What You Need to Move"
//             description="Whether you are importing, exporting or planning a specialised cargo movement, we are here to understand your requirements and coordinate a practical logistics solution."
//             align="center"
//           />
//         </div>
//       </section>

//       {/* CONTACT DETAILS */}
//       <section className="bg-gray-50 px-5 py-12 sm:px-8">
//         <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
//           <a
//             href="mailto:info@mountzionlogistics.com"
//             className="group border border-gray-100 bg-white p-6 transition hover:border-[#C8102E]/40 hover:shadow-md"
//           >
//             <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
//               <Mail size={21} />
//             </div>

//             <h3 className="mt-4 font-bold text-gray-900">Email Us</h3>

//             <p className="mt-2 break-all text-sm text-gray-600">
//               info@mountzionlogistics.com
//             </p>
//           </a>

//           <div className="border border-gray-100 bg-white p-6">
//             <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E]">
//               <MapPin size={21} />
//             </div>

//             <h3 className="mt-4 font-bold text-gray-900">Our Location</h3>

//             <p className="mt-2 text-sm leading-6 text-gray-600">
//               Contact our team for our office address and meeting details.
//             </p>
//           </div>

//           <div className="border border-gray-100 bg-white p-6">
//             <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E]">
//               <Clock3 size={21} />
//             </div>

//             <h3 className="mt-4 font-bold text-gray-900">Enquiry Support</h3>

//             <p className="mt-2 text-sm leading-6 text-gray-600">
//               Send your shipment requirements by email and our team can
//               coordinate the next steps.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* QUOTE FORM */}
//       <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
//         <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
//           {/* LEFT CONTENT */}
//           <div className="lg:sticky lg:top-28">
//             <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
//               Request a Quote
//             </p>

//             <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
//               Let's Plan Your Next Shipment
//             </h2>

//             <p className="mt-5 text-sm leading-7 text-gray-600">
//               Provide a few details about your cargo, origin and destination.
//               This helps us understand your requirement and prepare a more
//               relevant response.
//             </p>

//             <div className="mt-8 space-y-5">
//               {[
//                 {
//                   icon: Globe2,
//                   title: "International Reach",
//                   text: "Shipment coordination across international markets.",
//                 },
//                 {
//                   icon: CheckCircle2,
//                   title: "Clear Communication",
//                   text: "Practical updates and straightforward coordination.",
//                 },
//                 {
//                   icon: Package,
//                   title: "Cargo-Focused Planning",
//                   text: "Solutions based on cargo type and delivery requirements.",
//                 },
//               ].map((item) => (
//                 <div key={item.title} className="flex gap-3">
//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-gray-100 text-[#C8102E]">
//                     <item.icon size={19} />
//                   </div>

//                   <div>
//                     <h3 className="text-sm font-bold text-gray-900">
//                       {item.title}
//                     </h3>
//                     <p className="mt-1 text-sm leading-6 text-gray-600">
//                       {item.text}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="mt-8 border-l-2 border-[#C8102E] bg-gray-50 p-5">
//               <p className="text-sm font-semibold text-gray-900">
//                 Prefer email?
//               </p>

//               <a
//                 href="mailto:info@mountzionlogistics.com"
//                 className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#C8102E] hover:underline"
//               >
//                 <Mail size={15} />
//                 info@mountzionlogistics.com
//               </a>
//             </div>
//           </div>

//           {/* FORM */}
//           <div className="border border-gray-200 bg-white p-5 sm:p-8">
//             <div className="mb-7 border-b border-gray-200 pb-5">
//               <p className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
//                 Shipment Enquiry
//               </p>

//               <h3 className="mt-2 text-2xl font-extrabold text-gray-900">
//                 Tell Us About Your Shipment
//               </h3>

//               <p className="mt-2 text-sm text-gray-500">
//                 Fields marked with * are required.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-7">
//               {/* CONTACT INFORMATION */}
//               <div>
//                 <h4 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-gray-900">
//                   <span className="flex h-7 w-7 items-center justify-center bg-[#C8102E] text-xs text-white">
//                     01
//                   </span>
//                   Contact Information
//                 </h4>

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <div>
//                     <label className={labelClass}>Full Name *</label>
//                     <input
//                       type="text"
//                       name="fullName"
//                       value={form.fullName}
//                       onChange={handleChange}
//                       required
//                       placeholder="Enter your full name"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className={labelClass}>Company Name *</label>
//                     <input
//                       type="text"
//                       name="companyName"
//                       value={form.companyName}
//                       onChange={handleChange}
//                       required
//                       placeholder="Enter company name"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className={labelClass}>Email Address *</label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={form.email}
//                       onChange={handleChange}
//                       required
//                       placeholder="name@company.com"
//                       className={inputClass}
//                     />
//                   </div>

//                   <div>
//                     <label className={labelClass}>
//                       Phone / WhatsApp Number *
//                     </label>
//                     <input
//                       type="tel"
//                       name="phone"
//                       value={form.phone}
//                       onChange={handleChange}
//                       required
//                       placeholder="Enter contact number"
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* SHIPMENT DETAILS */}
//               <div className="border-t border-gray-200 pt-6">
//                 <h4 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-gray-900">
//                   <span className="flex h-7 w-7 items-center justify-center bg-[#C8102E] text-xs text-white">
//                     02
//                   </span>
//                   Shipment Details
//                 </h4>

//                 <div className="space-y-5">
//                   <div>
//                     <label className={labelClass}>Service Required *</label>

//                     <select
//                       name="service"
//                       value={form.service}
//                       onChange={handleChange}
//                       required
//                       className={inputClass}
//                     >
//                       <option value="">Select a service</option>
//                       {services.map((service) => (
//                         <option key={service} value={service}>
//                           {service}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <div>
//                       <label className={labelClass}>
//                         Origin – Country & City *
//                       </label>
//                       <input
//                         type="text"
//                         name="origin"
//                         value={form.origin}
//                         onChange={handleChange}
//                         required
//                         placeholder="e.g. Mumbai, India"
//                         className={inputClass}
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         Destination – Country & City *
//                       </label>
//                       <input
//                         type="text"
//                         name="destination"
//                         value={form.destination}
//                         onChange={handleChange}
//                         required
//                         placeholder="e.g. Dubai, UAE"
//                         className={inputClass}
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className={labelClass}>Cargo Description *</label>
//                     <textarea
//                       name="cargoDescription"
//                       value={form.cargoDescription}
//                       onChange={handleChange}
//                       required
//                       rows={4}
//                       placeholder="Describe your cargo, goods type and any special handling requirements..."
//                       className={`${inputClass} resize-y`}
//                     />
//                   </div>

//                   <div className="grid gap-5 sm:grid-cols-2">
//                     <div>
//                       <label className={labelClass}>
//                         Weight / Dimensions / Container Type
//                       </label>
//                       <input
//                         type="text"
//                         name="weightDimensions"
//                         value={form.weightDimensions}
//                         onChange={handleChange}
//                         placeholder="e.g. 10 MT / 1 x 20ft"
//                         className={inputClass}
//                       />
//                     </div>

//                     <div>
//                       <label className={labelClass}>
//                         Ready Date / Delivery Date
//                       </label>
//                       <input
//                         type="date"
//                         name="readyDate"
//                         value={form.readyDate}
//                         onChange={handleChange}
//                         className={inputClass}
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className={labelClass}>Incoterm</label>
//                     <select
//                       name="incoterm"
//                       value={form.incoterm}
//                       onChange={handleChange}
//                       className={inputClass}
//                     >
//                       <option value="">Select Incoterm (Optional)</option>
//                       {incoterms.map((term) => (
//                         <option key={term} value={term}>
//                           {term}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               {/* ADDITIONAL INFORMATION */}
//               <div className="border-t border-gray-200 pt-6">
//                 <h4 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-gray-900">
//                   <span className="flex h-7 w-7 items-center justify-center bg-[#C8102E] text-xs text-white">
//                     03
//                   </span>
//                   Additional Information
//                 </h4>

//                 <label className={labelClass}>Additional Message</label>
//                 <textarea
//                   name="message"
//                   value={form.message}
//                   onChange={handleChange}
//                   rows={4}
//                   placeholder="Share any additional details about your shipment..."
//                   className={`${inputClass} resize-y`}
//                 />
//               </div>

//               {/* CONSENT */}
//               <div className="border-t border-gray-200 pt-6">
//                 <label className="flex cursor-pointer items-start gap-3">
//                   <input
//                     type="checkbox"
//                     name="consent"
//                     checked={form.consent}
//                     onChange={handleChange}
//                     required
//                     className="mt-1 h-4 w-4 accent-[#C8102E]"
//                   />

//                   <span className="text-sm leading-6 text-gray-600">
//                     I agree to be contacted by Mount Zion Logistics regarding my enquiry and shipment requirements. *
//                   </span>
//                 </label>
//               </div>

//               {submitted && (
//                 <div className="border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800">
//                   Your email application should now open with your enquiry
//                   details. Please send the email from your email application to
//                   complete your request.
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 className="inline-flex w-full items-center justify-center gap-3 bg-[#C8102E] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#A50D26] sm:w-auto"
//               >
//                 Submit Shipment Enquiry
//                 <ArrowRight size={18} />
//               </button>

//               <p className="text-xs leading-5 text-gray-500">
//                 Submitting this form opens your default email application. Your
//                 enquiry is sent only after you review and send that email.
//               </p>
//             </form>
//           </div>
//         </div>
//       </section>

//       {/* SERVICES */}
//       <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
//         <div className="mx-auto max-w-7xl">
//           <SectionHeading
//             eyebrow="Our Services"
//             title="How Can We Help You?"
//             description="Explore our logistics services and tell us what your business needs."
//             align="center"
//           />

//           <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {contactOptions.map((item) => {
//               const Icon = item.icon;

//               return (
//                 <div
//                   key={item.title}
//                   className="border border-gray-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#C8102E]/40 hover:shadow-md"
//                 >
//                   <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E]">
//                     <Icon size={22} />
//                   </div>

//                   <h3 className="mt-4 font-bold text-gray-900">{item.title}</h3>

//                   <p className="mt-2 text-sm leading-6 text-gray-600">
//                     {item.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="bg-[#C8102E] px-5 py-14 text-center sm:px-8 lg:py-16">
//         <div className="mx-auto max-w-3xl">
//           <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
//             Mount Zion Logistics
//           </p>

//           <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
//             Let's Move Your Cargo Forward
//           </h2>

//           <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
//             Reach out to discuss your shipment requirements and explore a
//             logistics solution that works for your business.
//           </p>

//           <a
//             href="mailto:info@mountzionlogistics.com"
//             className="mt-7 inline-flex items-center gap-3 bg-white px-7 py-3.5 text-sm font-bold text-[#C8102E] transition hover:bg-gray-100"
//           >
//             <Mail size={17} />
//             Email Our Team
//             <ArrowRight size={17} />
//           </a>
//         </div>
//       </section>
//     </main>
//   );
// }




import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Mail,
  MapPin,
  Ship,
  Plane,
  FileCheck,
  Package,
  Clock3,
  CheckCircle2,
  Globe2,
  Phone,
} from "lucide-react";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

const services = [
  "Sea Freight",
  "Air Freight",
  "Import Services",
  "Export Services",
  "Customs Clearance and Documentation",
  "Project Cargo",
  "Supply Chain & Logistics",
  "Other",
];

const incoterms = [
  "EXW",
  "FCA",
  "FAS",
  "FOB",
  "CFR",
  "CIF",
  "CPT",
  "CIP",
  "DAP",
  "DPU",
  "DDP",
  "Not Sure",
];

const contactOptions = [
  {
    title: "Sea Freight",
    description: "FCL, LCL and specialised ocean cargo movements.",
    icon: Ship,
  },
  {
    title: "Air Freight",
    description: "Standard, express and time-critical air cargo.",
    icon: Plane,
  },
  {
    title: "Customs & Documentation",
    description: "Import, export clearance and documentation support.",
    icon: FileCheck,
  },
  {
    title: "Project Cargo",
    description: "Specialised cargo and heavy-lift coordination.",
    icon: Package,
  },
];

const initialForm = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  service: "",
  origin: "",
  destination: "",
  cargoDescription: "",
  weightDimensions: "",
  readyDate: "",
  incoterm: "",
  message: "",
  consent: false,
};

const inputClass =
  "w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]/20";

const labelClass = "mb-2 block text-sm font-semibold text-gray-800";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? (event.target as HTMLInputElement).checked
          : value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Shipment Enquiry - ${form.service}`);

    const body = encodeURIComponent(
      `SHIPMENT ENQUIRY

Full Name: ${form.fullName}
Company Name: ${form.companyName}
Email: ${form.email}
Phone / WhatsApp: ${form.phone}

Service Required: ${form.service}
Origin: ${form.origin}
Destination: ${form.destination}

Cargo Description:
${form.cargoDescription}

Weight / Dimensions / Container Type:
${form.weightDimensions || "Not provided"}

Ready Date / Required Delivery Date:
${form.readyDate || "Not provided"}

Incoterm:
${form.incoterm || "Not provided"}

Additional Message:
${form.message || "None"}

Consent to be contacted: Yes`,
    );

    window.location.href = `mailto:info@mountzionlogistics.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <main>
      <PageHero
        title="Get in Touch"
        subtitle="Have a shipment to move or a logistics requirement to discuss? Share your details with us and our team will help you find the right solution."
        breadcrumb="Contact"
        image="/images/logistics-contact.jpg"
      />

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <SectionHeading
            eyebrow="Let's Start a Conversation"
            title="Tell Us What You Need to Move"
            description="Whether you are importing, exporting or planning a specialised cargo movement, we are here to understand your requirements and coordinate a practical logistics solution."
            align="center"
          />
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="bg-gray-50 px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
          <a
            href="mailto:info@mountzionlogistics.com"
            className="group border border-gray-100 bg-white p-6 transition hover:border-[#C8102E]/40 hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E] transition group-hover:bg-[#C8102E] group-hover:text-white">
              <Mail size={21} />
            </div>

            <h3 className="mt-4 font-bold text-gray-900">Email Us</h3>

            <p className="mt-2 break-all text-sm text-gray-600">
              info@mountzionlogistics.com
            </p>
          </a>

          <div className="border border-gray-100 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E]">
              <MapPin size={21} />
            </div>

            <h3 className="mt-4 font-bold text-gray-900">Our Location</h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              No. 104, Shanubhoganahalli,
              <br />
              Bannerghatta, Bangalore,
              <br />
              Karnataka - 560083.
            </p>
          </div>

          <div className="border border-gray-100 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E]">
              <Phone size={21} />
            </div>

            <h3 className="mt-4 font-bold text-gray-900">Office Contact</h3>

            <a
              href="tel:+919606706707"
              className="mt-2 inline-block text-sm text-gray-600 transition hover:text-[#C8102E]"
            >
              +91 960 670 670 7
            </a>
          </div>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          {/* LEFT CONTENT */}
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E]">
              Request a Quote
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              Let's Plan Your Next Shipment
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Provide a few details about your cargo, origin and destination.
              This helps us understand your requirement and prepare a more
              relevant response.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  icon: Globe2,
                  title: "International Reach",
                  text: "Shipment coordination across international markets.",
                },
                {
                  icon: CheckCircle2,
                  title: "Clear Communication",
                  text: "Practical updates and straightforward coordination.",
                },
                {
                  icon: Package,
                  title: "Cargo-Focused Planning",
                  text: "Solutions based on cargo type and delivery requirements.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-gray-100 text-[#C8102E]">
                    <item.icon size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-[#C8102E] bg-gray-50 p-5">
              <p className="text-sm font-semibold text-gray-900">
                Prefer email?
              </p>

              <a
                href="mailto:info@mountzionlogistics.com"
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#C8102E] hover:underline"
              >
                <Mail size={15} />
                info@mountzionlogistics.com
              </a>
            </div>
          </div>

          {/* FORM */}
          <div className="border border-gray-200 bg-white p-5 sm:p-8">
            <div className="mb-7 border-b border-gray-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                Shipment Enquiry
              </p>

              <h3 className="mt-2 text-2xl font-extrabold text-gray-900">
                Tell Us About Your Shipment
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Fields marked with * are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* CONTACT INFORMATION */}
              <div>
                <h4 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-gray-900">
                  <span className="flex h-7 w-7 items-center justify-center bg-[#C8102E] text-xs text-white">
                    01
                  </span>
                  Contact Information
                </h4>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Company Name *</label>
                    <input
                      type="text"
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      required
                      placeholder="Enter company name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="name@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="Enter contact number"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* SHIPMENT DETAILS */}
              <div className="border-t border-gray-200 pt-6">
                <h4 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-gray-900">
                  <span className="flex h-7 w-7 items-center justify-center bg-[#C8102E] text-xs text-white">
                    02
                  </span>
                  Shipment Details
                </h4>

                <div className="space-y-5">
                  <div>
                    <label className={labelClass}>Service Required *</label>

                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Origin – Country & City *
                      </label>
                      <input
                        type="text"
                        name="origin"
                        value={form.origin}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Mumbai, India"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Destination – Country & City *
                      </label>
                      <input
                        type="text"
                        name="destination"
                        value={form.destination}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Dubai, UAE"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Cargo Description *</label>
                    <textarea
                      name="cargoDescription"
                      value={form.cargoDescription}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Describe your cargo, goods type and any special handling requirements..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        Weight / Dimensions / Container Type
                      </label>
                      <input
                        type="text"
                        name="weightDimensions"
                        value={form.weightDimensions}
                        onChange={handleChange}
                        placeholder="e.g. 10 MT / 1 x 20ft"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        Ready Date / Delivery Date
                      </label>
                      <input
                        type="date"
                        name="readyDate"
                        value={form.readyDate}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Incoterm</label>
                    <select
                      name="incoterm"
                      value={form.incoterm}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select Incoterm (Optional)</option>
                      {incoterms.map((term) => (
                        <option key={term} value={term}>
                          {term}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* ADDITIONAL INFORMATION */}
              <div className="border-t border-gray-200 pt-6">
                <h4 className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-gray-900">
                  <span className="flex h-7 w-7 items-center justify-center bg-[#C8102E] text-xs text-white">
                    03
                  </span>
                  Additional Information
                </h4>

                <label className={labelClass}>Additional Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Share any additional details about your shipment..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* CONSENT */}
              <div className="border-t border-gray-200 pt-6">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={handleChange}
                    required
                    className="mt-1 h-4 w-4 accent-[#C8102E]"
                  />

                  <span className="text-sm leading-6 text-gray-600">
                    I agree to be contacted by Mount Zion Logistics regarding my enquiry and shipment requirements. *
                  </span>
                </label>
              </div>

              {submitted && (
                <div className="border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800">
                  Your email application should now open with your enquiry
                  details. Please send the email from your email application to
                  complete your request.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 bg-[#C8102E] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#A50D26] sm:w-auto"
              >
                Submit Shipment Enquiry
                <ArrowRight size={18} />
              </button>

              <p className="text-xs leading-5 text-gray-500">
                Submitting this form opens your default email application. Your
                enquiry is sent only after you review and send that email.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Services"
            title="How Can We Help You?"
            description="Explore our logistics services and tell us what your business needs."
            align="center"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactOptions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border border-gray-100 bg-white p-6 transition hover:-translate-y-1 hover:border-[#C8102E]/40 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center bg-[#C8102E]/10 text-[#C8102E]">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-4 font-bold text-gray-900">{item.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#C8102E] px-5 py-14 text-center sm:px-8 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            Mount Zion Logistics
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Let's Move Your Cargo Forward
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            Reach out to discuss your shipment requirements and explore a
            logistics solution that works for your business.
          </p>

          <a
            href="mailto:info@mountzionlogistics.com"
            className="mt-7 inline-flex items-center gap-3 bg-white px-7 py-3.5 text-sm font-bold text-[#C8102E] transition hover:bg-gray-100"
          >
            <Mail size={17} />
            Email Our Team
            <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
