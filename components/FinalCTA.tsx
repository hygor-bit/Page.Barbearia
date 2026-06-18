"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/utils/animations";
import { WHATSAPP_URL } from "@/data";

export default function FinalCTA() {
  return (
    <section
      id="contato"
      className="relative py-32 md:py-44 overflow-hidden bg-[#0B0B0B]"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1920&q=70"
          alt="Background"
          fill
          className="object-cover object-center opacity-15"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B] via-[#0B0B0B]/80 to-[#0B0B0B]" />
      </div>

      {/* Gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#C89B3C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-10 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-px w-10 bg-[#C89B3C]" />
            <span
              className="text-[#C89B3C] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Agendar
            </span>
            <div className="h-px w-10 bg-[#C89B3C]" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#F5F5F5] uppercase leading-[0.95] mb-6"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            Pronto para elevar
            <br />
            <span className="text-[#C89B3C]">o seu visual?</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-[#F5F5F5]/50 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-12"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Agende agora mesmo e descubra por que tantos clientes confiam no
            trabalho da Andreia.
          </motion.p>

          <motion.div variants={fadeUp}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-4 bg-[#C89B3C] text-[#0B0B0B] text-sm tracking-[0.2em] uppercase px-12 py-5 font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_60px_rgba(200,155,60,0.35)]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <span className="relative z-10">Agendar no WhatsApp</span>
              <svg
                className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <div className="absolute inset-0 bg-[#D4AF6A] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
