'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Pause, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Every part is cut from one photo of the G Classic, and they are drawn in this order.
// at: [x, y] in the parts picture, then [left, top, right, bottom] in the photo.
// move: how far the part travels when the scooter comes apart, in photo pixels.
const PICTURE = { src: '/story/g-classic-parts.webp', width: 1300, height: 1306 };
const PARTS = [
  { at: [0, 777, 733, 447, 980, 695], move: [70, 0] }, // rear wheel
  { at: [431, 777, 772, 485, 948, 669], move: [70, 0], kind: 'spin' },
  { at: [451, 1029, 233, 507, 759, 652], move: [0, 0] }, // frame
  { at: [981, 1029, 331, 469, 643, 608], move: [0, -34], kind: 'battery' },
  { at: [848, 505, 0, 501, 248, 752], move: [-80, 0] }, // front wheel
  { at: [251, 777, 53, 523, 229, 711], move: [-80, 0], kind: 'spin' },
  { at: [0, 1184, 144, 502, 209, 620], move: [-80, 0] }, // front fork
  { at: [160, 1184, 683, 519, 940, 606], move: [120, 52] }, // side cover
  { at: [69, 1184, 938, 440, 1025, 529], move: [95, -120] }, // rear mudguard
  { at: [0, 0, 115, 116, 1005, 617], move: [0, -190] }, // body
  { at: [0, 1029, 496, 197, 943, 348], move: [20, -280] }, // seat
  { at: [877, 777, 180, 0, 466, 157], move: [-15, -272] }, // handlebar
  { at: [611, 777, 19, 389, 281, 554], move: [-85, -120] }, // front mudguard
  { at: [0, 505, 122, 378, 966, 646], move: [0, 0], kind: 'joint' },
];
// Names, with the middle of each label and the spot on the part its line points to.
const NAMES = [
  { name: 'Handlebar', label: [590, -235], spot: [425, -190] },
  { name: 'Seat', label: [850, -150], spot: [760, -50] },
  { name: 'Body', label: [395, 95], spot: [270, 95] },
  { name: 'Rear mudguard', label: [1055, 445], spot: [1075, 365] },
  { name: 'Front mudguard', label: [50, 205], spot: [70, 310] },
  { name: 'Battery', label: [520, 330], spot: [520, 455] },
  { name: 'Side cover', label: [850, 765], spot: [880, 625] },
  { name: 'Rear wheel', label: [1095, 705], spot: [975, 672] },
  { name: 'Frame', label: [560, 735], spot: [560, 625] },
  { name: 'Front wheel', label: [270, 735], spot: [130, 690] },
];
// The space the open scooter needs, in photo pixels.
const STAGE = { left: -115, top: -290, width: 1310, height: 1090 };

const percent = (n) => `${n.toFixed(3)}%`;
const across = (x) => percent(((x - STAGE.left) / STAGE.width) * 100);
const down = (y) => percent(((y - STAGE.top) / STAGE.height) * 100);

function partStyle([x, y, left, top, right, bottom]) {
  const width = right - left;
  const height = bottom - top;
  return {
    left: across(left),
    top: down(top),
    width: percent((width / STAGE.width) * 100),
    height: percent((height / STAGE.height) * 100),
    backgroundImage: `url(${PICTURE.src})`,
    backgroundSize: `${percent((PICTURE.width / width) * 100)} ${percent((PICTURE.height / height) * 100)}`,
    backgroundPosition: `${percent((x / (PICTURE.width - width)) * 100)} ${percent((y / (PICTURE.height - height)) * 100)}`,
  };
}

/** The G Classic rides in, comes apart with a name on every part, and goes back together. */
export default function ScooterParts() {
  const [paused, setPaused] = useState(false);
  const root = useRef(null);
  const show = useRef(null);
  const state = useRef({ paused: false, onScreen: true });

  const update = () => show.current?.paused(state.current.paused || !state.current.onScreen);

  useGSAP(() => {
    const select = gsap.utils.selector(root.current);
    const parts = select('[data-part]');
    const kind = (name) => select(`[data-kind="${name}"]`);
    // Percentages of each part's own size, so it stays right at every screen width.
    const apart = {
      xPercent: (i) => (PARTS[i].move[0] / (PARTS[i].at[4] - PARTS[i].at[2])) * 100,
      yPercent: (i) => (PARTS[i].move[1] / (PARTS[i].at[5] - PARTS[i].at[3])) * 100,
    };
    const media = gsap.matchMedia();

    // With reduced motion the scooter is simply shown open, with its names.
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(parts, apart);
      gsap.set(kind('battery'), { opacity: 1 });
      gsap.set(kind('joint'), { opacity: 0 });
      gsap.set(select('[data-name], [data-line]'), { opacity: 1 });
    });

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const rig = select('[data-rig]');
      const closed = { scale: 1.1, yPercent: -12 };
      gsap.set(rig, { ...closed, transformOrigin: '50% 100%' });

      const loop = gsap.timeline({ repeat: -1, repeatDelay: 1.6, paused: true, defaults: { ease: 'power3.inOut' } })
        .to(rig, { scale: 1, yPercent: 0, duration: 1.5 }, 0)
        .to(kind('joint'), { opacity: 0, duration: 0.12, ease: 'none' }, 0)
        .to(kind('battery'), { opacity: 1, duration: 0.3, ease: 'none' }, 0.1)
        .to(parts, { ...apart, duration: 1.4, stagger: { each: 0.05, from: 'end' } }, 0)
        .to(select('[data-line]'), { opacity: 1, duration: 0.3, stagger: 0.1, ease: 'none' }, 1.5)
        .fromTo(select('[data-name]'), { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, stagger: 0.1, ease: 'back.out(2)' }, 1.55)
        .addLabel('close', '+=4.5')
        .to(select('[data-name], [data-line]'), { opacity: 0, duration: 0.3, ease: 'none' }, 'close')
        .to(parts, { xPercent: 0, yPercent: 0, duration: 1.3, stagger: 0.04 }, 'close+=0.2')
        .to(rig, { ...closed, duration: 1.4 }, 'close+=0.4')
        .to(kind('battery'), { opacity: 0, duration: 0.3, ease: 'none' }, 'close+=1.5')
        .to(kind('joint'), { opacity: 1, duration: 0.12, ease: 'none' }, '>');

      show.current = gsap.timeline()
        .set(kind('spin'), { opacity: 1 })
        .from(select('[data-ride]'), { xPercent: 115, duration: 1.7, ease: 'power3.out' }, 0)
        .to(kind('spin'), { rotation: -1080, duration: 1.7, ease: 'power3.out' }, 0)
        .to(kind('spin'), { opacity: 0, duration: 0.4, ease: 'none' }, 1.2)
        .set(kind('spin'), { rotation: 0 })
        .add(loop.paused(false), '+=0.5');

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: ({ isActive }) => { state.current.onScreen = isActive; update(); },
      });
      return () => { show.current = null; };
    });
  }, { scope: root });

  const toggle = () => {
    state.current.paused = !paused;
    setPaused(!paused);
    update();
  };

  return (
    <div ref={root} className="relative">
      <div
        role="img"
        aria-label={`Elesco G Classic electric scooter taken apart, showing its ${NAMES.map(({ name }) => name.toLowerCase()).join(', ')}`}
        className="relative w-full"
        style={{ aspectRatio: `${STAGE.width} / ${STAGE.height}` }}
      >
        <div data-ride className="absolute inset-0">
          <div data-rig className="absolute inset-0">
            <span className="absolute h-[7%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.85),rgba(0,0,0,0.4)_60%,transparent)] shadow-[0_0_60px_8px_rgba(25,255,102,0.2)]" style={{ left: across(-60), width: percent((1130 / STAGE.width) * 100), top: down(700) }} />
            {PARTS.map(({ at, kind }) => (
              <div key={at.join()} data-part data-kind={kind} className={`absolute bg-no-repeat will-change-transform ${kind === 'spin' || kind === 'battery' ? 'opacity-0' : ''}`} style={partStyle(at)} />
            ))}
            <svg viewBox={`${STAGE.left} ${STAGE.top} ${STAGE.width} ${STAGE.height}`} className="absolute inset-0 size-full overflow-visible">
              {NAMES.map(({ name, label, spot }) => (
                <g key={name} data-line className="opacity-0">
                  <line x1={label[0]} y1={label[1]} x2={spot[0]} y2={spot[1]} stroke="#19FF66" strokeOpacity="0.7" strokeWidth="3" />
                  <circle cx={spot[0]} cy={spot[1]} r="9" fill="#19FF66" stroke="#050805" strokeWidth="4" />
                </g>
              ))}
            </svg>
            {NAMES.map(({ name, label }) => (
              <span key={name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: across(label[0]), top: down(label[1]) }}>
                <span data-name className="block whitespace-nowrap rounded-full border border-solid border-[#19FF66]/40 bg-[#09150D] px-2 py-0.5 text-[11px] font-bold leading-[1.5] text-[#19FF66] opacity-0 sm:px-3.5 sm:py-1.5 sm:text-[15px] sm:leading-tight">{name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex min-h-11 items-center justify-between gap-4 text-[15px] text-neutral-300">
        <span>G Classic. Battery drawn for illustration.</span>
        <button type="button" onClick={toggle} className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-solid border-[#19FF66]/60 bg-transparent px-4 text-[15px] font-bold text-[#19FF66] transition-colors hover:bg-[#19FF66] hover:text-black focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white motion-reduce:hidden">
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          {paused ? 'Play' : 'Pause'}<span className="sr-only"> the scooter animation</span>
        </button>
      </div>
    </div>
  );
}
