import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Sparkles, Layers, Compass } from "lucide-react";
import {
  ENCONTRO_HALF_PATH,
  EncontrosPattern,
  FourPointSparkle,
} from "./BrandMark";
import type { ShowcaseCategory } from "../data/littiData";

interface HeroEncontroProps {
  onSelectCategory: (category: ShowcaseCategory) => void;
}

interface CutoutTagItem {
  label: string;
  category: ShowcaseCategory;
  detail: string;
  positionClass: string;
  baseRotate: number;
  hoverRotate: number;
  dotColor: string;
  bgClass: string;
  textClass: string;
}

const CUTOUT_TAGS: CutoutTagItem[] = [
  {
    label: "Criar",
    category: "Criar",
    detail: "Produtos autorais, brindes, papelaria, festas e peças 3D.",
    positionClass: "-top-4 left-3 sm:left-6",
    baseRotate: -5,
    hoverRotate: -1,
    dotColor: "#FF3A6B",
    bgClass: "bg-[#FFF8F2] border-[#48105B]/20",
    textClass: "text-[#48105B]",
  },
  {
    label: "Experimentar",
    category: "Experimentar",
    detail: "Oficinas, workshops e encontros para criar com as mãos.",
    positionClass: "top-6 -right-2 sm:right-3",
    baseRotate: 6,
    hoverRotate: 1.5,
    dotColor: "#FF6B0A",
    bgClass: "bg-[#48105B] border-[#48105B]",
    textClass: "text-[#FFF8F2]",
  },
  {
    label: "Desenvolver",
    category: "Desenvolver",
    detail: "Projetos sob medida, ativações e soluções para marcas.",
    positionClass: "bottom-20 -left-2 sm:left-2",
    baseRotate: 4,
    hoverRotate: -1.5,
    dotColor: "#FF6B0A",
    bgClass: "bg-[#FFE1E9] border-[#48105B]/15",
    textClass: "text-[#48105B]",
  },
  {
    label: "Conectar",
    category: "Conectar",
    detail: "Encontros entre mulheres, trocas e colaborações criativas.",
    positionClass: "bottom-16 -right-1 sm:right-5",
    baseRotate: -4.5,
    hoverRotate: 1,
    dotColor: "#FF3A6B",
    bgClass: "bg-[#FFF8F2] border-[#48105B]/20",
    textClass: "text-[#48105B]",
  },
];

export const HeroEncontro: React.FC<HeroEncontroProps> = ({ onSelectCategory }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeNote, setActiveNote] = useState<string>(
    "Explore os quatro pilares do laboratório: Criar, Experimentar, Desenvolver e Conectar."
  );
  const [sparkPulse, setSparkPulse] = useState(0);

  // Normalized pointer coordinates [-0.5, 0.5]
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 22, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 22, mass: 0.6 });

  // Parallax layers
  const cardRotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const cardRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const layerDeepX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const layerDeepY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const symbolX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const symbolY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  const shadowOffsetX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const shadowOffsetY = useTransform(smoothY, [-0.5, 0.5], [16, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setActiveNote(
      "Explore os quatro pilares do laboratório: Criar, Experimentar, Desenvolver e Conectar."
    );
  };

  const handleTagClick = (category: ShowcaseCategory) => {
    onSelectCategory(category);
    const el = document.getElementById("universo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const marqueeItems = [
    "Onde ideias encontram forma.",
    "Criar junto muda tudo.",
    "Produtos, soluções e experiências criativas.",
    "A gente acredita que ideias não foram feitas para ficar guardadas.",
    "Nunca fez? Talvez seja por aí que tudo começa.",
    "Do primeiro rabisco ao último detalhe.",
  ];

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#FFF8F2] pt-24 pb-8 sm:pt-32 lg:pt-36"
    >
      {/* Subtle architectural cutting-mat ruler ticks along left edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 bottom-24 left-3 hidden w-3 flex-col justify-between opacity-20 xl:flex"
      >
        {Array.from({ length: 18 }).map((_, idx) => (
          <span
            key={idx}
            className={`block h-[1px] bg-[#48105B] ${idx % 3 === 0 ? "w-3" : "w-1.5"}`}
          />
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Kinetic Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#48105B]/12 bg-[#FFE1E9] px-4 py-1.5 text-sm font-bold text-[#48105B]"
            >
              <FourPointSparkle size={13} fill="#FF3A6B" />
              <span>Laboratório criativo • Rio de Janeiro</span>
            </motion.div>

            <h1 className="font-fredoka text-[2.75rem] leading-[1.03] font-semibold tracking-[-0.02em] text-[#48105B] sm:text-6xl lg:text-[4.35rem]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%", rotate: 2 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Onde ideias
                </motion.span>
              </span>

              <span className="block overflow-hidden py-1">
                <motion.span
                  initial={{ y: "105%", rotate: -1.5 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex flex-wrap items-center gap-3"
                >
                  <span>encontram</span>
                  <span className="inline-flex items-center gap-2 rounded-2xl border border-[#48105B]/12 bg-[#FFE1E9] px-3.5 py-1 text-[0.5em] font-medium text-[#48105B] shadow-sm align-middle">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF3A6B]" />
                    <span className="inline-block -ml-1.5 h-2.5 w-2.5 rounded-full bg-[#FF6B0A]" />
                    <span>produtos, soluções &amp; experiências</span>
                  </span>
                </motion.span>
              </span>

              <span className="block overflow-hidden pt-0.5 pb-2">
                <motion.span
                  initial={{ y: "105%", rotate: 1.5 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 0.78, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="relative inline-block"
                >
                  <span>forma.</span>
                  <svg
                    viewBox="0 0 280 16"
                    fill="none"
                    className="mt-1 h-3 w-40 sm:w-56"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M4 11C68 3 185 3 276 11"
                      stroke="#FF6B0A"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-left text-lg leading-relaxed text-[#48105B]/88 sm:text-[1.16rem]"
            >
              <strong className="font-bold text-[#48105B]">
                Criar junto muda tudo.
              </strong>{" "}
              O Litti Lab é um laboratório criativo de produtos, soluções e experiências.
              Um espaço para explorar ideias, experimentar possibilidades e transformar
              vontades em coisas reais.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#criar-ideia"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#48105B] px-6 py-3.5 text-sm font-bold text-[#FFF8F2] shadow-tactile-btn sm:text-base"
              >
                <span>Sua ideia é o começo. Vamos dar forma a ela?</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-[#FF6B0A]" />
              </a>

              <a
                href="#mesa-atelie"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#48105B]/20 bg-[#FFE1E9]/70 px-5 py-3.5 text-sm font-bold text-[#48105B] shadow-tactile-soft sm:text-base"
              >
                <Layers className="h-4 w-4 shrink-0 text-[#48105B]" />
                <span>Explorar a bancada</span>
              </a>
            </motion.div>

            {/* Tactile Studio Micro-Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#48105B]/12 pt-6"
            >
              <div>
                <p className="font-fredoka text-lg font-semibold leading-tight text-[#48105B] sm:text-xl">
                  Produtos &amp; Experiências
                </p>
                <p className="mt-1 text-xs font-semibold text-[#48105B]/75">
                  Com o mesmo protagonismo
                </p>
              </div>
              <div>
                <p className="font-fredoka text-lg font-semibold leading-tight text-[#48105B] sm:text-xl">
                  Feito junto
                </p>
                <p className="mt-1 text-xs font-semibold text-[#48105B]/75">
                  Criação acessível e autoral
                </p>
              </div>
              <div>
                <p className="font-fredoka text-lg font-semibold leading-tight text-[#48105B] sm:text-xl">
                  @litti.lab
                </p>
                <p className="mt-1 text-xs font-semibold text-[#48105B]/75">
                  Laboratório criativo • RJ
                </p>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive 2.5D Layered Cutout Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={() => setSparkPulse((n) => n + 1)}
              className="perspective-1200 relative mx-auto max-w-[450px] py-2 select-none sm:py-4"
            >
              {/* Main 2.5D Tilting Diorama Frame */}
              <motion.div
                style={{
                  rotateX: cardRotateX,
                  rotateY: cardRotateY,
                }}
                className="preserve-3d relative overflow-visible rounded-[2.25rem] border-2 border-[#48105B]/14 bg-[#FFE1E9] p-6 shadow-paper-lifted sm:p-8"
              >
                {/* Subtle Encontros Repetidos tissue pattern */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.2rem]">
                  <EncontrosPattern id="hero-stage-pattern" opacity={0.14} variant="color" />
                </div>

                {/* Studio Crop / Registration Marks */}
                <div className="relative z-10 mb-4 flex items-center justify-between text-xs font-bold text-[#48105B]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5" />
                    Encontro Criativo • Ideia → Forma
                  </span>
                  <span className="rounded-full bg-[#FFF8F2]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#48105B]">
                    Toque para pulsar ✦
                  </span>
                </div>

                {/* Recessed Paper Window Arch */}
                <motion.div
                  style={{ x: layerDeepX, y: layerDeepY }}
                  className="relative mx-auto flex aspect-[4/4.3] w-full items-center justify-center overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] border-2 border-[#48105B]/15 bg-[#FFF8F2] shadow-[inset_0_8px_24px_rgba(72,16,91,0.10)]"
                >
                  {/* Layered Aubergine & Acolhimento paper rings inside window */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-5 rounded-t-[999px] rounded-b-[1.25rem] border border-dashed border-[#48105B]/18"
                  />

                  {/* Subtle luminous pulse ring behind the negative-space star */}
                  <motion.div
                    key={sparkPulse}
                    initial={{ scale: 0.55, opacity: 0.7 }}
                    animate={{ scale: [0.7, 1.45, 1.1], opacity: [0.55, 0.15, 0.28] }}
                    transition={{ duration: 1.6, ease: "easeOut" }}
                    className="pointer-events-none absolute h-36 w-36 rounded-full bg-gradient-to-tr from-[#FF3A6B]/25 via-[#FFE1E9]/40 to-[#FF6B0A]/25 blur-xl"
                  />

                  {/* Dynamic cast shadow under the 2.5D Encontro Symbol */}
                  <motion.svg
                    style={{ x: shadowOffsetX, y: shadowOffsetY }}
                    viewBox="0 0 200 220"
                    className="pointer-events-none absolute h-52 w-48 opacity-14 sm:h-60 sm:w-56"
                    aria-hidden="true"
                  >
                    <path d={ENCONTRO_HALF_PATH} fill="#48105B" />
                    <path
                      d={ENCONTRO_HALF_PATH}
                      transform="rotate(180 100 110)"
                      fill="#48105B"
                    />
                  </motion.svg>

                  {/* Oversized Interactive Encontro Criativo Symbol (faithful negative-space center) */}
                  <motion.div
                    style={{ x: symbolX, y: symbolY }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 280, damping: 18 }}
                    className="relative z-10 cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 200 220"
                      className="h-52 w-48 drop-shadow-[0_8px_16px_rgba(72,16,91,0.12)] sm:h-60 sm:w-56"
                      role="img"
                      aria-label="Símbolo Encontro Criativo da Litti Lab com brilho central de quatro pontas em espaço negativo"
                    >
                      <path d={ENCONTRO_HALF_PATH} fill="#FF3A6B" />
                      <path
                        d={ENCONTRO_HALF_PATH}
                        transform="rotate(180 100 110)"
                        fill="#FF6B0A"
                      />
                    </svg>

                    {/* Subtle breathing micro-halo strictly around the negative space without ever filling it */}
                    <motion.div
                      animate={{
                        scale: [1, 1.18, 1],
                        opacity: [0.35, 0.75, 0.35],
                      }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute top-1/2 left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#FFF8F2]/80"
                    />
                  </motion.div>
                </motion.div>

                {/* Live Studio Caption Bar at base of stage */}
                <div className="relative z-10 mt-4 flex items-center gap-2.5 rounded-2xl border border-[#48105B]/12 bg-[#FFF8F2]/95 px-3.5 py-2.5 text-xs font-semibold text-[#48105B]">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#FF6B0A]" />
                  <span className="line-clamp-2 leading-snug">{activeNote}</span>
                </div>

                {/* 4 Tactile Physical Cutout Tags floating on desktop/tablet edges */}
                {CUTOUT_TAGS.map((tag) => (
                  <motion.button
                    key={tag.label}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTagClick(tag.category);
                    }}
                    onMouseEnter={() => setActiveNote(`${tag.label}: ${tag.detail}`)}
                    initial={{ rotate: tag.baseRotate }}
                    whileHover={{
                      y: -6,
                      scale: 1.06,
                      rotate: tag.hoverRotate,
                    }}
                    whileTap={{ scale: 0.96, y: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className={`absolute z-20 hidden items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold shadow-cutout cursor-pointer sm:inline-flex ${tag.positionClass} ${tag.bgClass} ${tag.textClass}`}
                  >
                    {/* Physical punch-hole eyelet detail */}
                    <span
                      className="h-2.5 w-2.5 rounded-full ring-2 ring-current/20"
                      style={{ backgroundColor: tag.dotColor }}
                    />
                    <span>{tag.label}</span>
                  </motion.button>
                ))}
              </motion.div>

              {/* Mobile-first clean 2x2 grid of tactile tags (zero clipping/overlap) */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:hidden">
                {CUTOUT_TAGS.map((tag) => (
                  <button
                    key={`mob-${tag.label}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTagClick(tag.category);
                    }}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold shadow-cutout cursor-pointer ${tag.bgClass} ${tag.textClass}`}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-current/20"
                      style={{ backgroundColor: tag.dotColor }}
                    />
                    <span>{tag.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Continuous Kinetic Marquee Ribbon */}
      <div className="mt-14 border-y border-[#48105B]/12 bg-[#FFE1E9]/55 py-3.5 overflow-hidden">
        <div className="animate-litti-marquee flex items-center">
          {[...marqueeItems, ...marqueeItems].map((phrase, index) => (
            <div
              key={index}
              className="mx-6 inline-flex items-center gap-6 whitespace-nowrap"
            >
              <span className="font-fredoka text-base font-medium text-[#48105B] sm:text-lg">
                {phrase}
              </span>
              <FourPointSparkle
                size={15}
                fill={index % 2 === 0 ? "#FF3A6B" : "#FF6B0A"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
