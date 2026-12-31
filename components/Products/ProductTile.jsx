import Image from 'next/image';
import { ON_DARK } from './ProductView';
import { groupName, priceText } from './products';
import Link from 'next/link';

const isScooter = (name) => !name.startsWith('E-');

/** One model: photo, name, price and two actions. The whole tile opens the details. */
export default function ProductTile({ product, onOpen, whatsappNumber }) {
  const { name, short, group, price, src, width, height, noPhoto } = product;
  const message = `Hello Elesco, please send me the price of the ${name}.`;

  return (
    <article className="group relative flex h-full flex-col rounded-[28px] border border-solid border-[#19FF66]/15 bg-[linear-gradient(145deg,#14241A_0%,#0D1710_100%)] p-3 text-white transition-[border-color,box-shadow] duration-300 hover:border-[#19FF66]/50 hover:shadow-[0_16px_50px_-24px_rgba(25,255,102,0.5)]">
      <div className="relative h-[240px] overflow-hidden rounded-[20px] bg-[#07100A] sm:h-[250px]">
        <span aria-hidden="true" className="absolute left-1/2 top-[58%] aspect-square w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(25,255,102,0.5),rgba(98,232,36,0.16)_58%,transparent)] transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none" />
        {noPhoto && !isScooter(name) ? (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center pb-6 text-[76px] font-extrabold tracking-[-0.05em] text-[#19FF66]/30 [font-stretch:112%]">{name.split(' ').at(-1)}</span>
        ) : (
          <Image
            unoptimized
            src={src}
            alt={noPhoto ? '' : `Elesco ${name}`}
            width={width}
            height={height}
            sizes="(max-width: 639px) 90vw, 340px"
            className={`absolute inset-x-0 bottom-4 mx-auto h-[82%] w-[84%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:-translate-x-2 motion-reduce:transition-none ${noPhoto ? 'opacity-20 brightness-0 invert' : ''}`}
          />
        )}
        <span className="absolute right-3 top-3 rounded-full border border-solid border-[#19FF66]/30 bg-[#050805] px-3.5 py-1 text-sm font-semibold text-[#19FF66]">{groupName(group)}</span>
        {noPhoto && <span className="absolute bottom-3 left-3 rounded-full border border-solid border-white/15 bg-[#050805] px-3 py-1 text-[13px]">Photo coming soon</span>}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <h3 className="m-0 text-2xl font-bold leading-tight tracking-[-0.02em] [font-stretch:106%]">{name}</h3>
        <div className="mb-4 mt-1 flex items-baseline justify-between gap-3">
          <p className="m-0 text-[15px] text-neutral-300">{short}</p>
          {price && <p className="m-0 text-xl font-bold tabular-nums">{priceText(price)}</p>}
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2">
          <Link href="/products/Classic"  aria-label={`Details of the ${name}`}  className={`min-h-12 cursor-pointer inline-flex items-center justify-center rounded-full border-2 border-solid border-[#19FF66]/30 bg-transparent px-2 text-base font-bold text-white transition-colors after:absolute after:inset-0 after:rounded-[28px] group-hover:border-[#19FF66] ${ON_DARK}`}>
            Details
          </Link>
          <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" aria-label={`${price ? 'Book' : 'Get the price of'} the ${name} on WhatsApp`} className={`relative z-[1] flex min-h-12 items-center justify-center rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#19FF66_100%)] px-2 text-base font-bold text-black no-underline transition-[filter] hover:brightness-110 ${ON_DARK}`}>
            {price ? 'Book now' : 'Get price'}
          </a>
        </div>
      </div>
    </article>
  );
}
