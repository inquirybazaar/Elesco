"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo } from "next/font/google";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { FaInstagram, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

const FAQS = [
  {
    question: "What is the range of an Elesco electric scooter?",
    answer:
      "Range varies by model, riding conditions and battery capacity. Contact our team to find a scooter that suits your daily travel needs.",
  },
  {
    question: "How long does it take to charge the battery?",
    answer:
      "Charging time depends on the scooter model, battery capacity and charger. Please check the specifications of your preferred model.",
  },
  {
    question: "Do I need a licence to ride an electric scooter?",
    answer:
      "Licence requirements depend on the classification of the scooter and applicable regulations. Confirm the requirements for your selected model before riding.",
  },
  {
    question: "What is the battery warranty?",
    answer:
      "Battery warranty coverage varies by model. Our team can share the warranty period, coverage and terms for your preferred scooter.",
  },
  {
    question: "Where can I book a test ride?",
    answer:
      "Get in touch with our team to check test ride availability and find a nearby Elesco dealership.",
  },
  {
    question: "Do I need a licence to ride an electric scooter?",
    answer:
      "Licence requirements depend on the classification of the scooter and applicable regulations. Confirm the requirements for your selected model before riding.",
  },
];

export default function FAQSection({
  imageSrc = "/faq.png",
  contactHref = "/contact",
  instagramHref = "https://www.instagram.com/YOUR_HANDLE/",
  linkedinHref = "https://www.linkedin.com/company/YOUR_COMPANY/",
  whatsappHref = "https://wa.me/919910426104",
  faqs = FAQS,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const id = useId();

  const socialLinks = [
    { label: "Elesco Instagram", href: instagramHref, icon: FaInstagram },
    { label: "Elesco WhatsApp", href: whatsappHref, icon: FaWhatsapp },
    { label: "Elesco LinkedIn", href: linkedinHref, icon: FaLinkedinIn },
  ];

  return (
    <section
      id="faq"
      aria-labelledby={`${id}-heading`}
      className={`${archivo.className} bg-[#090B09] py-14 text-white md:py-16 lg:py-20`}
    >
      <div className="mx-auto grid max-w-[1280px] gap-x-10 gap-y-8 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:grid-rows-[auto_1fr] lg:items-start lg:px-12">
        {/* Heading: left column */}
        <h2
          id={`${id}-heading`}
          className="m-0 text-[clamp(36px,4.4vw,56px)] font-extrabold leading-[1.02] tracking-[-0.04em] lg:col-start-1 lg:row-start-1"
        >
          Frequently asked
          <span className="block text-[#8DC63F]">questions</span>
        </h2>

        {/* FAQ accordion: right column */}
        <div className="flex min-w-0 flex-col gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-4">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;
            const triggerId = `${id}-question-${index}`;
            const panelId = `${id}-answer-${index}`;

            return (
              <article
                key={triggerId}
                className={`relative overflow-hidden rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${
                  isOpen
                    ? "border-[#8DC63F]/50 bg-[#172313] shadow-[0_16px_45px_-24px_rgba(141,198,63,0.22)]"
                    : "border-[#2B322B] bg-[#151915] hover:border-[#8DC63F]/50 hover:bg-[#1B211B]"
                }`}
              >
                {/* Thin active accent */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-[#8DC63F] transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                />

                <h3 className="m-0">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setActiveIndex((previous) =>
                        previous === index ? null : index
                      )
                    }
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left text-base font-bold leading-snug outline-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#8DC63F] md:px-6 md:py-6 md:text-[19px] ${
                      isOpen ? "text-[#8DC63F]" : "text-white"
                    }`}
                  >
                    <span>{item.question}</span>

                    <span
                      aria-hidden="true"
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 md:size-9 ${
                        isOpen
                          ? "border-[#8DC63F] bg-[#8DC63F] text-black"
                          : "border-[#343D34] bg-[#262D26] text-[#8DC63F] group-hover:border-[#8DC63F]/60"
                      }`}
                    >
                      {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="m-0 px-5 pb-6 text-[15px] leading-[1.75] text-neutral-300 md:px-6 md:pb-7 md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Scooter image and contact card: left column */}
        <div className="flex min-w-0 flex-col gap-5 lg:col-start-1 lg:row-start-2">
          {/* Subtle green lighting behind the scooter group */}
          <div className="relative isolate flex justify-center px-2 py-2 sm:px-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 65%, rgba(141,198,63,0.17), transparent 70%)",
              }}
            />

            <Image
              unoptimized
              src={imageSrc}
              alt="Group of electric scooters with a white and orange Elesco scooter in the center"
              width={1862}
              height={845}
              sizes="(max-width: 1023px) 85vw, 460px"
              className="relative h-auto w-[90%] max-w-[460px] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
            />
          </div>

          {/* Dark support and social card */}
          <div className="relative isolate overflow-hidden rounded-2xl border border-[#34452D] bg-[#151C13] p-6 shadow-[0_16px_45px_-30px_rgba(141,198,63,0.28)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse at 100% 0%, rgba(141,198,63,0.10), transparent 55%)",
              }}
            />

            <h3 className="m-0 text-[28px] font-extrabold leading-tight tracking-[-0.025em] md:text-[32px]">
              Still have <span className="text-[#8DC63F]">questions?</span>
            </h3>

            {/* Action buttons */}
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={contactHref}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#8DC63F] px-5 py-3 font-bold text-black no-underline transition-colors hover:bg-[#A3DC56] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8DC63F]"
              >
                Contact us
                <ArrowRight size={19} aria-hidden="true" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#8DC63F]/60 bg-transparent px-5 py-3 font-semibold text-[#8DC63F] no-underline transition-colors hover:border-[#8DC63F] hover:bg-[#8DC63F] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8DC63F]"
              >
                <FaWhatsapp size={21} aria-hidden="true" />
                Chat with us
              </a>
            </div>

            {/* Social media */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#34452D] pt-4">
              <div>
                <h4 className="m-0 text-base font-bold text-white">
                  Stay connected
                </h4>

                <p className="mb-0 mt-1 text-sm text-neutral-400">
                  Follow us for new launches and updates.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {socialLinks.map(({ label, href, icon: SocialIcon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-11 items-center justify-center rounded-full border border-[#34452D] bg-[#252D22] text-[#8DC63F] transition-[background-color,color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-[#8DC63F] hover:bg-[#8DC63F] hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8DC63F] motion-reduce:transform-none"
                  >
                    <SocialIcon size={20} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
