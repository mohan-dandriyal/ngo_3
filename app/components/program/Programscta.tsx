"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProgramsCtaData } from "@/app/types/template.type";
import MainContainer from "../ui/MainContainer";

interface ProgramsCtaProps {
  data: ProgramsCtaData;
}

const ease: [number, number, number, number] = [0.2, 0.8, 0.15, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};
const headline: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};
const word: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 1, ease } },
};

function Words({ text }: { text: string }) {
  return (
    <>
      {text
        .split(" ")
        .filter(Boolean)
        .map((w, i) => (
          <span
            key={`${w}-${i}`}
            aria-hidden="true"
            className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] pr-[0.06em] align-bottom"
          >
            <motion.span variants={word} className="inline-block">
              {w}
            </motion.span>
          </span>
        ))}
    </>
  );
}

export default function ProgramsCta({ data }: ProgramsCtaProps) {
  const { eyebrow, titleStart, titleAccent, description, primaryButton, secondaryButton } =
    data ?? ({} as ProgramsCtaData);
  const reduce = useReducedMotion();

  return (
    <section
      id="get-involved"
      className="relative w-full overflow-hidden bg-[#e0503a] text-white font-['Hanken_Grotesk','Helvetica_Neue',Arial,sans-serif]"
    >
      {/* Background circle */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-[#ef6e58]/50"
        animate={reduce ? undefined : { x: [0, -24, 0], y: [0, 18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <MainContainer>
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative grid items-end gap-10 py-20 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:py-[100px]"
        >
          <div>
            {eyebrow && (
              <motion.p variants={fadeUp} className="mb-6 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                <span className="h-px w-9 bg-white/70" aria-hidden="true" />
                {eyebrow}
              </motion.p>
            )}

            <motion.h2
              variants={headline}
              aria-label={`${titleStart} ${titleAccent}`}
              className="font-['Cormorant_Garamond','EB_Garamond',Georgia,serif] text-[clamp(44px,6.2vw,92px)]
                         font-medium leading-[0.98] tracking-[-0.02em] text-white"
            >
              <Words text={titleStart} />
              <em className="font-medium italic text-[#fed7d2]">
                {" "}
                <Words text={titleAccent} />
              </em>
            </motion.h2>
          </div>

          <div className="max-w-[26rem] lg:pb-3">
            {description && (
              <motion.p variants={fadeUp} className="text-base leading-[1.9] text-white/90">
                {description}
              </motion.p>
            )}

            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              {primaryButton?.text && (
                <Link
                  href={primaryButton.link || "#"}
                  className="group relative inline-flex items-center justify-center gap-4 overflow-hidden bg-[#141714] px-7 py-4
                             text-sm font-semibold text-white outline-none transition-shadow duration-300
                             hover:shadow-[0_12px_34px_-10px_rgba(20,17,12,0.6)]
                             focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-[#27382e] transition-transform duration-500 ease-out
                               group-hover:translate-x-0 motion-reduce:transition-none"
                  />
                  <span className="relative">{primaryButton.text}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              )}

              {secondaryButton?.text && (
                <Link
                  href={secondaryButton.link || "#"}
                  className="inline-flex items-center justify-center gap-3 border border-white/50 bg-white/10 px-6 py-4
                             text-sm font-medium text-white transition-colors duration-300
                             hover:border-white hover:bg-white/20"
                >
                  <span>{secondaryButton.text}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              )}
            </motion.div>
          </div>
        </motion.div>
      </MainContainer>
    </section>
  );
}
