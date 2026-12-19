// import { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { Menu, X, ArrowUpRight } from "lucide-react";

// const navigation = [
//   { name: "Home", path: "/" },
//   { name: "Our Story", path: "/our-story" },
//   { name: "Our Expertise", path: "/expertise" },
//   { name: "Our Partners", path: "/partners" },
//   { name: "Join Our Team", path: "/careers" },
// ];

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md">
//       <div className="border-b border-gray-100">
//         <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10">
//           {/* Logo */}
//           <Link to="/" onClick={closeMenu} className="shrink-0">
//             <img
//               src="/mount-zion-logo.webp"
//               alt="Mount Zion Logistics"
//               className="h-11 w-auto object-contain"
//             />
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden h-full items-center gap-8 lg:flex">
//             {navigation.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 end={item.path === "/"}
//                 className={({ isActive }) =>
//                   `group relative flex h-full items-center text-[12px] font-semibold tracking-wide transition-colors ${
//                     isActive
//                       ? "text-[#C8102E]"
//                       : "text-[#353535] hover:text-[#C8102E]"
//                   }`
//                 }
//               >
//                 {({ isActive }) => (
//                   <>
//                     {item.name}
//                     <span
//                       className={`absolute bottom-[19px] left-0 h-[2px] rounded-full bg-[#C8102E] transition-all duration-300 ${
//                         isActive ? "w-full" : "w-0 group-hover:w-full"
//                       }`}
//                     />
//                   </>
//                 )}
//               </NavLink>
//             ))}
//           </nav>

//           {/* Quote Button */}
//           <Link
//             to="/contact"
//             className="group hidden items-center gap-3 border border-[#C8102E] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#C8102E] transition-all duration-300 hover:bg-[#C8102E] hover:text-white lg:inline-flex"
//           >
//             Let's Talk
//             <ArrowUpRight
//               size={15}
//               className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//             />
//           </Link>

//           {/* Mobile Toggle */}
//           <button
//             type="button"
//             onClick={() => setMenuOpen(!menuOpen)}
//             aria-label={menuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={menuOpen}
//             className="flex h-9 w-9 items-center justify-center text-[#C8102E] lg:hidden"
//           >
//             {menuOpen ? <X size={23} /> : <Menu size={23} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       <div
//         className={`grid transition-all duration-300 ease-in-out lg:hidden ${
//           menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
//         }`}
//       >
//         <div className="overflow-hidden">
//           <nav className="border-b border-gray-100 bg-white px-5 pb-5 pt-2">
//             {navigation.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 end={item.path === "/"}
//                 onClick={closeMenu}
//                 className={({ isActive }) =>
//                   `flex items-center justify-between border-b border-gray-100 py-3.5 text-[13px] font-semibold transition-colors ${
//                     isActive
//                       ? "text-[#C8102E]"
//                       : "text-[#353535] hover:text-[#C8102E]"
//                   }`
//                 }
//               >
//                 {item.name}
//                 <ArrowUpRight size={15} className="text-gray-300" />
//               </NavLink>
//             ))}

//             <Link
//               to="/contact"
//               onClick={closeMenu}
//               className="mt-4 flex items-center justify-between bg-[#C8102E] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-white"
//             >
//               Let's Talk
//               <ArrowUpRight size={17} />
//             </Link>
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// }



import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "Our Story", path: "/our-story" },
  { name: "Our Expertise", path: "/expertise" },
  { name: "Our Partners", path: "/partners" },
  { name: "Join Our Team", path: "/careers" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md">
      <div className="border-b border-gray-100">
        <div className="mx-auto flex h-[86px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10">

          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="shrink-0">
            <img
              src="/mount-zion-logo.webp"
              alt="Mount Zion Logistics"
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden h-full items-center gap-9 lg:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `group relative flex h-full items-center text-[15px] font-semibold tracking-wide transition-colors ${
                    isActive
                      ? "text-[#C8102E]"
                      : "text-[#353535] hover:text-[#C8102E]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    <span
                      className={`absolute bottom-[23px] left-0 h-[2px] rounded-full bg-[#C8102E] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Quote Button */}
          <Link
            to="/contact"
            className="group hidden items-center gap-3 border border-[#C8102E] px-5 py-3 text-[14px] font-bold uppercase tracking-wider text-[#C8102E] transition-all duration-300 hover:bg-[#C8102E] hover:text-white lg:inline-flex"
          >
            Let's Talk
            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center text-[#C8102E] lg:hidden"
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`grid transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="border-b border-gray-100 bg-white px-5 pb-5 pt-3">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-gray-100 py-4 text-[16px] font-semibold transition-colors ${
                    isActive
                      ? "text-[#C8102E]"
                      : "text-[#353535] hover:text-[#C8102E]"
                  }`
                }
              >
                {item.name}
                <ArrowUpRight size={18} className="text-gray-300" />
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-5 flex items-center justify-between bg-[#C8102E] px-5 py-4 text-[14px] font-bold uppercase tracking-wider text-white"
            >
              Let's Talk
              <ArrowUpRight size={20} />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
