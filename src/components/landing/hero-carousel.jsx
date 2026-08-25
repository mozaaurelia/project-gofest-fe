"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

const SLIDES = [
  { image: "https://picsum.photos/seed/gofest-stage/1200/480", title: "Follow biar nggak ketinggalan", highlight: "info fest terbaru", sub: "Update lineup, early-bird, dan promo langsung dari Go fest!" },
  { image: "https://picsum.photos/seed/gofest-crowd/1200/480", title: "Early-bird lagi", highlight: "hemat sampai 30%", sub: "Buruan checkout sebelum harga normal naik." },
  { image: "https://picsum.photos/seed/gofest-music/1200/480", title: "Ratusan fest,", highlight: "satu platform.", sub: "Dari musik sampai workshop, semua tiket ada di sini." },
  { image: "https://picsum.photos/seed/gofest-night/1200/480", title: "Nggak cuma tiket,", highlight: "pengalaman juga.", sub: "Curated experience yang bikin setiap fest worth it." },
];

const LEN = SLIDES.length;

function prevOf(i) { return (i - 1 + LEN) % LEN; }
function nextOf(i) { return (i + 1) % LEN; }

function getSlideState(slideIndex, activeIndex) {
  if (slideIndex === activeIndex) return "active";
  if (slideIndex === prevOf(activeIndex)) return "prev";
  if (slideIndex === nextOf(activeIndex)) return "next";
  return "hidden";
}

function getSlideStyle(state) {
  switch (state) {
    case "active":
      return { left: "14%", width: "72%", scale: 1, opacity: 1, zIndex: 30 };
    case "prev":
      return { left: "-1%", width: "40%", scale: 1, opacity: 0.4, zIndex: 10 };
    case "next":
      return { left: "61%", width: "40%", scale: 1, opacity: 0.4, zIndex: 10 };
    default:
      return { left: "14%", width: "72%", scale: 0.85, opacity: 0, zIndex: 0 };
  }
}

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => nextOf(i)), 4500);
    return () => clearInterval(t);
  }, []);

  const goNext = useCallback(() => setIndex((i) => nextOf(i)), []);
  const goPrev = useCallback(() => setIndex((i) => prevOf(i)), []);

  return (
    <section className="px-6 pb-8 pt-24 md:pt-28">
      <div className="relative mx-auto h-64 max-w-[1400px] md:h-96">
        {SLIDES.map((slide, i) => {
          const state = getSlideStyle(getSlideState(i, index));
          const isActive = getSlideState(i, index) === "active";

          return (
            <motion.div
              key={i}
              className="absolute top-0 overflow-hidden rounded-2xl"
              animate={{
                left: state.left,
                width: state.width,
                opacity: state.opacity,
                scale: state.scale,
                zIndex: state.zIndex,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="relative h-64 md:h-96">
                {/* Background image — crisp, no blur, no distortion */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* Gradient overlay for peek slides — fades edges into --gf-bg */}
                {!isActive && (
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, var(--gf-bg), transparent 40%, transparent 60%, var(--gf-bg))",
                    }}
                  />
                )}

                {/* Dark overlay on bottom-left for text readability — active slide only */}
                {isActive && (
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top right, var(--gf-bg) 40%, transparent 100%)",
                    }}
                  />
                )}

                {/* Text content — only on active slide */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 z-10 w-full px-10 py-8 md:px-16 md:py-10">
                    <p className="font-display max-w-2xl text-3xl font-extrabold leading-tight text-white md:text-5xl">
                      {slide.title}{" "}
                      <span className="gf-gradient-text">{slide.highlight}</span>
                    </p>
                    <p className="mt-3 max-w-lg text-sm text-white/70 md:text-base">
                      {slide.sub}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Arrow buttons — positioned at edges of active slide */}
        <button
          onClick={goPrev}
          className="absolute top-1/2 z-40 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition-colors hover:bg-black/50"
          style={{ left: "14%" }}
          aria-label="Sebelumnya"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={goNext}
          className="absolute top-1/2 z-40 flex h-9 w-9 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition-colors hover:bg-black/50"
          style={{ left: "86%" }}
          aria-label="Selanjutnya"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
            <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="h-1.5 rounded-full transition-all"
              style={{ width: i === index ? "20px" : "6px", background: i === index ? "var(--gf-lime)" : "var(--gf-border)" }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
