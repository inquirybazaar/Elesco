'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { BATTERIES, groupName, priceText } from './products';

export const ARROW_LEFT = 'M19 12H5M11 6l-6 6 6 6';
export const ARROW_RIGHT = 'M5 12h14M13 6l6 6-6 6';
export const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]';
export const ON_DARK = `${FOCUS} focus-visible:outline-white`;
export const ON_LIGHT = `${FOCUS} focus-visible:outline-black`;

export function RoundButton({ label, path, className, ...props }) {
  return (
    <button type="button" aria-label={label} className={`flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 transition-colors ${className}`} {...props}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
    </button>
  );
}

/** Details of one model in a dialog, with its colours, battery and specs. */
export default function ProductView({ product, onStep, onClose, whatsappNumber }) {
  const dialog = useRef(null);
  const [colour, setColour] = useState(0);
  const [battery, setBattery] = useState(0);
  const chosen = product.colours?.[colour];
  const hasBattery = product.group === 'scooter';

  useEffect(() => {
    const element = dialog.current;
    const page = document.documentElement;
    const opener = document.activeElement;
    const before = page.style.overflow;
    element.showModal();
    page.style.overflow = 'hidden';
    return () => {
      page.style.overflow = before;
      element.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const options = [chosen && `in ${chosen.name.toLowerCase()}`, hasBattery && `with a ${BATTERIES[battery].toLowerCase()} battery`].filter(Boolean).join(' ');
  const message = `Hello Elesco, please send me the price of the ${product.name}${options && ` ${options}`}.`;

  const step = (by) => {
    setColour(0);
    setBattery(0);
    onStep(by);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="product-view-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-auto max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[1120px] overflow-y-auto overscroll-contain rounded-[28px] border-0 bg-white p-0 text-black backdrop:bg-black/80"
    >
      <div className="sticky top-0 z-10 flex h-0 justify-end pr-4">
        <RoundButton label="Close" path="M6 6l12 12M18 6 6 18" onClick={onClose} className={`mt-4 bg-black text-white hover:text-[#34cf3a] ${ON_LIGHT}`} />
      </div>
      <div className="grid lg:min-h-[620px] lg:grid-cols-[1.1fr_1fr]">
        <div className="relative h-[clamp(240px,74vw,420px)] bg-[#8DC63F] lg:h-auto">
          {chosen?.photo ? (
            <Image unoptimized key={chosen.photo} src={chosen.photo} alt={`${product.name} in ${chosen.name.toLowerCase()}`} fill sizes="(max-width: 1023px) 100vw, 590px" className="object-cover" />
          ) : (
            <Image unoptimized key={product.src} src={product.src} alt={product.noPhoto ? '' : `Elesco ${product.name}`} fill sizes="(max-width: 1023px) 100vw, 590px" className={`object-contain p-8 pb-16 lg:p-14 lg:pb-20 ${product.noPhoto ? 'opacity-30 brightness-0' : ''}`} />
          )}
          {product.noPhoto && <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-sm text-white">Photo coming soon</span>}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <RoundButton label="Previous model" path={ARROW_LEFT} onClick={() => step(-1)} className={`bg-black text-white hover:text-[#34cf3a] ${ON_DARK}`} />
            <RoundButton label="Next model" path={ARROW_RIGHT} onClick={() => step(1)} className={`bg-black text-white hover:text-[#34cf3a] ${ON_DARK}`} />
          </div>
        </div>

        <div className="flex flex-col px-6 pt-6 sm:px-9 sm:pt-9 lg:pb-9">
          <div aria-live="polite" className="lg:pr-14">
            <p className="m-0 text-base text-neutral-600">{groupName(product.group)}</p>
            <h3 id="product-view-title" className="m-0 mt-1 text-[clamp(34px,4.4vw,50px)] font-extrabold leading-none tracking-[-0.03em] [font-stretch:110%]">{product.name}</h3>
          </div>
          <p className="mb-0 mt-4 text-lg leading-snug text-neutral-700">{product.text}</p>

          {product.colours && (
            <div role="group" aria-label="Colour" className="mt-6">
              <p className="m-0 text-base">Colour: <strong>{chosen.name}</strong></p>
              <div className="mt-2.5 flex gap-3">
                {product.colours.map((item, i) => (
                  <button key={item.name} type="button" aria-label={item.name} aria-pressed={i === colour} onClick={() => setColour(i)} className={`size-12 cursor-pointer rounded-full border-[3px] border-solid bg-white p-1 ${i === colour ? 'border-black' : 'border-neutral-300'} ${ON_LIGHT}`}>
                    <span className="block size-full rounded-full border border-solid border-black/25" style={{ background: item.swatch }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasBattery && (
            <div role="group" aria-label="Battery" className="mt-6">
              <p className="m-0 text-base">Battery: <strong>{BATTERIES[battery]}</strong></p>
              <div className="mt-2.5 flex gap-2">
                {BATTERIES.map((item, i) => (
                  <button key={item} type="button" aria-pressed={i === battery} onClick={() => setBattery(i)} className={`min-h-11 cursor-pointer rounded-lg border-2 border-solid px-5 text-base font-bold transition-colors ${i === battery ? 'border-black bg-black text-white' : 'border-neutral-300 bg-white text-black hover:border-black'} ${ON_LIGHT}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          <dl className="m-0 mt-7 border-0 border-t-2 border-solid border-black">
            {product.specs.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-6 border-0 border-b border-solid border-neutral-300 py-3 text-base">
                <dt className="text-neutral-600">{term}</dt>
                <dd className="m-0 text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="sticky bottom-0 -mx-6 mt-auto bg-white px-6 pb-5 pt-5 sm:-mx-9 sm:px-9 lg:static lg:pb-0 lg:pt-7">
            {product.price && <p className="mb-4 mt-0 text-3xl font-extrabold [font-stretch:110%]">{priceText(product.price)}</p>}
            <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={`flex min-h-14 items-center justify-center rounded-xl bg-[#34cf3a] px-5 py-3 text-center text-lg font-bold text-black no-underline transition-colors hover:bg-[#8DC63F] ${ON_LIGHT}`}>
              {product.price ? 'Book on WhatsApp' : 'Get price on WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
