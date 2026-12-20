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
//         <div className="mx-auto flex h-[86px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10">

//           {/* Logo */}
//           <Link to="/" onClick={closeMenu} className="shrink-0">
//             <img
//               src="/mount-zion-logo.png"
//               alt="Mount Zion Logistics"
//               className="h-14 w-auto object-contain"
//             />
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden h-full items-center gap-9 lg:flex">
//             {navigation.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 end={item.path === "/"}
//                 className={({ isActive }) =>
//                   `group relative flex h-full items-center text-[15px] font-semibold tracking-wide transition-colors ${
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
//                       className={`absolute bottom-[23px] left-0 h-[2px] rounded-full bg-[#C8102E] transition-all duration-300 ${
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
//             className="group hidden items-center gap-3 border border-[#C8102E] px-5 py-3 text-[14px] font-bold uppercase tracking-wider text-[#C8102E] transition-all duration-300 hover:bg-[#C8102E] hover:text-white lg:inline-flex"
//           >
//             Let's Talk
//             <ArrowUpRight
//               size={19}
//               className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//             />
//           </Link>

//           {/* Mobile Toggle */}
//           <button
//             type="button"
//             onClick={() => setMenuOpen(!menuOpen)}
//             aria-label={menuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={menuOpen}
//             className="flex h-11 w-11 items-center justify-center text-[#C8102E] lg:hidden"
//           >
//             {menuOpen ? <X size={27} /> : <Menu size={27} />}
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
//           <nav className="border-b border-gray-100 bg-white px-5 pb-5 pt-3">
//             {navigation.map((item) => (
//               <NavLink
//                 key={item.path}
//                 to={item.path}
//                 end={item.path === "/"}
//                 onClick={closeMenu}
//                 className={({ isActive }) =>
//                   `flex items-center justify-between border-b border-gray-100 py-4 text-[16px] font-semibold transition-colors ${
//                     isActive
//                       ? "text-[#C8102E]"
//                       : "text-[#353535] hover:text-[#C8102E]"
//                   }`
//                 }
//               >
//                 {item.name}
//                 <ArrowUpRight size={18} className="text-gray-300" />
//               </NavLink>
//             ))}

//             <Link
//               to="/contact"
//               onClick={closeMenu}
//               className="mt-5 flex items-center justify-between bg-[#C8102E] px-5 py-4 text-[14px] font-bold uppercase tracking-wider text-white"
//             >
//               Let's Talk
//               <ArrowUpRight size={20} />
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
    <header className="navbar-entrance sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-[0_2px_15px_rgba(0,0,0,0.035)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between px-5 sm:h-[86px] sm:px-8 lg:px-10">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="navbar-logo group shrink-0">
          <img
            src="/mount-zion-logo.png"
            alt="Mount Zion Logistics"
            className="h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.04] sm:h-14"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden h-full items-center gap-7 lg:flex xl:gap-9">
          {navigation.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              style={{ animationDelay: `${index * 90}ms` }}
              className={({ isActive }) =>
                `navbar-link group relative flex h-full items-center text-[14px] font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 xl:text-[15px] ${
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
                    className={`absolute bottom-[21px] left-0 h-[2px] rounded-full bg-[#C8102E] transition-all duration-300 ease-out ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />

                  <span
                    className={`absolute -bottom-[1px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[#C8102E] transition-all duration-300 ${
                      isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Let's Talk Button */}
        <Link
          to="/contact"
          className="navbar-cta group hidden items-center gap-3 overflow-hidden border border-[#C8102E] px-5 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-[#C8102E] transition-all duration-300 hover:bg-[#C8102E] hover:text-white lg:inline-flex xl:px-6"
        >
          <span>Let's Talk</span>

          <ArrowUpRight
            size={19}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="relative flex h-11 w-11 items-center justify-center overflow-hidden text-[#C8102E] transition-transform duration-300 hover:scale-105 lg:hidden"
        >
          <span
            className={`absolute transition-all duration-300 ${
              menuOpen
                ? "rotate-90 scale-0 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          >
            <Menu size={27} />
          </span>

          <span
            className={`absolute transition-all duration-300 ${
              menuOpen
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-0 opacity-0"
            }`}
          >
            <X size={27} />
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`grid overflow-hidden transition-all duration-500 ease-in-out lg:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav className="border-t border-gray-100 bg-white px-5 pb-5 pt-3 sm:px-8">
            {navigation.map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                style={{
                  transitionDelay: menuOpen ? `${index * 65}ms` : "0ms",
                }}
                className={({ isActive }) =>
                  `group flex items-center justify-between border-b border-gray-100 py-4 text-[15px] font-semibold transition-all duration-300 ${
                    menuOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-4 opacity-0"
                  } ${
                    isActive
                      ? "text-[#C8102E]"
                      : "text-[#353535] hover:pl-2 hover:text-[#C8102E]"
                  }`
                }
              >
                {item.name}

                <ArrowUpRight
                  size={18}
                  className="text-gray-300 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#C8102E]"
                />
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={closeMenu}
              className={`mt-5 flex items-center justify-between bg-[#C8102E] px-5 py-4 text-[13px] font-bold uppercase tracking-wider text-white transition-all duration-500 hover:bg-[#A30D25] ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
              style={{
                transitionDelay: menuOpen ? "350ms" : "0ms",
              }}
            >
              Let's Talk
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1"
              />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
