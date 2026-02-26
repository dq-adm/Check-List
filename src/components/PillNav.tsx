import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export interface NavItem {
  label: string;
  href: string;
}

export interface PillNavProps {
  logo?: React.ReactNode | string;
  logoAlt?: string;
  items: NavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  theme?: 'light' | 'dark';
  initialLoadAnimation?: boolean;
  isMenuOpen?: boolean;
  onMenuToggle?: () => void;
}

export default function PillNav({
  logo,
  logoAlt = "Logo",
  items,
  activeHref = '/',
  className = '',
  ease = 'easeOut',
  baseColor = '#64748b', // slate-500
  pillColor = '#0052FF', // brand-blue
  hoveredPillTextColor = '#ffffff',
  pillTextColor = '#0f172a', // slate-900
  theme = 'light',
  initialLoadAnimation = false,
  isMenuOpen = false,
  onMenuToggle,
}: PillNavProps) {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [active, setActive] = useState(activeHref);

  useEffect(() => {
    setActive(activeHref);
  }, [activeHref]);

  return (
    <motion.nav 
      initial={initialLoadAnimation ? { y: -100, opacity: 0 } : false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center justify-between px-4 py-2 rounded-full shadow-sm border ${
        theme === 'light' 
          ? 'bg-white/90 border-slate-200/50 backdrop-blur-md' 
          : 'bg-slate-900/90 border-slate-800/50 backdrop-blur-md'
      } ${className}`}
    >
      {/* Logo */}
      <div className="flex-shrink-0 mr-4 md:mr-8">
        {typeof logo === 'string' ? <img src={logo} alt={logoAlt} className="h-8" /> : logo}
      </div>

      {/* Nav Items */}
      <ul className="hidden md:flex items-center gap-1 relative">
        {items.map((item) => {
          const isHovered = hoveredHref === item.href;
          const isActive = active === item.href;
          
          return (
            <li 
              key={item.href}
              className="relative z-10"
              onMouseEnter={() => setHoveredHref(item.href)}
              onMouseLeave={() => setHoveredHref(null)}
            >
              <a 
                href={item.href}
                onClick={() => setActive(item.href)}
                className="relative block px-4 py-2 text-sm font-medium transition-colors duration-200"
                style={{ 
                  color: isHovered ? hoveredPillTextColor : (isActive ? pillTextColor : baseColor) 
                }}
              >
                {item.label}
              </a>
              {isHovered && (
                <motion.div
                  layoutId="pill-nav-hover"
                  className="absolute inset-0 -z-10 rounded-full"
                  style={{ backgroundColor: pillColor }}
                  initial={false}
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
            </li>
          );
        })}
      </ul>
      
      {/* Mobile Menu Toggle (Simplified for PillNav) */}
      <div className="md:hidden flex items-center">
        <button 
          className="p-2 text-slate-600 focus:outline-none"
          onClick={onMenuToggle}
        >
          {isMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Optional right side action */}
      <div className="ml-4 md:ml-8 hidden md:block">
        <a 
          href="#contact"
          className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
        >
          Get in Touch
        </a>
      </div>
    </motion.nav>
  );
}
