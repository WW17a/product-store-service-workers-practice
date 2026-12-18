import { ArrowUpRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/#featured" },
  { label: "Our story", to: "/#story" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e9e7e0] bg-[#f8f7f4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link to="/" className="font-display text-[27px] font-semibold tracking-[-1.5px]">
          lumi<span className="text-[#9b7955]">è</span>re<span className="text-[#9b7955]">.</span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className="text-[13px] font-medium text-[#66685f] transition hover:text-[#252820]"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <button aria-label="Search" className="text-[#55584f] transition hover:text-[#9b7955]">
            <Search size={19} strokeWidth={1.7} />
          </button>
          <button aria-label="Shopping bag" className="relative text-[#55584f] transition hover:text-[#9b7955]">
            <ShoppingBag size={19} strokeWidth={1.7} />
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#9b7955] text-[9px] text-white">0</span>
          </button>
          <a href="#featured" className="inline-flex items-center gap-2 rounded-full bg-[#283126] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#46513f]">
            Explore store <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          className="rounded-full p-2 text-[#34382f] md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#e9e7e0] bg-[#f8f7f4] px-6 py-5 md:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-[#e9e7e0] py-3 text-sm text-[#55584f]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
