'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useCart, selectCount } from '@/store/cart';
import {
  BagIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from './icons';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Shop All', href: '/products' },
  { label: 'For Her', href: '/products?cat=her' },
  { label: 'For Him', href: '/products?cat=him' },
  { label: 'About', href: '#why' },
];

export default function Header() {
  const count = useCart(selectCount);
  const openCart = useCart((s) => s.open);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-outline-variant/30 backdrop-blur-xl transition-all duration-300 ${
        scrolled ? 'bg-primary-container/80' : 'bg-primary-container/40'
      }`}
    >
      <div
        className={`flex w-full items-center justify-between px-margin-mobile transition-all duration-300 md:px-margin-desktop ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        <button
          aria-label="Menu"
          onClick={() => setMenuOpen(true)}
          className="text-secondary transition-all duration-300 hover:opacity-80 md:hidden"
        >
          <MenuIcon className="h-6 w-6" />
        </button>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="border-b border-secondary pb-1 font-headline-md text-headline-md tracking-wide text-secondary"
          >
            Home
          </Link>
          {NAV.slice(1).map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="font-headline-md text-headline-md tracking-wide text-on-surface-variant transition-colors hover:text-secondary"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 justify-center md:flex-none">
          <Link
            href="/"
            className={`font-display-lg italic tracking-wide text-secondary transition-all duration-300 ${
              scrolled ? 'text-2xl md:text-4xl' : 'text-3xl md:text-5xl'
            }`}
          >
            GHIM
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button
            aria-label="Search"
            className="scale-95 text-secondary transition-all duration-300 hover:opacity-80"
          >
            <SearchIcon className="h-5 w-5" />
          </button>
          <Link
            href="/admin"
            aria-label="Admin dashboard"
            className="hidden scale-95 text-secondary transition-all duration-300 hover:opacity-80 md:block"
          >
            <UserIcon className="h-5 w-5" />
          </Link>
          <button
            onClick={openCart}
            aria-label="Bag"
            className="relative scale-95 text-secondary transition-all duration-300 hover:opacity-80"
          >
            <BagIcon className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-on-secondary">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 bg-surface-container-low shadow-2xl">
            <div className="flex items-center justify-between border-b border-outline-variant/20 px-6 py-5">
              <span className="font-display-lg text-2xl italic text-secondary">
                GHIM
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="text-on-surface-variant hover:text-secondary"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 px-4 py-6">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded px-4 py-3 font-headline-md text-headline-md text-on-surface-variant transition-colors hover:bg-primary-container/40 hover:text-secondary"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}