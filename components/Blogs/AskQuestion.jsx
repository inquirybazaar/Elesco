'use client';

import { useState } from 'react';

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-black';

/** The reader types a question and it opens in WhatsApp, ready to send. */
export default function AskQuestion({ whatsappNumber = '919910426104' }) {
  const [question, setQuestion] = useState('');

  const ask = (event) => {
    event.preventDefault();
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello Elesco, I have a question: ${question.trim()}`)}`, '_blank', 'noopener');
  };

  return (
    <section aria-labelledby="ask-title" className="bg-[#8DC63F] text-black">
      <div className="mx-auto grid max-w-[1280px] items-center gap-x-14 gap-y-7 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20">
        <h2 id="ask-title" className="m-0 text-balance text-[clamp(36px,5vw,66px)] font-extrabold leading-[1.02] tracking-[-0.045em] [font-stretch:108%]">Still have a question?</h2>
        <form onSubmit={ask}>
          <label htmlFor="blog-question" className="block text-lg font-bold">Ask us and we will reply on WhatsApp</label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input id="blog-question" required pattern=".*\S.*" maxLength={300} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="How far can I go on one charge?" className={`h-14 w-full min-w-0 shrink-0 rounded-full sm:w-auto sm:flex-1 sm:shrink border-0 bg-black px-6 text-base text-white placeholder:text-neutral-400 sm:text-lg ${FOCUS}`} />
            <button type="submit" className={`h-14 cursor-pointer rounded-full border-2 border-solid border-black bg-transparent px-8 text-base font-bold text-black transition-colors hover:bg-black hover:text-[#8DC63F] ${FOCUS}`}>Ask us</button>
          </div>
        </form>
      </div>
    </section>
  );
}
