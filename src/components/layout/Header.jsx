import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { BRAND, NAV_LINKS } from '@/lib/siteConfig';

function DesktopNavItem({ item }) {
  const [open, setOpen] = useState(false);

  if (item.children?.length) {
    return (
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button
          type="button"
          className="inline-flex items-center gap-1 text-sm font-medium text-white/90 transition-colors hover:text-white"
        >
          {item.label}
          <ChevronDown className="h-4 w-4" />
        </button>

        {open ? (
          <div className="absolute left-0 top-full z-50 pt-3">
            <div className="min-w-[240px] rounded-2xl border border-white/10 bg-neutral-950/95 p-2 shadow-2xl backdrop-blur-md">
              {item.children.map((child) => (
                <NavLink
                  key={child.path}
                  to={child.path}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm transition-colors ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        `text-sm font-medium transition-colors ${
          isActive ? 'text-white' : 'text-white/90 hover:text-white'
        }`
      }
    >
      {item.label}
    </NavLink>
  );
}

function MobileNavItem({ item, closeMenu }) {
  const [open, setOpen] = useState(false);

  if (item.children?.length) {
    return (
      <div className="border-b border-white/10 pb-2">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex w-full items-center justify-between py-3 text-left text-base font-medium text-white"
        >
          <span>{item.label}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open ? (
          <div className="space-y-1 pb-2 pl-3">
            {item.children.map((child) => (
              <NavLink
                key={child.path}
                to={child.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {child.label}
              </NavLink>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <NavLink
      to={item.path}
      onClick={closeMenu}
      className={({ isActive }) =>
        `block border-b border-white/10 py-3 text-base font-medium transition-colors ${
          isActive ? 'text-white' : 'text-white/90 hover:text-white'
        }`
      }
    >
      {item.label}
    </NavLink>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[1000] h-20 border-b border-white/10 bg-slate-900/55 backdrop-blur-xl">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="shrink-0 font-serif text-base font-semibold tracking-tight text-white sm:text-lg lg:text-xl"
          >
            {BRAND.logoText}
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => (
              <DesktopNavItem key={item.label} item={item} />
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <Link
              to="/plan-my-trip"
              className="inline-flex h-10 items-center justify-center rounded-full bg-cyan-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-cyan-400"
            >
              Plan My Trip
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm lg:hidden">
          <div className="absolute inset-x-4 top-24 rounded-3xl border border-white/10 bg-neutral-950/95 p-5 shadow-2xl">
            <div className="space-y-1">
              {NAV_LINKS.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  closeMenu={() => setMobileOpen(false)}
                />
              ))}
            </div>

            <Link
              to="/plan-my-trip"
              onClick={() => setMobileOpen(false)}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-cyan-500 text-sm font-semibold text-white transition-colors hover:bg-cyan-400"
            >
              Plan My Trip
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}