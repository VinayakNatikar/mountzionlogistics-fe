// import { Link } from "react-router-dom";
// import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

// const quickLinks = [
//   { name: "Home", path: "/" },
//   { name: "Our Story", path: "/our-story" },
//   { name: "Our Expertise", path: "/expertise" },
//   { name: "Our Partners", path: "/partners" },
//   { name: "Join Our Team", path: "/careers" },
//   { name: "Contact Us", path: "/contact" },
// ];

// const services = [
//   "International Freight Forwarding",
//   "Sea Freight",
//   "Air Freight",
//   "Import & Export",
//   "Supply Chain Management",
//   "Logistics Solutions",
// ];

// export default function Footer() {
//   return (
//     <footer className="bg-[#171717] text-white">
//       <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 lg:px-10">
//         <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
//           {/* Company */}
//           <div>
//             <Link
//               to="/"
//               className="inline-flex bg-white px-3 py-2"
//               aria-label="Mount Zion Logistics home"
//             >
//               <img
//                 src="/mount-zion-logo.webp"
//                 alt="Mount Zion Logistics"
//                 className="h-12 w-auto object-contain"
//               />
//             </Link>

//             <p className="mt-5 max-w-xs text-sm leading-6 text-white/65">
//               Connecting businesses to the world through dependable logistics,
//               international freight and integrated supply chain solutions.
//             </p>

//             <div className="mt-5 flex items-center gap-2.5">
//               <a
//                 href="#"
//                 aria-label="LinkedIn"
//                 className="flex h-9 w-9 items-center justify-center border border-white/15 text-sm font-bold text-white/75 transition hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
//               >
//                 in
//               </a>

//               <a
//                 href="#"
//                 aria-label="Facebook"
//                 className="flex h-9 w-9 items-center justify-center border border-white/15 text-base font-bold text-white/75 transition hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
//               >
//                 f
//               </a>

//               <a
//                 href="#"
//                 aria-label="Instagram"
//                 className="flex h-9 w-9 items-center justify-center border border-white/15 text-lg font-bold text-white/75 transition hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
//               >
//                 ◎
//               </a>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
//               Quick Links
//             </h3>

//             <ul className="space-y-3">
//               {quickLinks.map((link) => (
//                 <li key={link.path}>
//                   <Link
//                     to={link.path}
//                     className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
//                   >
//                     <ArrowUpRight
//                       size={14}
//                       className="shrink-0 text-[#C8102E] transition group-hover:translate-x-0.5"
//                     />
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Expertise */}
//           <div>
//             <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
//               Our Expertise
//             </h3>

//             <ul className="space-y-3">
//               {services.map((service) => (
//                 <li key={service}>
//                   <Link
//                     to="/expertise"
//                     className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
//                   >
//                     <ArrowUpRight
//                       size={14}
//                       className="shrink-0 text-[#C8102E] transition group-hover:translate-x-0.5"
//                     />
//                     {service}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
//               Get In Touch
//             </h3>

//             <div className="space-y-4">
//               <div className="flex items-start gap-3">
//                 <MapPin size={17} className="mt-0.5 shrink-0 text-[#C8102E]" />
//                 <p className="text-sm leading-6 text-white/60">
//                   Registered office address to be updated.
//                 </p>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Phone size={17} className="shrink-0 text-[#C8102E]" />
//                 <span className="text-sm text-white/60">
//                   Contact number to be updated
//                 </span>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Mail size={17} className="shrink-0 text-[#C8102E]" />
//                 <a
//                   href="mailto:info@mountzionlogistics.com"
//                   className="break-all text-sm text-white/60 transition hover:text-white"
//                 >
//                   info@mountzionlogistics.com
//                 </a>
//               </div>
//             </div>

//             <Link
//               to="/contact"
//               className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#C8102E]"
//             >
//               Contact Our Team
//               <ArrowUpRight size={16} className="text-[#C8102E]" />
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="border-t border-white/10">
//         <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
//           <p>
//             © {new Date().getFullYear()} Mount Zion Logistics.
//             All rights reserved.
//           </p>

//           <div className="flex flex-wrap gap-x-5 gap-y-2">
//             <Link to="/privacy-policy" className="transition hover:text-white">
//               Privacy Policy
//             </Link>

//             <Link to="/terms" className="transition hover:text-white">
//               Terms & Conditions
//             </Link>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }




import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Our Story", path: "/our-story" },
  { name: "Our Expertise", path: "/expertise" },
  { name: "Our Partners", path: "/partners" },
  { name: "Join Our Team", path: "/careers" },
  { name: "Contact Us", path: "/contact" },
];

const services = [
  "International Freight Forwarding",
  "Sea Freight",
  "Air Freight",
  "Import & Export",
  "Supply Chain Management",
  "Logistics Solutions",
];

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 lg:px-10">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Company */}
          <div>
            <Link
              to="/"
              className="inline-flex bg-white px-3 py-2"
              aria-label="Mount Zion Logistics home"
            >
              <img
                src="/mount-zion-logo.webp"
                alt="Mount Zion Logistics"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-white/65">
              Connecting businesses to the world through dependable logistics,
              international freight and integrated supply chain solutions.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-sm font-bold text-white/75 transition hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
              >
                in
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-base font-bold text-white/75 transition hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
              >
                f
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-white/15 text-lg font-bold text-white/75 transition hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white"
              >
                ◎
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                  >
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-[#C8102E] transition group-hover:translate-x-0.5"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Our Expertise
            </h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/expertise"
                    className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                  >
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-[#C8102E] transition group-hover:translate-x-0.5"
                    />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
              Get In Touch
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#C8102E]" />
                <p className="text-sm leading-6 text-white/60">
                  No. 104, Shanubhoganahalli,
                  <br />
                  Bannerghatta, Bangalore,
                  <br />
                  Karnataka - 560083.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={17} className="shrink-0 text-[#C8102E]" />
                <a
                  href="tel:+919606706707"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  +91 960 670 670 7
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-[#C8102E]" />
                <a
                  href="mailto:info@mountzionlogistics.com"
                  className="break-all text-sm text-white/60 transition hover:text-white"
                >
                  info@mountzionlogistics.com
                </a>
              </div>
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#C8102E]"
            >
              Contact Our Team
              <ArrowUpRight size={16} className="text-[#C8102E]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-white/45 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>
            © {new Date().getFullYear()} Mount Zion Logistics.
            All rights reserved.
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>

            <Link to="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
