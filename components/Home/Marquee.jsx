import { Asterisk } from "lucide-react";

const LINES = [
  "Ride Green – The Future Is Here",
  "Transform Your Ride: Fast, Clean, And Electric",
];

// One half has to be wider than the screen, so the lines are repeated inside it.
const HALF = [...LINES, ...LINES];

/** A line of large text that runs across the page without a gap and fades out at both edges. */
export default function Marquee() {
  return (
    <section aria-label="Elesco in short" className="bg-[#1C1C1C] text-white">
      <p className="sr-only">{LINES.join(". ")}</p>

      <div
        aria-hidden="true"
        className="group flex select-none overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_70%,transparent)] lg:py-6"
      >
        {/* Two equal halves: when the first has left the screen, the second is exactly in its place. */}
        {[0, 1].map((half) => (
          <div
            key={half}
            className="flex shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          >
            {HALF.map((line, i) => (
              <span key={i} className="flex shrink-0 items-center whitespace-nowrap text-[30px] font-bold leading-[1.3] tracking-[-0.02em] sm:text-[42px] lg:text-[55px]">
                {line}
                <Asterisk strokeWidth={3} className="mx-6 size-5 text-[#20C65A] sm:mx-9 sm:size-7 lg:mx-[46px] lg:size-8" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
