"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/utils/animations";
import { cuts, WHATSAPP_URL } from "@/data";

const INITIAL_VISIBLE = 3;

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);

  const visibleCuts = showAll ? cuts : cuts.slice(0, INITIAL_VISIBLE);
  const hiddenCuts = cuts.slice(INITIAL_VISIBLE);

  return (
    <section id="galeria" className="relative bg-[#1A1A1A] py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#C89B3C]" />
              <span
                className="text-[#C89B3C] text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Portfólio
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F5] uppercase leading-[0.95]"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              Alguns dos
              <br />
              <span className="text-[#C89B3C]">nossos trabalhos</span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-[#F5F5F5]/50 text-sm leading-relaxed max-w-xs"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Cada corte é único. Confira alguns resultados feitos com técnica,
            cuidado e atenção aos detalhes.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {/* Always visible cards */}
          {visibleCuts.slice(0, INITIAL_VISIBLE).map((cut) => (
            <CutCard key={cut.id} cut={cut} />
          ))}

          {/* Animated hidden cards */}
          <AnimatePresence>
            {showAll &&
              hiddenCuts.map((cut) => (
                <motion.div
                  key={cut.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    delay: (cut.id - INITIAL_VISIBLE - 1) * 0.1,
                  }}
                >
                  <CutCard cut={cut} />
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

        {/* Toggle button */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col items-center gap-6 mt-14"
        >
          <button
            onClick={() => setShowAll(!showAll)}
            className="group border border-[#C89B3C]/40 hover:border-[#C89B3C] text-[#C89B3C] text-xs tracking-[0.25em] uppercase px-10 py-4 transition-all duration-300 hover:bg-[#C89B3C]/5 flex items-center gap-3"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {showAll ? "Ver menos" : "Ver mais cortes"}
            <motion.svg
              animate={{ rotate: showAll ? 180 : 0 }}
              transition={{ duration: 0.4 }}
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F5F5F5]/40 hover:text-[#C89B3C] text-xs tracking-widest uppercase transition-colors duration-300"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Quero esse corte → Agendar agora
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function CutCard({ cut }: { cut: (typeof cuts)[0] }) {
  return (
    <motion.div
      variants={fadeUp}
      className="group relative overflow-hidden bg-[#0B0B0B] cursor-pointer"
      whileHover="hover"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <motion.div
          variants={{ hover: { scale: 1.06 } }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full h-full"
        >
          <Image
            src={cut.image}
            alt={cut.name}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </motion.div>

        {/* Hover overlay */}
        <motion.div
          variants={{
            hover: { opacity: 1 },
          }}
          initial={{ opacity: 0 }}
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/40 to-transparent"
        />

        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span
            className="bg-[#C89B3C] text-[#0B0B0B] text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 font-semibold"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            {cut.tag}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 border border-t-0 border-white/5 group-hover:border-[#C89B3C]/30 transition-colors duration-300">
        <h3
          className="text-[#F5F5F5] text-xl font-bold uppercase mb-2"
          style={{ fontFamily: "Oswald, sans-serif" }}
        >
          {cut.name}
        </h3>
        <p
          className="text-[#F5F5F5]/45 text-sm leading-relaxed"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {cut.description}
        </p>
      </div>

      {/* Bottom gold line on hover */}
      <motion.div
        variants={{ hover: { scaleX: 1 } }}
        initial={{ scaleX: 0 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-[#C89B3C] origin-left"
        transition={{ duration: 0.4 }}
      />
    </motion.div>
  );
}
