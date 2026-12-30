import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { PICTURES, TONES } from './blogs';

const EASE = 'transition-transform duration-500 ease-out motion-reduce:transition-none';
const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white';

/** Articles on another site open in a new tab. Pages of this site open here. */
const linkTo = (href) => (href.startsWith('http') ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href });

function Cover({ word, picture, tone, eager, className = '' }) {
  const image = PICTURES[picture];
  return (
    <span aria-hidden="true" className={`@container relative block overflow-hidden ${TONES[tone]} ${className}`}>
      <span
        className={`absolute inset-x-0 top-[5%] block text-center font-extrabold leading-none tracking-[-0.06em] [font-stretch:106%] ${EASE} group-hover:-translate-x-[3%]`}
        style={{ fontSize: `${Math.min(41, 142 / word.length)}cqw` }}
      >
        {word}
      </span>
      <span className="absolute inset-x-[10%] bottom-[4%] h-[8%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.5),transparent)]" />
      <Image
        unoptimized
        src={image.src}
        alt=""
        width={image.width}
        height={image.height}
        sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 600px"
        loading={eager ? 'eager' : 'lazy'}
        className={`absolute inset-x-[9%] bottom-[7%] h-[66%] w-[82%] object-contain object-bottom ${EASE} group-hover:-translate-x-[4%] group-hover:scale-[1.05]`}
      />
    </span>
  );
}

function Details({ topic, minutes, className = '' }) {
  return (
    <span className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] ${className}`}>
      <strong className="font-bold">{topic}</strong>
      <span>{minutes} min read</span>
    </span>
  );
}

const newTab = (href) => href.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>;

/** The newest article, across the full width. */
export function FeaturedBlog({ blog }) {
  return (
    <a {...linkTo(blog.href)} className={`group grid overflow-hidden rounded-[28px] bg-[#8DC63F] text-black no-underline lg:grid-cols-[1.15fr_1fr] ${FOCUS}`}>
      <Cover {...blog} eager className="m-3 aspect-[4/3] rounded-[20px] lg:mr-0 lg:aspect-auto lg:min-h-[480px]" />
      <span className="flex flex-col p-6 pt-3 sm:p-8 lg:p-11">
        <span className="self-start rounded-full bg-black px-4 py-1.5 text-[15px] font-bold text-[#8DC63F]">Newest</span>
        <span role="heading" aria-level={2} className="mt-5 block text-balance text-[clamp(28px,3.3vw,46px)] font-extrabold leading-[1.06] tracking-[-0.035em] [font-stretch:106%]">{blog.title}{newTab(blog.href)}</span>
        <span className="mt-4 block max-w-[46ch] text-lg leading-relaxed">{blog.text}</span>
        <span className="mt-8 flex flex-wrap items-center justify-between gap-5 lg:mt-auto lg:pt-8">
          <Details {...blog} />
          <span className="inline-flex min-h-13 items-center gap-4 rounded-full bg-black py-1.5 pl-6 pr-1.5 text-base font-bold text-white">
            Read the guide
            <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-[#8DC63F] text-black"><ArrowUpRight size={20} className={`${EASE} group-hover:rotate-45`} /></span>
          </span>
        </span>
      </span>
    </a>
  );
}

export default function BlogCard({ blog }) {
  return (
    <a {...linkTo(blog.href)} className={`group flex h-full flex-col rounded-[28px] bg-[#161a14] p-3 text-white no-underline transition-colors duration-300 hover:bg-[#263019] ${FOCUS}`}>
      <Cover {...blog} className="aspect-[4/3] rounded-[20px]" />
      <span className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <Details {...blog} className="text-neutral-300 [&>strong]:text-[#8DC63F]" />
        <span role="heading" aria-level={3} className="mt-2.5 block text-balance text-[23px] font-bold leading-[1.18] tracking-[-0.02em]">{blog.title}{newTab(blog.href)}</span>
        <span className="mt-2.5 block text-base leading-relaxed text-neutral-300">{blog.text}</span>
        <span aria-hidden="true" className="mt-auto flex items-center gap-2 pt-5 text-base font-bold text-[#8DC63F]">
          Read article <ArrowUpRight size={19} className={`${EASE} group-hover:rotate-45`} />
        </span>
      </span>
    </a>
  );
}
