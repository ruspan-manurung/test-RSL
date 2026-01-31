import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi"; // Keep existing imports
import useIsMobile from "../../hooks/useIsMobile";
import { Link, useLocation } from "react-router-dom";
import { asset } from "../../utils/asset";

const NAV_ITEMS = ["Home", "About Us", "Resources"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const isMobile = useIsMobile();
  const location = useLocation();

  const navItemClass = (item) => `
    cursor-pointer transition-all duration-200 px-3 py-1 rounded-full
    ${
      active === item
        ? "text-brand-primary font-bold bg-brand-primary/5"
        : "text-text-secondary hover:text-brand-primary hover:bg-surface-soft"
    }
  `;

  return (
    <nav
      className="
        fixed top-0 z-50
        w-full
        bg-surface-base/95 backdrop-blur-md
        border-b border-border-soft
        shadow-sm
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src={asset("images/logo.png")}
            alt="Logo"
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </Link>

        {/* DESKTOP NAV */}
        {!isMobile && (
          <div className="flex items-center gap-8">
            <ul className="flex gap-2 text-sm font-medium">
              {NAV_ITEMS.map((item) => (
                <li
                  key={item}
                  onClick={() => setActive(item)}
                  className={navItemClass(item)}
                >
                  {item}
                </li>
              ))}
            </ul>

            <button
              className="
                bg-brand-primary text-text-inverted
                px-6 py-2.5
                rounded-lg font-bold text-sm
                hover:bg-brand-primaryHover
                active:scale-95
                shadow-lg shadow-brand-primary/20
                transition-all duration-200
              "
            >
              Member Login
            </button>
          </div>
        )}

        {/* MOBILE TOGGLE */}
        {isMobile && (
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-2xl text-brand-primary p-2 hover:bg-surface-soft rounded-full transition-colors"
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        )}
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden overflow-hidden bg-surface-base border-b border-border-soft
          transition-all duration-300 ease-in-out
          ${open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="p-4 flex flex-col gap-2 shadow-inner">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              onClick={() => {
                setActive(item);
                setOpen(false);
              }}
              className={`
                text-left py-3 px-4 rounded-lg font-medium transition-colors
                ${
                  active === item
                    ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/20"
                    : "text-text-secondary hover:bg-surface-soft"
                }
              `}
            >
              {item}
            </button>
          ))}

          <button
            className="
              mt-2 w-full
              bg-brand-primary text-text-inverted
              py-3.5 rounded-lg font-bold text-sm
              shadow-md
            "
          >
            Member Login
          </button>
        </div>
      </div>
    </nav>
  );
}
