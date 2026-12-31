"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard } from "swiper/modules";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Gauge,
  Route,
  Heart,
  Eye,
  X,
  Zap,
} from "lucide-react";

import "swiper/css";

// ==========================================
// PRODUCT DATA
// ==========================================

const products = [
  {
    id: "eroyal",
    name: "Eroyal",
    category: "Electric Scooter",
    image: "/scooters/eroyal.webp",
    href: "/products/eroyal",
    specs: ["50 Km", "80 Km", "8 Hrs"],
  },
  {
    id: "broch",
    name: "Broch",
    category: "Electric Scooter",
    image: "/scooters/broch.webp",
    href: "/products/eroyal-pro",
    specs: ["50 Km", "80 Km", "8 Hrs"],
  },

  {
    id: "g-classic",
    name: "G Classic",
    category: "Electric Scooter",
    image: "/scooter-running.webp",
    href: "/products/g-classic",
    specs: ["50 Km", "80 Km", "8 Hrs"],
  },
  {
    id: "thunder-pro",
    name: "Thunder Pro",
    category: "Electric Scooter",
    image: "/scooters/thunder-pro.webp",
    href: "/products/thunder-pro",
    specs: ["50 Km", "80 Km", "8 Hrs"],
  },
];

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

// ==========================================
// WHATSAPP ICON
// ==========================================

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.391-1.475-.884-.788-1.48-1.761-1.654-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.86 9.86 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374A9.86 9.86 0 0 1 2.16 11.89c.002-5.45 4.437-9.884 9.892-9.884a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.894 6.996c-.003 5.45-4.437 9.884-9.886 9.884M20.52 3.45A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.89a11.86 11.86 0 0 0 1.588 5.946L.057 24l6.304-1.654a11.88 11.88 0 0 0 5.684 1.448h.005c6.553 0 11.888-5.333 11.891-11.89a11.82 11.82 0 0 0-3.42-8.454Z" />
    </svg>
  );
}

// ==========================================
// PRODUCT SPECIFICATIONS
// ==========================================

function ProductSpecs({ specs }) {
  const features = [
    {
      label: "Top Speed",
      value: specs[0],
      icon: Gauge,
    },
    {
      label: "Range",
      value: specs[1],
      icon: Route,
    },
    {
      label: "Battery",
      value: specs[2],
      icon: BatteryCharging,
    },
  ];

  return (
    <div className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-2">
      {features.map(({ label, value, icon: Icon }) => (
        <div
          key={label}
          className="flex flex-col items-center justify-center gap-1.5 px-1 text-center"
        >
          <Icon
            size={27}
            strokeWidth={1.6}
            className="mb-0 text-[#8DC63F]"
          />

          <span className="text-[12px] font-medium text-white/50 sm:text-[13px]">
            {label}
          </span>

          <span className="text-[13px] font-bold text-white sm:text-[15px]">
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ==========================================
// PRODUCT BUTTONS
// ==========================================

function ProductButtons({ product }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Elesco, I am interested in the ${product.name} electric scooter. Please share its price and complete details.`
  )}`;

  return (
    <div className="mt-6 flex items-center gap-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#8DC63F]/50 text-[13px] font-semibold text-[#8DC63F] transition-all duration-300 hover:border-[#8DC63F] hover:bg-[#8DC63F] hover:text-black sm:text-sm"
      >
        <WhatsAppIcon className="h-[18px] w-[18px]" />
        WhatsApp
      </a>

      <Link
        href={product.href}
        className="group/btn inline-flex h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#8DC63F] text-[13px] font-semibold text-black transition-all duration-300 hover:bg-white sm:text-sm"
      >
        View Details

        <ArrowUpRight
          size={18}
          className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      </Link>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function ProductSlider() {
  const swiperRef = useRef(null);
  const dialogRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Wishlist
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Quick View
  const openQuickView = (product) => {
    setSelectedProduct(product);
    swiperRef.current?.autoplay?.stop();
    dialogRef.current?.showModal();
  };

  const closeQuickView = () => {
    dialogRef.current?.close();
  };

  // Prevent background scrolling
  useEffect(() => {
    if (!selectedProduct) return;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedProduct]);

  return (
    <section
      aria-labelledby="elesco-products-heading"
      className="relative overflow-hidden bg-[#171717] py-14 text-white md:py-20 lg:py-24"
    >
      {/* Background Glow */}

      <div className="pointer-events-none absolute left-1/2 top-0 h-[350px] w-[750px] -translate-x-1/2 rounded-full bg-[#8DC63F]/[0.035] blur-[140px]" />

      <div className="relative mx-auto max-w-[1580px] px-4 sm:px-6 lg:px-10">

        {/* ================================= */}
        {/* SECTION HEADING */}
        {/* ================================= */}

        <div className="mx-auto mb-10 max-w-[750px] text-center md:mb-14">
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-9 bg-[#8DC63F]" />

            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#8DC63F] md:text-sm">
              Our Products
            </span>

            <span className="h-px w-9 bg-[#8DC63F]" />
          </div>

          <h2
            id="elesco-products-heading"
            className="text-[34px] font-bold leading-[1.12] tracking-[-0.035em] text-white sm:text-[44px] lg:text-[54px]"
          >
            Explore Our{" "}
            <span className="text-[#8DC63F]">
              Electric Scooters
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[550px] text-[15px] leading-7 text-white/60 md:text-[17px]">
            Discover the Elesco electric scooter range, designed
            for everyday comfort, efficient performance and
            smarter urban mobility.
          </p>
        </div>

        {/* ================================= */}
        {/* PRODUCT SLIDER */}
        {/* ================================= */}

        <Swiper
          modules={[Autoplay, Keyboard]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
          slidesPerView={1}
          spaceBetween={18}
          speed={850}
          loop={true}
          grabCursor={true}
          keyboard={{
            enabled: true,
            onlyInViewport: true,
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 28,
            },
          }}
          className="elesco-product-slider !pb-3"
        >
          {products.map((product) => {
            const isWishlisted = wishlist.includes(product.id);

            return (
              <SwiperSlide
                key={product.id}
                className="h-auto!"
              >
                {/* PRODUCT CARD */}

                <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#222222] transition-all duration-500 hover:border-[#8DC63F]/60">

                  {/* ========================= */}
                  {/* PRODUCT IMAGE AREA */}
                  {/* ========================= */}

                  <div className="relative isolate aspect-[1/0.92] overflow-hidden bg-[#111111]">

                    {/* Background Gradient */}

                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#282828_0%,#161616_60%,#101010_100%)]" />

                    {/* Green Hover Glow */}

                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(141,198,63,0.20),transparent_70%)] opacity-30 transition-opacity duration-700 group-hover:opacity-100" />

                    {/* Decorative Background Text */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-[13%] flex select-none justify-center overflow-hidden"
                    >
                      <span className="text-[clamp(70px,7.5vw,125px)] font-black leading-none tracking-[-0.065em] text-white/[0.035] transition-all duration-700 group-hover:scale-105 group-hover:text-[#8DC63F]/[0.07]">
                        ELESCO
                      </span>
                    </div>

                    {/* Decorative Circle */}

                    <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[73%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] transition-all duration-700 group-hover:scale-110 group-hover:border-[#8DC63F]/15" />

                    <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035] transition-all duration-700 group-hover:scale-110 group-hover:border-[#8DC63F]/10" />

                    {/* Electric Badge */}

                    <div className="absolute left-5 top-5 z-20">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#8DC63F]/30 bg-[#8DC63F]/10 px-3 py-1.5 text-[12px] font-semibold text-[#8DC63F] backdrop-blur-md">
                        <Zap
                          size={14}
                          fill="currentColor"
                          strokeWidth={1.5}
                        />

                        Electric
                      </div>
                    </div>

                    {/* Hover Icons */}

                    <div className="absolute right-5 top-5 z-20 flex flex-col gap-3">

                      {/* Wishlist */}

                      <button
                        type="button"
                        aria-label={`Add ${product.name} to wishlist`}
                        aria-pressed={isWishlisted}
                        onClick={() =>
                          toggleWishlist(product.id)
                        }
                        className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-110 ${
                          isWishlisted
                            ? "border-[#8DC63F] bg-[#8DC63F] text-black"
                            : "border-white/10 bg-white/[0.08] text-white hover:border-[#8DC63F] hover:bg-[#8DC63F] hover:text-black"
                        }`}
                      >
                        <Heart
                          size={19}
                          strokeWidth={1.7}
                          fill={
                            isWishlisted
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      {/* Quick View */}

                      <button
                        type="button"
                        aria-label={`Quick view ${product.name}`}
                        onClick={() =>
                          openQuickView(product)
                        }
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-tr from-[#66B833] to-[#B4EA55] text-black transition-all duration-300 hover:scale-110 lg:translate-x-5 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:focus-visible:translate-x-0 lg:focus-visible:opacity-100"
                      >
                        <Eye
                          size={20}
                          strokeWidth={1.8}
                        />
                      </button>
                    </div>

                    {/* Ground Shadow */}

                    <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-[28px] w-[65%] -translate-x-1/2 rounded-[100%] bg-black/80 blur-xl transition-all duration-700 group-hover:w-[75%]" />

                    {/* Scooter Image */}

                  <div className="absolute inset-0 z-10">
  <Image
    src={product.image}
    alt={`Elesco ${product.name} Electric Scooter`}
    fill
    draggable={false}
    sizes="(max-width: 640px) 55vw, (max-width: 1024px) 28vw, 33vw"
    className="object-contain p-6 pt-14 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.08] sm:p-12 sm:pt-16"
  />
</div>

                    {/* Bottom Accent Line */}

                    <div className="absolute bottom-0 left-1/2 z-20 h-[2px] w-0 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#8DC63F] to-transparent transition-all duration-700 group-hover:w-full" />
                  </div>

                  {/* ========================= */}
                  {/* PRODUCT INFORMATION */}
                  {/* ========================= */}

                  <div className="flex flex-1 flex-col p-5 sm:p-5 ">

                    {/* Product Name */}

                    <div className="mb-6 md:mb-2 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[2px] text-[#8DC63F] sm:text-xs">
                          {product.category}
                        </span>

                        <h3 className="mt-1.5 text-[25px] font-bold leading-tight tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-[#8DC63F] lg:text-[29px]">
                          <Link href={product.href}>
                            {product.name}
                          </Link>
                        </h3>
                      </div>

                      {/* Arrow Button */}

                      <Link
                        href={product.href}
                        aria-label={`Explore ${product.name}`}
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-500 group-hover:-rotate-45 group-hover:border-[#8DC63F] group-hover:bg-[#8DC63F] group-hover:text-black"
                      >
                        <ArrowRight
                          size={23}
                          strokeWidth={1.8}
                        />
                      </Link>
                    </div>

                    {/* Specifications */}

                    <ProductSpecs specs={product.specs} />

                    {/* Buttons */}

                    <div className="mt-auto">
                      <ProductButtons product={product} />
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* ================================= */}
        {/* SLIDER NAVIGATION */}
        {/* ================================= */}

        <div className="mt-8 flex items-center justify-between gap-5 md:mt-10">

          {/* Slide Counter */}

          <div className="flex shrink-0 items-center gap-2">
            <span className="text-xl font-bold tabular-nums text-[#8DC63F] md:text-2xl">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <span className="text-white/30">/</span>

            <span className="text-sm font-medium tabular-nums text-white/50">
              {String(products.length).padStart(2, "0")}
            </span>
          </div>

          {/* Interactive Progress Bars */}

          <div className="flex flex-1 items-center gap-2">
            {products.map((product, index) => (
              <button
                key={product.id}
                type="button"
                aria-label={`Go to ${product.name}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
                onClick={() =>
                  swiperRef.current?.slideToLoop(index)
                }
                className="group/bar relative flex h-8 flex-1 cursor-pointer items-center"
              >
                <span
                  className={`block w-full rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? "h-[4px] bg-[#8DC63F]"
                      : "h-[2px] bg-white/15 group-hover/bar:bg-[#8DC63F]/60"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Navigation Arrows */}

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous product"
              onClick={() =>
                swiperRef.current?.slidePrev()
              }
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-[#8DC63F] hover:bg-[#8DC63F] hover:text-black md:h-[52px] md:w-[52px]"
            >
              <ArrowLeft
                size={21}
                strokeWidth={1.8}
              />
            </button>

            <button
              type="button"
              aria-label="Next product"
              onClick={() =>
                swiperRef.current?.slideNext()
              }
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#8DC63F] bg-[#8DC63F] text-black transition-all duration-300 hover:border-white hover:bg-white md:h-[52px] md:w-[52px]"
            >
              <ArrowRight
                size={21}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>
      </div>

      {/* ================================= */}
      {/* QUICK VIEW POPUP */}
      {/* ================================= */}

      <dialog
        ref={dialogRef}
        aria-label="Product quick view"
        onClose={() => {
          setSelectedProduct(null);
          swiperRef.current?.autoplay?.start();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeQuickView();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-[850px] overflow-y-auto rounded-[26px] border border-white/10 bg-[#202020] p-0 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {selectedProduct && (
          <div className="relative grid overflow-hidden md:grid-cols-2">

            {/* Close Button */}

            <button
              type="button"
              aria-label="Close product preview"
              onClick={closeQuickView}
              className="absolute right-4 top-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#8DC63F] text-black transition hover:rotate-90 hover:bg-white"
            >
              <X size={20} />
            </button>

            {/* Popup Image */}

            <div className="relative min-h-[280px] overflow-hidden bg-[#151515] md:min-h-[430px]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(141,198,63,0.18),transparent_70%)]" />

              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                sizes="(max-width: 768px) 90vw, 425px"
                className="object-contain p-8"
              />
            </div>

            {/* Popup Content */}

            <div className="flex flex-col justify-center p-6 md:p-8">
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#8DC63F]">
                {selectedProduct.category}
              </span>

              <h3 className="mb-7 mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                {selectedProduct.name}
              </h3>

              <ProductSpecs
                specs={selectedProduct.specs}
              />

              <ProductButtons
                product={selectedProduct}
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}