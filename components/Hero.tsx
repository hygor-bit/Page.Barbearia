"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { WHATSAPP_URL } from "@/data";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2, delayChildren: 0.5 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
      >
        <Image
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=85"
          alt="Andreia do Corte — Barbearia"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/80 via-transparent to-transparent" />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-[#C89B3C]" />
            <span
              className="text-[#C89B3C] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Fazenda da Juta
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-[#F5F5F5] uppercase mb-6"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            Seu corte fala
            <br />
            <span className="text-[#C89B3C]">antes mesmo</span>
            <br />
            de você.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-[#F5F5F5]/60 text-base md:text-lg leading-relaxed max-w-lg mb-10"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Na Andreia do Corte, cada detalhe é feito com precisão, estilo e
            personalidade. Atendimento especializado no Fazenda da Juta.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-[#C89B3C] text-[#0B0B0B] text-sm tracking-widest uppercase px-8 py-4 font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,155,60,0.4)] inline-flex items-center gap-3"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <span className="relative z-10">Agendar pelo WhatsApp</span>
              <svg
                className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              <div className="absolute inset-0 bg-[#D4AF6A] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
            </a>

            <a
              href="#galeria"
              className="border border-[#F5F5F5]/20 text-[#F5F5F5]/80 hover:border-[#C89B3C] hover:text-[#C89B3C] text-sm tracking-widest uppercase px-8 py-4 font-medium transition-all duration-300 inline-flex items-center gap-3"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Ver cortes
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[#F5F5F5]/30 text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[#C89B3C]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
