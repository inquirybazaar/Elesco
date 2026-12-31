'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Archivo } from 'next/font/google';
import Icon, { ICONS } from './Icon';
import Link from 'next/link';

const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const LINKS = [
  { href: '/products', label: 'Scooters' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white';

/**
 * Sticky site header. Its height is --navbar-height in globals.css.
 *
 * @param {string} phone           phone number as shown
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function Navbar({ phone = '+91 99104 26104', whatsappNumber = '919910426104' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape or a press outside the header closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    const onPointerDown = (event) => {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const phoneLink = `tel:${phone.replace(/[^\d+]/g, '')}`;
  const quoteLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Elesco, please send me a scooter price.')}`;

  return (
    <header
      ref={header}
      className={`${archivo.className} sticky top-0 z-50 h-[var(--navbar-height)] shrink-0 border-0 border-b border-solid leading-normal text-white transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${
        scrolled ? 'border-white/10 bg-black/85 shadow-[0_8px_24px_rgba(0,0,0,0.4)] backdrop-blur-md' : 'border-transparent bg-black'
      }`}
    >
      <div className="mx-auto grid h-full max-w-[1600px] grid-cols-[1fr_auto] items-center gap-4 px-5 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden gap-7 pl-4 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative rounded py-2.5 text-base font-medium text-white no-underline transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[#8DC63F] after:transition-transform after:duration-300 hover:text-[#8DC63F] hover:after:scale-x-100 motion-reduce:after:transition-none ${FOCUS}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/" aria-label="Elesco home" className={`w-fit rounded ${FOCUS}`}>
          <Image unoptimized src="/logo.webp" alt="Elesco" width={255} height={85} sizes="160px" loading="eager" className="block h-auto w-[132px] lg:w-[156px]" />
        </Link>

        <div className="flex items-center justify-end gap-3">
          <a href={phoneLink} className={`hidden min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-neutral-900 px-5 text-base font-semibold text-white no-underline transition-colors hover:text-[#8DC63F] xl:flex ${FOCUS}`}>
            <Icon path={ICONS.phone} size={18} />
            {phone}
          </a>
          <a href={quoteLink} target="_blank" rel="noopener noreferrer" className={`flex min-h-12 items-center gap-3 whitespace-nowrap rounded-full bg-[#8DC63F] py-1 pl-5 pr-1 text-base font-bold text-black no-underline transition-colors hover:bg-[#34cf3a] max-[379px]:px-4 ${FOCUS}`}>
            Get a quote
            <span className="flex size-10 items-center justify-center rounded-full bg-black text-[#8DC63F] max-[379px]:hidden"><Icon path={ICONS.arrow} size={18} /></span>
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className={`flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-neutral-900 text-white lg:hidden ${FOCUS}`}
          >
            <Icon path={menuOpen ? ICONS.close : ICONS.menu} size={22} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile" className="absolute inset-x-5 top-full mt-2 flex max-h-[calc(100svh-var(--navbar-height)-16px)] flex-col overflow-y-auto rounded-2xl border border-solid border-white/10 bg-neutral-900 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.6)] lg:hidden">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={`rounded-lg px-4 py-3 text-xl font-semibold text-white no-underline transition-colors hover:bg-white/5 ${FOCUS}`}>
              {link.label}
            </Link>
          ))}
          <a href={phoneLink} className={`rounded-lg px-4 py-3 text-xl font-semibold text-[#8DC63F] no-underline transition-colors hover:bg-white/5 ${FOCUS}`}>{phone}</a>
        </nav>
      )}
    </header>
  );
}
