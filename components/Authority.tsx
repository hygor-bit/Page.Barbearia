"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight, staggerContainer, fadeUp, viewportConfig } from "@/utils/animations";
import AnimatedCounter from "./AnimatedCounter";
import { stats } from "@/data";

export default function Authority() {
  return (
    <section id="sobre" className="relative bg-[#0B0B0B] py-24 md:py-36 overflow-hidden">
      {/* Decorative line */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-[#C89B3C]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex items-center gap-3 mb-16"
        >
          <div className="h-px w-10 bg-[#C89B3C]" />
          <span
            className="text-[#C89B3C] text-xs tracking-[0.3em] uppercase"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Sobre
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — text */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F5] uppercase leading-[0.95] mb-8"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              Mais do que cortes.
              <br />
              <span className="text-[#C89B3C]">Uma experiência.</span>
            </h2>

            <div
              className="space-y-5 text-[#F5F5F5]/55 text-base leading-relaxed"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <p>
                A Andreia do Corte nasceu da paixão por transformar. Cada cliente que
                entra pela porta merece atenção total, escuta genuína e um resultado
                que supere o que ele imaginou.
              </p>
              <p>
                Com técnica apurada, olhar apurado para tendências e um cuidado que vai
                além da tesoura e da máquina, cada corte é tratado como uma obra —
                única, intencional, impecável.
              </p>
              <p>
                Aqui no Fazenda da Juta, construímos uma reputação baseada em resultado
                e confiança. É isso que nos faz referência na região.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/8"
            >
              {stats.map((stat) => (
                <motion.div key={stat.label} variants={fadeUp} className="flex flex-col gap-1">
                  <span
                    className="text-3xl md:text-4xl font-bold text-[#C89B3C]"
                    style={{ fontFamily: "Oswald, sans-serif" }}
                  >
                    <AnimatedCounter
                      target={stat.numericValue}
                      suffix={stat.suffix}
                    />
                  </span>
                  <span
                    className="text-[#F5F5F5]/40 text-xs tracking-wider uppercase"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — image */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80"
                alt="Andreia do Corte trabalhando"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent" />
            </div>

            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#C89B3C]/20 -z-10" />

            {/* Badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#1A1A1A] border border-[#C89B3C]/30 px-6 py-5">
              <p
                className="text-[#C89B3C] text-xs tracking-[0.2em] uppercase mb-1"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Especialista em
              </p>
              <p
                className="text-[#F5F5F5] text-lg font-bold uppercase"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                Cortes Masculinos
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
