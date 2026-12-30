"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { Archivo } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

// `hint` is what the scooter says, and the placeholder of the message box.
const ENQUIRY_TYPES = [
  { label: "Buy a scooter", value: "Electric scooter enquiry", hint: "Which model caught your eye?" },
  { label: "Test ride", value: "Book a test ride", hint: "Tell us your city and a day that suits you." },
  { label: "Dealership", value: "Dealership enquiry", hint: "Which city would you like to open in?" },
  { label: "Service", value: "Service and support", hint: "Which model is it, and what went wrong?" },
  { label: "Other", value: "Other enquiry", hint: "Ask us anything." },
];

const REQUIRED = ["name", "phone", "enquiryType", "message"];

const OFFICE_ADDRESS =
  "Khasra No. 85, Near Ganga International School, Opposite Khajan Singh Dharam Kanta, Hiran Kudna, Mundka, New Delhi – 110041, India.";

const INPUT_STYLE =
  "mt-1.5 w-full rounded-xl border border-[#424742] bg-[#0B0D0B] caret-[#8DC63F] px-4 py-3 text-base text-white outline-none placeholder:text-neutral-400 transition-colors hover:border-[#646D60] focus:border-[#8DC63F] focus:ring-4 focus:ring-[#8DC63F]/10 disabled:opacity-60";

const FOCUS =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#8DC63F]";

// Hidden until GSAP brings it in, so nothing flashes first. Visible without scripts or with reduced motion.
const ENTERS = "motion-safe:[@media(scripting:enabled)]:invisible";

export default function ContactHero({
  imageSrc = "/scooter-running.webp",
  phone = "+919910426104",
  phoneDisplay = "+91 99104 26104",
  email = "sales.elesco@gmail.com",
  submitEndpoint = "",
}) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [type, setType] = useState("");
  const [filled, setFilled] = useState([]);
  const [trips, setTrips] = useState(0);
  const root = useRef(null);
  const scooter = useRef(null);
  const bubble = useRef(null);

  const ready = filled.length === REQUIRED.length;
  const hint =
    ENQUIRY_TYPES.find((item) => item.value === type)?.hint ||
    "Hello! How can we help?";

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        // The heading rises, the stage opens and the scooter rides in from behind the form.
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .set("[data-enter]", { visibility: "visible" })
          .from("[data-line]", { yPercent: 115, duration: 0.8, stagger: 0.1 })
          .from("[data-fade]", { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, 0.25)
          .from("[data-stage]", { scale: 0.94, autoAlpha: 0, duration: 0.7 }, 0.2)
          .from("[data-form]", { y: 48, autoAlpha: 0, duration: 0.8 }, 0.2)
          .from("[data-field]", { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.06 }, 0.45)
          .from("[data-sun]", { scale: 0, duration: 0.9, ease: "back.out(1.4)" }, 0.45)
          .from(scooter.current, { xPercent: 160, duration: 1.3 }, 0.5)
          // It dips on the front wheel as it brakes, then settles.
          .to(scooter.current, { rotation: -2.5, duration: 0.25, ease: "power2.out" }, 1.25)
          .to(scooter.current, { rotation: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" }, 1.5)
          .from(bubble.current, { scale: 0, duration: 0.5, ease: "back.out(2)" }, 1.55);

        gsap.from("[data-card]", {
          y: 44,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-cards]", start: "top 92%", once: true },
        });
      });

      // The stage has a little depth when a mouse moves over it.
      media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
        const stage = root.current.querySelector("[data-stage]");
        const layers = [
          ["[data-sun]", -22],
          ["[data-depth]", 12],
        ].map(([target, distance]) => ({
          distance,
          x: gsap.quickTo(target, "x", { duration: 0.7, ease: "power3.out" }),
        }));
        const lean = (event) => {
          const box = stage.getBoundingClientRect();
          const amount = (event.clientX - box.left) / box.width - 0.5;
          layers.forEach(({ x, distance }) => x(amount * distance));
        };
        const rest = () => layers.forEach(({ x }) => x(0));
        stage.addEventListener("pointermove", lean);
        stage.addEventListener("pointerleave", rest);
        return () => {
          stage.removeEventListener("pointermove", lean);
          stage.removeEventListener("pointerleave", rest);
        };
      });
    },
    { scope: root }
  );

  // The bubble pops each time the scooter has something new to say.
  useGSAP(
    () => {
      if (!type || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        bubble.current,
        { scale: 0.7 },
        { scale: 1, duration: 0.5, ease: "back.out(2.5)", overwrite: true }
      );
    },
    { dependencies: [type], scope: root }
  );

  // The scooter leaves with the enquiry, then comes back for the next one.
  useGSAP(
    () => {
      if (!trips || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.killTweensOf(scooter.current);
      gsap
        .timeline()
        .to(scooter.current, { xPercent: -170, rotation: 2, duration: 0.8, ease: "power2.in" })
        .set(scooter.current, { xPercent: 170, rotation: 0 })
        .to(scooter.current, { xPercent: 0, duration: 1.1, ease: "power3.out" }, "+=0.3");
    },
    { dependencies: [trips], scope: root }
  );

  function updateProgress(event) {
    const fields = new FormData(event.currentTarget);
    setFilled(REQUIRED.filter((key) => String(fields.get(key) || "").trim()));
    setStatus(null);
  }

  const whatsappNumber = phone.replace(/\D/g, "");

  const contactCards = [
    {
      title: "Email us",
      text: email,
      icon: Mail,
      href: `mailto:${email}`,
    },
    {
      title: "Call us",
      text: phoneDisplay,
      icon: Phone,
      href: `tel:${phone}`,
    },
    {
      title: "Our location",
      text: "Mundka, New Delhi 110041",
      icon: MapPin,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        OFFICE_ADDRESS
      )}`,
      external: true,
    },
  ];

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = {
      name: String(fields.get("name") || "").trim(),
      phone: String(fields.get("phone") || "").trim(),
      email: String(fields.get("email") || "").trim(),
      enquiryType: String(fields.get("enquiryType") || "").trim(),
      message: String(fields.get("message") || "").trim(),
    };

    setStatus(null);

    if (!payload.name || !payload.enquiryType || !payload.message) {
      setStatus({ type: "error", text: "Please complete the required fields." });
      return;
    }

    const digits = payload.phone.replace(/\D/g, "");

    if (digits.length < 10 || digits.length > 15) {
      setStatus({ type: "error", text: "Please enter a valid phone number." });
      form.elements.phone.focus();
      return;
    }

    // When no backend is configured, the form opens a pre-filled
    // WhatsApp enquiry. The visitor still has to press Send in WhatsApp.
    if (!submitEndpoint) {
      const message = [
        "Hello Elesco, I would like to make an enquiry.",
        "",
        `Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        payload.email ? `Email: ${payload.email}` : "",
        `Enquiry type: ${payload.enquiryType}`,
        `Message: ${payload.message}`,
      ]
        .filter(Boolean)
        .join("\n");

      const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      const tab = window.open(link, "_blank");

      // If the browser blocks the new tab, open WhatsApp in this one.
      if (!tab) {
        window.location.assign(link);
        return;
      }

      tab.opener = null;
      setStatus({
        type: "success",
        text: "Your enquiry is ready in WhatsApp. Press Send there to finish.",
      });
      setTrips((count) => count + 1);
      return;
    }

    // Supply your existing enquiry API endpoint to enable direct submission.
    setLoading(true);

    try {
      const response = await fetch(submitEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Submission failed.");
      }

      setStatus({
        type: "success",
        text: "Thank you! Your enquiry has been submitted.",
      });

      form.reset();
      setType("");
      setFilled([]);
      setTrips((count) => count + 1);
    } catch {
      setStatus({
        type: "error",
        text: "We couldn't submit your enquiry. Please try again or call our team.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      ref={root}
      id="contact-hero"
      aria-labelledby={`${id}-title`}
      className={`${archivo.className} overflow-x-clip bg-[#1b1b1b] py-10 leading-normal text-white [color-scheme:dark] lg:py-14`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: heading and the scooter's stage */}
          <div className="flex min-w-0 flex-col">
            <h1
              id={`${id}-title`}
              data-enter
              className={`m-0 text-[clamp(42px,5.6vw,76px)] font-extrabold leading-[1.02] tracking-[-0.045em] [font-stretch:108%] ${ENTERS}`}
            >
              <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <span data-line className="block">Get in touch</span>
              </span>{" "}
              <span className="block overflow-hidden pb-[0.14em]">
                <span data-line className="block">
                  with <span className="text-[#8DC63F]">Elesco</span>
                </span>
              </span>
            </h1>

            <p
              data-enter
              data-fade
              className={`mb-0 mt-3 max-w-[450px] text-pretty text-lg leading-relaxed text-neutral-300 ${ENTERS}`}
            >
              Have questions about our electric scooters, dealership
              opportunities or after-sales support? Our team is here to help.
            </p>

            <div
              data-enter
              data-stage
              className={`relative mt-8 h-[320px] overflow-hidden rounded-[28px] border border-[#2A3424] bg-[radial-gradient(ellipse_at_50%_85%,#344823,#111610_65%,#0B0D0B)] sm:h-[400px] lg:h-auto lg:min-h-[380px] lg:flex-1 ${ENTERS}`}
            >
              <div
                data-sun
                aria-hidden="true"
                className="absolute bottom-[-12%] left-1/2 -ml-[41%] aspect-square w-[82%] rounded-full border border-[#8DC63F]/25 shadow-[0_0_0_34px_rgba(141,198,63,0.035),0_0_0_68px_rgba(141,198,63,0.025)]"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-14 bg-black">
                <div className="absolute inset-x-0 top-1/2 h-1 bg-[repeating-linear-gradient(90deg,#8DC63F_0_36px,transparent_36px_72px)]" />
              </div>

              <div data-depth className="absolute inset-x-0 bottom-7 flex justify-center">
                <div
                  ref={scooter}
                  className="relative w-[70%] max-w-[420px] origin-[20%_100%]"
                >
                  <Image
                    unoptimized
                    src={imageSrc}
                    alt="White and orange Elesco electric scooter"
                    width={1025}
                    height={752}
                    sizes="(max-width: 1023px) 70vw, 420px"
                    loading="eager"
                    className="block h-auto w-full"
                  />
                </div>
              </div>

              <p
                ref={bubble}
                className="absolute right-4 top-4 m-0 max-w-[250px] origin-bottom-left rounded-2xl rounded-bl-none bg-[#8DC63F] text-black px-4 py-3 text-base font-bold leading-snug sm:right-6 sm:top-6"
              >
                {hint}
              </p>
            </div>
          </div>

          {/* Right: enquiry form */}
          <div
            data-enter
            data-form
            className={`min-w-0 self-start rounded-[28px] border border-[#303630] bg-[#131513] p-5 shadow-[inset_0_1px_0_rgba(141,198,63,0.08)] sm:p-7 lg:p-8 ${ENTERS}`}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="m-0 text-[28px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[34px]">
                Send us an enquiry
              </h2>

              {/* Charges by one bar for each required answer. */}
              <div className="shrink-0 pt-1.5">
                <div aria-hidden="true" className="flex items-center gap-0.5">
                  <div className="flex gap-1 rounded-lg border-2 border-solid border-[#899384] p-1">
                    {REQUIRED.map((key, index) => (
                      <span
                        key={key}
                        className={`h-4 w-2.5 rounded-[3px] transition-colors duration-300 ${
                          index < filled.length ? "bg-[#8DC63F]" : "bg-[#353B34]"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="h-3 w-1 rounded-r-full bg-[#899384]" />
                </div>
                <span className="sr-only">
                  {filled.length} of {REQUIRED.length} required answers filled
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} onChange={updateProgress} className="mt-6 flex flex-col gap-5">
              <fieldset data-field disabled={loading} className="m-0 min-w-0 border-0 p-0">
                <legend className="p-0 text-[15px] font-semibold">What is it about?</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ENQUIRY_TYPES.map((item) => (
                    <label key={item.value} className="relative">
                      <input
                        type="radio"
                        name="enquiryType"
                        value={item.value}
                        required
                        checked={type === item.value}
                        onChange={() => setType(item.value)}
                        className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0"
                      />
                      <span className="flex min-h-11 items-center rounded-full border border-[#414641] bg-[#202420] text-neutral-200 px-3.5 text-[15px] font-semibold transition-colors peer-checked:border-[#8DC63F] peer-checked:bg-[#8DC63F] peer-checked:text-black peer-hover:border-[#8DC63F] peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#8DC63F]">
                        {item.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div data-field className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label htmlFor={`${id}-name`} className="text-[15px] font-semibold">
                    Full name
                  </label>
                  <input
                    id={`${id}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    disabled={loading}
                    className={INPUT_STYLE}
                  />
                </div>

                <div>
                  <label htmlFor={`${id}-phone`} className="text-[15px] font-semibold">
                    Phone number
                  </label>
                  <input
                    id={`${id}-phone`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    maxLength={20}
                    disabled={loading}
                    className={INPUT_STYLE}
                  />
                </div>
              </div>

              <div data-field>
                <label htmlFor={`${id}-email`} className="text-[15px] font-semibold">
                  Email address{" "}
                  <span className="font-normal text-neutral-400">(optional)</span>
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={150}
                  disabled={loading}
                  className={INPUT_STYLE}
                />
              </div>

              <div data-field>
                <label htmlFor={`${id}-message`} className="text-[15px] font-semibold">
                  Your message
                </label>
                <textarea
                  id={`${id}-message`}
                  name="message"
                  rows={3}
                  placeholder={type ? hint : "How can we help?"}
                  required
                  maxLength={2000}
                  disabled={loading}
                  className={`${INPUT_STYLE} block min-h-[104px] resize-y`}
                />
              </div>

              {status && (
                <p
                  role={status.type === "error" ? "alert" : "status"}
                  className={`m-0 rounded-xl px-4 py-3 text-[15px] font-medium ${
                    status.type === "error"
                      ? "bg-[#351C1C] text-red-200"
                      : "bg-[#203117] text-[#B8E689]"
                  }`}
                >
                  {status.text}
                </p>
              )}

              <div data-field>
                <button
                  type="submit"
                  disabled={loading}
                  className={`group flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-full border-0 py-1.5 pl-6 pr-1.5 text-base font-bold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 sm:text-lg ${
                    ready
                      ? "bg-[#8DC63F] text-black hover:brightness-110"
                      : "bg-[#272D24] text-white ring-1 ring-inset ring-[#8DC63F]/40 hover:bg-[#334329]"
                  } ${FOCUS}`}
                >
                  {loading
                    ? "Sending enquiry..."
                    : submitEndpoint
                      ? "Send enquiry"
                      : "Send enquiry via WhatsApp"}
                  <span
                    aria-hidden="true"
                    className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      ready ? "bg-black text-[#8DC63F]" : "bg-[#8DC63F] text-black"
                    }`}
                  >
                    <ArrowRight
                      size={20}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Contact methods */}
        <div data-cards className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-3 lg:mt-12">
          {contactCards.map((card) => {
            const Icon = card.icon;

            return (
              <div key={card.title} data-card className="min-w-0">
                <a
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className={`group flex h-full items-center gap-4 rounded-[24px] border border-[#303630] bg-[#131513] p-4 text-white no-underline transition-colors duration-300 hover:border-[#8DC63F]/60 hover:bg-[#192215] sm:p-5 ${FOCUS}`}
                >
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#8DC63F] text-black lg:size-14"
                  >
                    <Icon size={24} strokeWidth={2} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-extrabold leading-tight lg:text-xl">
                      {card.title}
                    </span>
                    <span className="mt-1 block break-words text-[15px] leading-snug text-neutral-300">
                      {card.text}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={22}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#8DC63F] motion-reduce:transition-none md:max-lg:hidden"
                  />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
