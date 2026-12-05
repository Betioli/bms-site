"use client";

import {useEffect, useState} from "react";
import Link from "next/link";
import {Briefcase, Clock, Layers, Info, HelpCircle, Menu, X} from "lucide-react";
import {AnimatePresence, motion} from "framer-motion";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{className?: string}>;
}

const NavLink = ({href, icon: Icon, label, onClick}: NavItem & {onClick?: () => void}) => (
  <Link
    href={href}
    onClick={onClick}
    className="group flex items-center gap-1.5 whitespace-nowrap text-sm font-light text-white/80 transition-colors hover:text-white">
    <Icon className="h-4 w-4 opacity-70 group-hover:opacity-100 group-hover:text-[#FD0002] transition-colors" />
    <span>{label}</span>
  </Link>
);

const BG_COLOR = "#000000";

export function NotchNavbar({className = "", ...props}: React.HTMLAttributes<HTMLElement>) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navItems: NavItem[] = [
    {label: "Portfólio", href: "#portfolio", icon: Briefcase},
    {label: "Jornada", href: "#jornada", icon: Clock},
    {label: "Serviços", href: "#servicos", icon: Layers},
    {label: "Sobre", href: "#sobre", icon: Info},
    {label: "FAQ", href: "#faq", icon: HelpCircle},
  ];

  /* ── Shared clip-fill color ── */
  const fill = BG_COLOR;

  return (
    <>
      <header className={`absolute inset-x-0 top-0 z-50 flex h-16 px-0 ${className}`} {...props}>
        {/* Left sidebar */}
        <div className="relative z-20 h-10 min-w-0 flex-1" style={{backgroundColor: fill}}>
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            style={{filter: "drop-shadow(0 0 5px rgba(255,255,255,0.22))"}}>
            <line x1="0" y1="39.5" x2="100%" y2="39.5" stroke="white" strokeOpacity={0.14} strokeWidth={1.25} />
          </svg>
        </div>

        {/* Center pill */}
        <div className="relative z-10 -ml-px flex h-16 shrink-0">
          {/* Left notch */}
          <div className="relative h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: fill,
                clipPath: "path('M0 0 H50 V64 C25 64 25 40 0 40 Z')",
              }}
            />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 50 64"
              style={{filter: "drop-shadow(0 0 5px rgba(255,255,255,0.22))"}}>
              <path
                d="M0 39.5 C25 39.5 25 63.5 50 63.5"
                fill="none"
                stroke="white"
                strokeOpacity={0.14}
                strokeWidth={1.25}
              />
            </svg>
          </div>

          {/* Inner pill */}
          <div className="relative -ml-px h-full min-w-0 flex-1">
            <div className="absolute inset-0" style={{backgroundColor: fill}}>
              {/* Black overlay */}
              <div className="absolute inset-0 bg-black" />
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                style={{filter: "drop-shadow(0 0 5px rgba(255,255,255,0.22))"}}>
                <line x1="0" y1="63.5" x2="100%" y2="63.5" stroke="white" strokeOpacity={0.18} strokeWidth={1.25} />
              </svg>
            </div>

            <div className="relative flex h-full w-full items-end justify-between px-4 pb-2 md:px-8">
              {/* Desktop navigation */}
              <nav className="mb-1 hidden shrink-0 items-center gap-6 md:flex" aria-label="Navegação principal">
                {navItems.map((item) => (
                  <NavLink key={item.label} {...item} />
                ))}
              </nav>

              {/* Mobile hamburger */}
              <button
                className="mb-1 p-1 text-white/70 transition-colors hover:text-white md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isMobileMenuOpen}>
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>

              {/* Logo */}
              {/* <div className="mx-2 mt-1 flex shrink-0 justify-center md:mx-4">
                <Link href="/" className="group relative flex items-center justify-center" aria-label="BMS — Início">
                  <span className="text-xl font-bold tracking-widest text-white transition-opacity group-hover:opacity-80 font-heading">
                    BMS
                  </span>
                </Link>
              </div> */}

              {/* Mobile: placeholder to balance logo */}
              <div className="mb-1 flex items-center gap-2 md:hidden">
                <div className="h-9 w-9" />
              </div>
            </div>
          </div>

          {/* Right notch */}
          <div className="relative -ml-px h-full w-[50px] shrink-0">
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: fill,
                clipPath: "path('M0 0 H50 V40 C25 40 25 64 0 64 Z')",
              }}
            />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 50 64"
              style={{filter: "drop-shadow(0 0 5px rgba(255,255,255,0.22))"}}>
              <path
                d="M0 63.5 C25 63.5 25 39.5 50 39.5"
                fill="none"
                stroke="white"
                strokeOpacity={0.14}
                strokeWidth={1.25}
              />
            </svg>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="relative z-20 -ml-px h-10 min-w-0 flex-1" style={{backgroundColor: fill}}>
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            style={{filter: "drop-shadow(0 0 5px rgba(255,255,255,0.22))"}}>
            <line x1="0" y1="39.5" x2="100%" y2="39.5" stroke="white" strokeOpacity={0.14} strokeWidth={1.25} />
          </svg>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
            transition={{duration: 0.2}}
            className="fixed inset-x-0 top-16 z-40 border-b border-white/10 p-4 shadow-lg md:hidden"
            style={{backgroundColor: BG_COLOR}}>
            <nav className="flex flex-col gap-2" aria-label="Menu mobile">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-white/5 min-h-[44px]"
                  onClick={() => setIsMobileMenuOpen(false)}>
                  <item.icon className="h-5 w-5 text-white/70" />
                  <span className="font-medium text-white/90">{item.label}</span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default NotchNavbar;
