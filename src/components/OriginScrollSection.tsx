import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { STORY_ACTS, type StoryAct } from "../data/littiData";
import {
  ENCONTRO_HALF_PATH,
  EncontrosPattern,
  FourPointSparkle,
} from "./BrandMark";

const ActArtwork: React.FC<{ index: number }> = ({ index }) => {
  if (index === 0) {
    // Act 01: Paper layers, folds & precision cutting
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-3xl border border-[#FFF8F2]/15 bg-[#2A0B38] p-6 sm:h-80">
        <EncontrosPattern id="act1-pat" opacity={0.07} variant="dark" />
        {/* Layered Paper Cutout Sheets */}
        <motion.div
          initial={{ rotate: -6, y: 8 }}
          whileInView={{ rotate: -8, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-44 w-36 rounded-2xl border border-[#48105B]/15 bg-[#FFE1E9] shadow-xl sm:h-52 sm:w-44"
        />
        <motion.div
          initial={{ rotate: 5, y: 12 }}
          whileInView={{ rotate: 6, y: -4 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="absolute h-44 w-36 rounded-t-[999px] rounded-b-2xl border border-[#48105B]/15 bg-[#FFF8F2] p-4 shadow-2xl sm:h-52 sm:w-44"
        >
          <div className="flex h-full flex-col items-center justify-between border border-dashed border-[#48105B]/25 rounded-t-[999px] rounded-b-xl p-3">
            <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#FF6B0A]" />
            <div className="text-center">
              <p className="font-fredoka text-sm font-semibold text-[#48105B]">
                Papelitti
              </p>
              <p className="text-[11px] font-semibold text-[#48105B]/70">
                Corte &amp; Dobra
              </p>
            </div>
            <span className="text-[10px] font-bold text-[#48105B]/55">Origem</span>
          </div>
        </motion.div>

        <div className="absolute right-4 bottom-4 rounded-full bg-[#48105B]/90 px-3 py-1 text-[11px] font-bold text-[#FFE1E9] border border-[#FFF8F2]/15">
          Cuidado no detalhe
        </div>
      </div>
    );
  }

  if (index === 1) {
    // Act 02: Creative Encounter (Interlocking Pink & Orange + Negative Space Sparkle)
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-3xl border border-[#FF3A6B]/30 bg-[#1E0B29] p-6 sm:h-80">
        {/* Soft warm glow */}
        <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-gradient-to-tr from-[#FF3A6B]/30 to-[#FF6B0A]/30 blur-2xl" />

        <div className="relative z-10 flex flex-col items-center">
          <svg
            viewBox="0 0 200 220"
            className="h-40 w-36 drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)] sm:h-48 sm:w-44"
            aria-hidden="true"
          >
            <path d={ENCONTRO_HALF_PATH} fill="#FF3A6B" />
            <path
              d={ENCONTRO_HALF_PATH}
              transform="rotate(180 100 110)"
              fill="#FF6B0A"
            />
          </svg>
        </div>

        {/* Floating Dialogue Pills */}
        <span className="absolute top-5 left-5 rounded-full border border-[#FFF8F2]/15 bg-[#48105B]/90 px-3 py-1 text-xs font-bold text-[#FFF8F2]">
          Ideia + Encontro
        </span>
        <span className="absolute right-5 bottom-5 rounded-full border border-[#FF6B0A]/40 bg-[#FF6B0A] px-3 py-1 text-xs font-bold text-[#1E0B29]">
          Criar junto muda tudo.
        </span>
      </div>
    );
  }

  // Act 03: The 4 Official Strategic Pillars (Criar, Experimentar, Desenvolver, Conectar)
  return (
    <div className="relative grid h-64 w-full grid-cols-2 gap-3 overflow-hidden rounded-3xl border border-[#FF6B0A]/30 bg-[#1E0B29] p-4 sm:h-80 sm:p-5">
      <div className="flex flex-col justify-between rounded-2xl border border-[#FFF8F2]/12 bg-[#FFE1E9] p-3.5 text-[#48105B]">
        <span className="inline-flex w-fit items-center rounded-full bg-[#48105B] px-2.5 py-0.5 text-[11px] font-bold text-[#FFF8F2]">
          Criar
        </span>
        <p className="font-fredoka text-sm leading-tight font-semibold sm:text-base">
          Ideias que ganham forma.
        </p>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[#FF3A6B]/40 bg-[#FF3A6B] p-3.5 text-[#FFF8F2]">
        <span className="inline-flex w-fit items-center rounded-full bg-[#1E0B29]/25 px-2.5 py-0.5 text-[11px] font-bold text-[#FFF8F2]">
          Experimentar
        </span>
        <p className="font-fredoka text-sm leading-tight font-semibold sm:text-base">
          Criatividade que se vive.
        </p>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[#FFF8F2]/12 bg-[#48105B]/85 p-3.5 text-[#FFF8F2]">
        <span className="inline-flex w-fit items-center rounded-full bg-[#FF6B0A] px-2.5 py-0.5 text-[11px] font-bold text-[#1E0B29]">
          Desenvolver
        </span>
        <p className="font-fredoka text-sm leading-tight font-semibold sm:text-base">
          Ideias que viram projetos.
        </p>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[#FFF8F2]/18 bg-[#FFF8F2] p-3.5 text-[#48105B]">
        <span className="inline-flex w-fit items-center rounded-full bg-[#FFE1E9] px-2.5 py-0.5 text-[11px] font-bold text-[#48105B]">
          Conectar
        </span>
        <div className="flex items-end justify-between gap-2">
          <p className="font-fredoka text-sm leading-tight font-semibold sm:text-base">
            Criar é conectar.
          </p>
          <FourPointSparkle size={16} fill="#FF6B0A" className="shrink-0" />
        </div>
      </div>
    </div>
  );
};

export const OriginScrollSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 15%"],
  });

  // Smooth dramatic transition from Creme (#FFF8F2) -> Aubergine (#48105B) -> Deep (#1E0B29) -> Aubergine (#48105B)
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.16, 0.55, 0.88, 1],
    ["#FFF8F2", "#48105B", "#1E0B29", "#2B0C3B", "#48105B"]
  );

  const headerTextColor = useTransform(
    scrollYProgress,
    [0, 0.14],
    ["#48105B", "#FFF8F2"]
  );

  const subTextColor = useTransform(
    scrollYProgress,
    [0, 0.14],
    ["rgba(72,16,91,0.78)", "rgba(255,225,233,0.88)"]
  );

  return (
    <motion.section
      ref={sectionRef}
      id="nossa-origem"
      style={{ backgroundColor: bgColor }}
      className="relative py-24 transition-colors duration-150 sm:py-32"
    >
      {/* Ambient subtle pattern */}
      <EncontrosPattern id="origin-bg-pattern" opacity={0.04} variant="dark" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Intro Header */}
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF6B0A]/40 bg-[#1E0B29]/70 px-4 py-1.5 text-xs font-bold text-[#FFE1E9] backdrop-blur-xs">
            <FourPointSparkle size={12} fill="#FF6B0A" />
            <span>Manifesto &amp; trajetória • Da Papelitti ao Litti Lab</span>
          </div>

          <motion.h2
            style={{ color: headerTextColor }}
            className="font-fredoka text-3xl leading-[1.08] font-semibold sm:text-5xl lg:text-[3.35rem]"
          >
            De uma origem em papel a um universo de possibilidades.
          </motion.h2>

          <motion.p
            style={{ color: subTextColor }}
            className="mt-4 max-w-2xl text-left text-lg leading-relaxed"
          >
            A Papelitti foi onde muitas ideias começaram a ganhar forma. O{" "}
            <strong className="font-bold">Litti Lab</strong> é o próximo capítulo: um
            laboratório criativo independente, aberto a novas ideias, produtos, soluções
            e experiências.
          </motion.p>
        </div>

        {/* 3 Sticky Stacking Story Cards */}
        <div className="mt-14 space-y-10 sm:mt-18 sm:space-y-14">
          {STORY_ACTS.map((act: StoryAct, idx: number) => {
            const stickyTop = 92 + idx * 24;
            const accentColor =
              act.accent === "rosa"
                ? "#FF3A6B"
                : act.accent === "laranja"
                ? "#FF6B0A"
                : "#FFE1E9";

            return (
              <motion.article
                key={act.number}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ top: `${stickyTop}px` }}
                className="sticky overflow-hidden rounded-[2.25rem] border border-[#FFF8F2]/16 bg-[#370C47]/95 p-6 text-[#FFF8F2] shadow-[0_-10px_40px_rgba(15,4,22,0.45)] backdrop-blur-md sm:p-10 lg:p-12"
              >
                {/* Top Accent Bar */}
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: accentColor }}
                />

                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Text Side */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="font-fredoka inline-flex h-10 w-10 items-center justify-center rounded-2xl text-base font-semibold text-[#1E0B29]"
                        style={{ backgroundColor: accentColor }}
                      >
                        {act.number}
                      </span>
                      <span className="text-sm font-bold text-[#FFE1E9]">
                        {act.eyebrow}
                      </span>
                    </div>

                    <h3 className="mt-4 font-fredoka text-2xl leading-tight font-semibold text-[#FFF8F2] sm:text-4xl">
                      {act.title}
                    </h3>

                    <p
                      className="mt-3 font-fredoka text-lg font-medium sm:text-xl"
                      style={{ color: accentColor }}
                    >
                      “{act.quote}”
                    </p>

                    <p className="mt-4 text-left text-base leading-relaxed text-[#FFF8F2]/88">
                      {act.body}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#FFF8F2]/12 pt-5">
                      {act.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm font-semibold text-[#FFE1E9]"
                        >
                          <span
                            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#1E0B29]"
                            style={{ backgroundColor: accentColor }}
                          >
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span>{item.trim()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Artwork Side */}
                  <div className="lg:col-span-5">
                    <ActArtwork index={idx} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};
