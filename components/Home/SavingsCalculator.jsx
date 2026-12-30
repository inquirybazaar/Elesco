'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Archivo } from 'next/font/google';

// Theme: black, #8DC63F and #34cf3a.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const RIDING_DAYS = 30; // per month
const PERIODS = [1, 3, 5]; // years

const FIELDS = [
  { key: 'distance', label: 'I ride this far each day', name: 'Distance per day', min: 5, max: 120, step: 5, before: '', after: ' km' },
  { key: 'price', label: 'A litre of petrol costs me', name: 'Petrol price per litre', min: 80, max: 130, step: 1, before: '₹', after: '' },
  { key: 'mileage', label: 'My petrol scooter gives', name: 'Petrol scooter mileage', min: 25, max: 70, step: 1, before: '', after: ' km/l' },
];

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black';
const WIDE = '[font-stretch:112%]';

const number = (n) => Math.round(n).toLocaleString('en-IN');
const rupees = (n) => `₹${number(n)}`;
const yearsText = (n) => (n === 1 ? 'a year' : `${n} years`);
const isCalm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts smoothly to a new value instead of jumping. */
function useCountTo(value) {
  const [shown, setShown] = useState(value);
  const current = useRef(value);

  useEffect(() => {
    const from = current.current;
    const calm = isCalm();
    let start = 0;
    let raf = requestAnimationFrame(function tick(time) {
      start = start || time;
      const t = calm ? 1 : Math.min(1, (time - start) / 350);
      current.current = from + (value - from) * (1 - (1 - t) ** 3);
      setShown(current.current);
      if (t < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return shown;
}

/** Feeds the receipt out of the slot the first time it is scrolled into view. */
function usePrintOnView() {
  const slot = useRef(null);
  const paper = useRef(null);

  useEffect(() => {
    const sheet = paper.current;
    if (isCalm() || slot.current.getBoundingClientRect().top < window.innerHeight) return undefined;
    sheet.style.transform = 'translateY(-100%)';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      sheet.style.transform = '';
      sheet.animate([{ transform: 'translateY(-100%)' }, { transform: 'none' }], { duration: 1300, easing: 'cubic-bezier(.3,.7,.2,1)' });
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(slot.current);
    return () => {
      observer.disconnect();
      sheet.style.transform = '';
    };
  }, []);

  return { slot, paper };
}

function StepButton({ label, path, disabled, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`flex size-11 shrink-0 cursor-pointer items-center justify-center border-2 border-solid border-black bg-transparent text-black transition-colors hover:bg-black hover:text-[#8DC63F] disabled:pointer-events-none disabled:opacity-30 ${FOCUS}`}
    >
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={path} /></svg>
    </button>
  );
}

function TapeField({ field, value, onChange }) {
  const id = useId();
  const { label, name, min, max, step, before, after } = field;
  const text = (n) => `${before}${n}${after}`;
  const set = (n) => onChange(Math.max(min, Math.min(max, n)));
  const progress = ((value - min) / (max - min)) * 100;

  return (
    <div className="border-0 border-t-2 border-solid border-black pb-7 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <label htmlFor={id} className="text-lg font-medium lg:text-xl">{label}</label>
        <div className="flex items-center gap-1 max-sm:w-full max-sm:justify-between">
          <StepButton label={`${name}: decrease`} path="M3 9h12" disabled={value <= min} onClick={() => set(value - step)} />
          <span aria-hidden="true" className={`min-w-[148px] whitespace-nowrap text-center text-[34px] font-extrabold leading-none tracking-[-0.03em] tabular-nums ${WIDE}`}>
            {text(value)}
          </span>
          <StepButton label={`${name}: increase`} path="M3 9h12M9 3v12" disabled={value >= max} onClick={() => set(value + step)} />
        </div>
      </div>

      {/* Smooth slider with a continuous progress track */}
      <div className="relative mt-4 flex h-11 items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 right-3.5 h-3 overflow-hidden rounded-full bg-black/20 ring-1 ring-inset ring-black/5"
        >
          <div
            className="h-full rounded-full bg-black"
            style={{ width: `${progress}%` }}
          />
        </div>

        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={text(value)}
          onChange={(e) => set(Number(e.target.value))}
          className="absolute inset-0 m-0 block h-11 w-full cursor-grab appearance-none bg-transparent outline-none active:cursor-grabbing
            [&::-webkit-slider-runnable-track]:h-3 [&::-webkit-slider-runnable-track]:bg-transparent
            [&::-moz-range-track]:h-3 [&::-moz-range-track]:bg-transparent
            [&::-webkit-slider-thumb]:-mt-2 [&::-webkit-slider-thumb]:box-border [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_3px_8px_rgba(0,0,0,0.18)]
            [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:h-7 [&::-moz-range-thumb]:w-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-black [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-[0_3px_8px_rgba(0,0,0,0.18)]
            focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-white/80
            focus-visible:[&::-moz-range-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-white/80"
        />
      </div>
      <div aria-hidden="true" className="mt-1.5 flex justify-between text-[15px] font-medium tabular-nums">
        <span>{text(min)}</span>
        <span>{text(max)}</span>
      </div>
    </div>
  );
}

function BillLine({ label, detail, amount }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <dt>
        <span className="block text-lg font-bold leading-tight">{label}</span>
        <span className="mt-1 block text-[15px] text-neutral-600">{detail}</span>
      </dt>
      <dd className={`m-0 whitespace-nowrap text-xl font-bold tabular-nums ${WIDE}`}>{amount}</dd>
    </div>
  );
}

/**
 * Petrol savings calculator.
 *
 * @param {number} costPerKm       Elesco charging cost in rupees per km
 * @param {string} whatsappNumber  country code and number, digits only
 */
export default function SavingsCalculator({ costPerKm = 0.15, whatsappNumber = '919910426104' }) {
  const [values, setValues] = useState({ distance: 30, price: 100, mileage: 45 });
  const [years, setYears] = useState(1);
  const { slot, paper } = usePrintOnView();

  const km = values.distance * RIDING_DAYS * 12 * years;
  const litres = km / values.mileage;
  const petrol = litres * values.price;
  const charging = km * costPerKm;
  const saved = Math.max(0, petrol - charging);
  const shownSaved = useCountTo(saved);
  const paise = Math.round(costPerKm * 100);

  const message =
    `Hello Elesco, I ride ${values.distance} km a day and could save about ${rupees(saved)} in ${yearsText(years)}. ` +
    'Please send me a scooter price.';

  return (
    <section id="savings" aria-labelledby="savings-title" className={`${archivo.className} bg-[#8DC63F] leading-normal text-black`}>
      <div className="mx-auto grid max-w-[1280px] gap-x-20 gap-y-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:px-12 lg:py-24">
        <div className="min-w-0">
          <h2 id="savings-title" className="m-0 text-balance text-[clamp(38px,5.2vw,52px)] font-extrabold leading-none tracking-[-0.035em] [font-stretch:114%]">
            What would you save on petrol?
          </h2>

          <div className="mt-10 lg:mt-12">
            {FIELDS.map((field) => (
              <TapeField
                key={field.key}
                field={field}
                value={values[field.key]}
                onChange={(n) => setValues((v) => ({ ...v, [field.key]: n }))}
              />
            ))}
          </div>

          {/* On phones the receipt sits below the sliders, so keep the total in view while dragging. */}
          <div aria-hidden="true" className="sticky bottom-0 z-10 -mx-5 flex items-center justify-between gap-4 bg-black px-5 py-3.5 text-white sm:-mx-8 sm:px-8 lg:hidden">
            <span className="whitespace-nowrap font-medium">Saved in {yearsText(years)}</span>
            <span className={`text-2xl font-extrabold tabular-nums text-[#34cf3a] ${WIDE}`}>{rupees(shownSaved)}</span>
          </div>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[520px] lg:sticky lg:top-24 lg:self-start">
          <div aria-hidden="true" className="h-6 rounded-full bg-black" />
          <div ref={slot} className="-mt-3 overflow-hidden px-2.5 sm:px-6">
            <div ref={paper}>
              <div className="bg-white pt-5 [container-type:inline-size]">
                <div className="px-5 sm:px-8">
                  <h3 className="m-0 text-2xl font-extrabold tracking-[-0.02em]">Your savings receipt</h3>

                  <div role="group" aria-label="Savings period" className="mt-3 grid grid-cols-3 border-2 border-solid border-black">
                    {PERIODS.map((n) => (
                      <button
                        key={n}
                        type="button"
                        aria-pressed={years === n}
                        onClick={() => setYears(n)}
                        className={`min-h-10 cursor-pointer whitespace-nowrap border-0 px-1 text-base font-bold transition-colors ${
                          years === n ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-200'
                        } ${FOCUS}`}
                      >
                        {n === 1 ? '1 year' : `${n} years`}
                      </button>
                    ))}
                  </div>

                  <dl className="m-0 mt-7 flex flex-col gap-5 pb-4">
                    <BillLine label="Petrol" detail={`${number(litres)} litres at ₹${values.price}`} amount={rupees(petrol)} />
                    <BillLine label="Elesco charging" detail={`${number(km)} km at ${paise} paise`} amount={`− ${rupees(charging)}`} />
                  </dl>
                </div>

                <div className="bg-[#34cf3a] px-5 py-4 sm:px-8">
                  <p aria-hidden="true" className="m-0 text-lg font-bold">You save in {yearsText(years)}</p>
                  <p aria-hidden="true" className={`mb-0 mt-2 whitespace-nowrap text-[clamp(28px,13.4cqw,72px)] font-extrabold leading-none tracking-[-0.045em] tabular-nums ${WIDE}`}>
                    {rupees(shownSaved)}
                  </p>
                  <output className="sr-only">{`You save ${rupees(saved)} in ${yearsText(years)}`}</output>
                </div>

                <div className="px-5 pb-2 pt-6 sm:px-8">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-14 items-center justify-center bg-black px-4 py-3 text-center text-lg font-bold text-white no-underline transition-colors hover:text-[#34cf3a] ${FOCUS}`}
                  >
                    Get a scooter price on WhatsApp
                  </a>
                  <p className="mb-0 mt-4 text-[15px] text-neutral-600">
                    Estimate for {RIDING_DAYS} riding days a month. Counts petrol and charging only.
                  </p>
                </div>
              </div>
              {/* Torn edge */}
              <div aria-hidden="true" className="h-3 bg-[linear-gradient(135deg,#fff_50%,transparent_50%),linear-gradient(225deg,#fff_50%,transparent_50%)] bg-[length:24px_12px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
