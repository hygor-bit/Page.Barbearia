"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/utils/animations";
import { testimonials } from "@/data";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "text-[#C89B3C]" : "text-white/10"}`}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="relative bg-[#0B0B0B] py-24 md:py-36 overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-[#C89B3C]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#C89B3C]" />
            <span
              className="text-[#C89B3C] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Depoimentos
            </span>
            <div className="h-px w-10 bg-[#C89B3C]" />
          </div>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F5] uppercase leading-[0.95]"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            O que os{" "}
            <span className="text-[#C89B3C]">clientes dizem</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {testimonials.slice(0, 3).map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </motion.div>

        {/* Second row - centered */}
        {testimonials.length > 3 && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 max-w-2xl mx-auto lg:max-w-none lg:grid-cols-2 lg:w-2/3 lg:mx-auto"
          >
            {testimonials.slice(3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
      className="relative bg-[#1A1A1A] border border-white/5 hover:border-[#C89B3C]/25 p-7 transition-colors duration-300 group"
    >
      {/* Quote mark */}
      <div
        className="text-6xl text-[#C89B3C]/15 font-bold leading-none mb-4 select-none"
        style={{ fontFamily: "Oswald, sans-serif" }}
        aria-hidden
      >
        "
      </div>

      <StarRating rating={testimonial.rating} />

      <p
        className="text-[#F5F5F5]/65 text-sm leading-relaxed mt-4 mb-6"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        "{testimonial.comment}"
      </p>

      <div className="flex items-center gap-3 pt-5 border-t border-white/5">
        <div className="w-9 h-9 rounded-full bg-[#C89B3C]/15 border border-[#C89B3C]/30 flex items-center justify-center flex-shrink-0">
          <span
            className="text-[#C89B3C] text-sm font-bold"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            {testimonial.initial}
          </span>
        </div>
        <div>
          <p
            className="text-[#F5F5F5] text-sm font-semibold"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {testimonial.name}
          </p>
          <p
            className="text-[#F5F5F5]/30 text-xs tracking-wider"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Cliente verificado
          </p>
        </div>
      </div>

      {/* Hover accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}
