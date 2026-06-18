"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportConfig } from "@/utils/animations";
import { steps } from "@/data";

export default function Process() {
  return (
    <section className="relative bg-[#1A1A1A] py-24 md:py-36 overflow-hidden">
      {/* Horizontal gold line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#C89B3C]" />
            <span
              className="text-[#C89B3C] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Processo
            </span>
            <div className="h-px w-10 bg-[#C89B3C]" />
          </div>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F5] uppercase leading-[0.95]"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            Como <span className="text-[#C89B3C]">funciona</span>
          </h2>
        </motion.div>

        {/* Steps — desktop horizontal timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="hidden md:block"
        >
          {/* Connector line */}
          <div className="relative flex items-start justify-between gap-0">
            <div className="absolute top-[28px] left-[calc(12.5%)] right-[calc(12.5%)] h-px bg-[#C89B3C]/20" />

            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                custom={i}
                className="relative flex flex-col items-center text-center w-1/4 px-6"
              >
                {/* Step number circle */}
                <div className="relative z-10 w-14 h-14 border border-[#C89B3C]/40 bg-[#1A1A1A] flex items-center justify-center mb-6 group-hover:border-[#C89B3C] transition-colors duration-300">
                  <span
                    className="text-[#C89B3C] text-sm font-bold tracking-wider"
                    style={{ fontFamily: "Oswald, sans-serif" }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3
                  className="text-[#F5F5F5] text-lg font-bold uppercase mb-3"
                  style={{ fontFamily: "Oswald, sans-serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[#F5F5F5]/45 text-sm leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Steps — mobile vertical timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="md:hidden flex flex-col gap-0"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={fadeUp}
              className="flex gap-6 relative"
            >
              {/* Left: number + connector */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 border border-[#C89B3C]/40 bg-[#1A1A1A] flex items-center justify-center flex-shrink-0">
                  <span
                    className="text-[#C89B3C] text-sm font-bold"
                    style={{ fontFamily: "Oswald, sans-serif" }}
                  >
                    {step.number}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-[#C89B3C]/20 my-3" />
                )}
              </div>

              {/* Right: content */}
              <div className={`pb-${i < steps.length - 1 ? "10" : "0"} pt-2`}>
                <h3
                  className="text-[#F5F5F5] text-lg font-bold uppercase mb-2"
                  style={{ fontFamily: "Oswald, sans-serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[#F5F5F5]/45 text-sm leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
