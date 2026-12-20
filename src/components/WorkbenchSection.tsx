import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  animate,
} from "framer-motion";
import {
  RotateCw,
  LayoutGrid,
  Shuffle,
  Hand,
  Layers2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { WORKBENCH_PIECES, type WorkbenchPiece } from "../data/littiData";
import {
  EncontroSymbol,
  EncontrosPattern,
  FourPointSparkle,
  LittiSignature,
} from "./BrandMark";

/** Visual front artwork for each physical studio sample */
const PieceFrontArtwork: React.FC<{ piece: WorkbenchPiece }> = ({ piece }) => {
  switch (piece.kind) {
    case "swatch":
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-[#FFE1E9] px-2 py-0.5 text-[11px] font-bold text-[#48105B]">
              {piece.code} • {piece.tag}
            </span>
            <span className="text-[11px] font-bold text-[#48105B]/60">Paleta oficial</span>
          </div>

          {/* Tactile Swatch Chips */}
          <div className="my-3 grid grid-cols-5 gap-1.5">
            {[
              { hex: "#FF3A6B", name: "Rosa" },
              { hex: "#FF6B0A", name: "Laranja" },
              { hex: "#48105B", name: "Aubergine" },
              { hex: "#FFF8F2", name: "Creme", border: true },
              { hex: "#FFE1E9", name: "Acolher" },
            ].map((sw) => (
              <div key={sw.hex} className="flex flex-col items-center gap-1">
                <span
                  className={`h-11 w-full rounded-xl shadow-xs ${
                    sw.border ? "border border-[#48105B]/20" : ""
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-fredoka text-lg leading-tight font-semibold text-[#48105B]">
              {piece.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#48105B]/75">
              {piece.subtitle}
            </p>
          </div>
        </div>
      );

    case "postcard":
      return (
        <div className="relative flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#48105B]/25 bg-[#FFE1E9]/65 p-3.5">
          <div className="flex items-start justify-between">
            <span className="rounded-full bg-[#FFF8F2] px-2.5 py-0.5 text-[11px] font-bold text-[#48105B]">
              Cartão Manifesto
            </span>
            {/* Custom Postage Stamp */}
            <div className="flex h-9 w-8 items-center justify-center rounded-md border border-dashed border-[#48105B]/35 bg-[#FFF8F2]">
              <EncontroSymbol size={18} />
            </div>
          </div>

          <p className="my-2 font-fredoka text-[1.2rem] leading-[1.15] font-semibold text-[#48105B]">
            “Onde ideias encontram forma. Criar junto muda tudo.”
          </p>

          <div className="flex items-center justify-between border-t border-[#48105B]/12 pt-2">
            <LittiSignature symbolSize={18} className="scale-90 origin-left" />
            <span className="text-[10px] font-bold text-[#48105B]/65">RJ • Brasil</span>
          </div>
        </div>
      );

    case "badge3d":
      return (
        <div className="flex h-full flex-col justify-between rounded-2xl bg-[#48105B] p-4 text-[#FFF8F2]">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#FFF8F2]/14 px-2.5 py-0.5 text-[11px] font-bold text-[#FFF8F2]">
              {piece.tag}
            </span>
            <span className="text-[11px] font-bold text-[#FFE1E9]/85">Lab</span>
          </div>

          {/* Topographic 3D Extrusion Layers Graphic */}
          <div className="relative my-2 flex h-20 items-center justify-center">
            <svg
              viewBox="0 0 200 84"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <rect
                x="24"
                y="18"
                width="152"
                height="52"
                rx="26"
                fill="#1E0B29"
                stroke="#FF6B0A"
                strokeWidth="2"
              />
              <rect
                x="34"
                y="13"
                width="132"
                height="48"
                rx="24"
                fill="#48105B"
                stroke="#FF3A6B"
                strokeWidth="2"
              />
              <rect
                x="46"
                y="8"
                width="108"
                height="44"
                rx="22"
                fill="#FF3A6B"
              />
              <text
                x="100"
                y="35"
                textAnchor="middle"
                fill="#FFF8F2"
                fontSize="13"
                fontWeight="700"
                fontFamily="Fredoka, sans-serif"
              >
                Novas Formas
              </text>
            </svg>
          </div>

          <div>
            <h3 className="font-fredoka text-base leading-snug font-semibold text-[#FFF8F2]">
              {piece.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#FFE1E9]/85">{piece.subtitle}</p>
          </div>
        </div>
      );

    case "tabletag":
      return (
        <div className="relative flex h-full flex-col items-center justify-between rounded-t-[3.5rem] rounded-b-2xl border border-[#48105B]/20 bg-[#FFF8F2] px-4 pt-3 pb-4 text-center">
          {/* Physical Die-cut Eyelet Hole */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#48105B]/35 bg-[#FFE1E9] shadow-inner" />
            <span className="text-[11px] font-bold text-[#48105B]/70">
              {piece.tag} • Oficinas &amp; vivências
            </span>
          </div>

          <div className="my-2">
            <FourPointSparkle size={16} fill="#FF6B0A" className="mx-auto mb-1.5" />
            <h3 className="font-fredoka text-lg leading-tight font-semibold text-[#48105B]">
              {piece.title}
            </h3>
          </div>

          <div className="w-full border-t border-dashed border-[#48105B]/20 pt-2 text-[11px] font-semibold text-[#48105B]/75">
            Oficinas, encontros &amp; trocas
          </div>
        </div>
      );

    case "pattern":
      return (
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#48105B]/14 bg-[#FFF8F2] p-4">
          <EncontrosPattern id={`wb-pat-${piece.id}`} opacity={0.26} variant="color" />
          <div className="relative z-10 flex items-center justify-between">
            <span className="rounded-full bg-[#48105B] px-2.5 py-0.5 text-[11px] font-bold text-[#FFF8F2]">
              Seda Autoral
            </span>
          </div>

          <div className="relative z-10 mt-auto rounded-xl border border-[#48105B]/12 bg-[#FFF8F2]/95 p-3 backdrop-blur-xs">
            <h3 className="font-fredoka text-base leading-tight font-semibold text-[#48105B]">
              {piece.title}
            </h3>
            <p className="mt-0.5 text-xs font-semibold text-[#48105B]/75">
              {piece.subtitle}
            </p>
          </div>
        </div>
      );

    case "hybrid":
    default:
      return (
        <div className="flex h-full flex-col justify-between">
          {/* Editorial Polaroid / Spec Window ready for photography */}
          <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-[#48105B]/15 bg-gradient-to-br from-[#FFE1E9] via-[#FFF8F2] to-[#FFE1E9] p-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-14 w-14 -rotate-6 items-center justify-center rounded-xl border border-[#48105B]/20 bg-[#FFF8F2] shadow-sm">
                <span className="font-fredoka text-xs font-semibold text-[#48105B]">
                  Ideia
                </span>
              </div>
              <FourPointSparkle size={14} fill="#FF3A6B" />
              <div className="flex h-14 w-14 rotate-6 items-center justify-center rounded-2xl bg-[#48105B] text-[#FFF8F2] shadow-md">
                <span className="font-fredoka text-xs font-semibold text-[#FF6B0A]">
                  Forma
                </span>
              </div>
            </div>
            <span className="absolute right-2 bottom-1.5 rounded bg-[#FFF8F2]/90 px-1.5 py-0.5 text-[10px] font-bold text-[#48105B]">
              {piece.code}
            </span>
          </div>

          <div className="mt-2.5">
            <h3 className="font-fredoka text-base leading-tight font-semibold text-[#48105B]">
              {piece.title}
            </h3>
            <p className="mt-0.5 text-xs font-semibold text-[#48105B]/75">
              {piece.subtitle}
            </p>
          </div>
        </div>
      );
  }
};

interface DraggableWorkbenchCardProps {
  piece: WorkbenchPiece;
  isOrganized: boolean;
  layoutTrigger: number;
  isFlipped: boolean;
  zIndex: number;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
  onFocus: () => void;
  onToggleFlip: () => void;
}

const DraggableWorkbenchCard: React.FC<DraggableWorkbenchCardProps> = ({
  piece,
  isOrganized,
  layoutTrigger,
  isFlipped,
  zIndex,
  constraintsRef,
  onFocus,
  onToggleFlip,
}) => {
  const target = isOrganized ? piece.organized : piece.scattered;

  const x = useMotionValue(target.x);
  const y = useMotionValue(target.y);
  const rotate = useMotionValue(target.rotate);
  const draggedRef = useRef(false);

  useEffect(() => {
    const next = isOrganized ? piece.organized : piece.scattered;
    const spring = { type: "spring" as const, stiffness: 210, damping: 23, mass: 0.85 };
    const cx = animate(x, next.x, spring);
    const cy = animate(y, next.y, spring);
    const cr = animate(rotate, next.rotate, spring);
    return () => {
      cx.stop();
      cy.stop();
      cr.stop();
    };
  }, [isOrganized, layoutTrigger, piece, x, y, rotate]);

  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.14}
      dragMomentum={false}
      onPointerDown={() => {
        draggedRef.current = false;
        onFocus();
      }}
      onDragStart={() => {
        draggedRef.current = true;
        onFocus();
      }}
      onClick={() => {
        if (!draggedRef.current) {
          onToggleFlip();
        }
      }}
      whileHover={{ scale: 1.03 }}
      whileDrag={{ scale: 1.06, cursor: "grabbing" }}
      style={{ x, y, rotate, zIndex }}
      className="perspective-1200 absolute top-1/2 left-1/2 -mt-[115px] -ml-[135px] h-[230px] w-[270px] cursor-grab select-none"
    >
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* FRONT FACE */}
        <div
          className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#48105B]/16 bg-[#FFF8F2] p-4 shadow-paper-lifted ${
            isFlipped ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <div className="h-[168px]">
            <PieceFrontArtwork piece={piece} />
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[#48105B]/10 pt-2">
            <span className="text-[11px] font-bold text-[#48105B]/65">
              {piece.materialSpec.split("•")[0]}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFlip();
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#FFE1E9] px-2.5 py-1 text-[11px] font-bold text-[#48105B] transition-colors hover:bg-[#48105B] hover:text-[#FFF8F2]"
            >
              <RotateCw className="h-3 w-3" />
              <span>Virar</span>
            </button>
          </div>
        </div>

        {/* BACK FACE (Curiosity + Brand Pattern) */}
        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#48105B] bg-[#48105B] p-5 text-[#FFF8F2] shadow-paper-lifted ${
            isFlipped ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <EncontrosPattern
            id={`back-pat-${piece.id}`}
            opacity={0.08}
            variant="dark"
          />
          <div className="relative z-10">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F2]/14 px-2.5 py-0.5 text-[11px] font-bold text-[#FFE1E9]">
                <FourPointSparkle size={10} fill="#FF6B0A" />
                Bastidor • {piece.code}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFlip();
                }}
                className="rounded-full bg-[#FFF8F2]/15 p-1.5 text-[#FFF8F2] hover:bg-[#FFF8F2]/25"
                aria-label="Voltar para frente do cartão"
              >
                <RotateCw className="h-3.5 w-3.5" />
              </button>
            </div>

            <h4 className="font-fredoka text-base leading-snug font-semibold text-[#FFF8F2]">
              {piece.curiosityTitle}
            </h4>
            <p className="mt-2 text-left text-xs leading-relaxed text-[#FFF8F2]/90">
              {piece.curiosityBody}
            </p>
          </div>

          <div className="relative z-10 border-t border-[#FFF8F2]/15 pt-2 text-[11px] font-semibold text-[#FFE1E9]">
            {piece.materialSpec}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const WorkbenchSection: React.FC = () => {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [isOrganized, setIsOrganized] = useState(false);
  const [layoutTrigger, setLayoutTrigger] = useState(0);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [zMap, setZMap] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    WORKBENCH_PIECES.forEach((p, idx) => {
      initial[p.id] = idx + 1;
    });
    return initial;
  });
  const topZRef = useRef(WORKBENCH_PIECES.length + 2);

  // Mobile card deck state
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobileGridMode, setMobileGridMode] = useState(false);
  const mobileDraggedRef = useRef(false);

  const stepMobileCard = (delta: number) => {
    setMobileIndex((prev) => {
      const next =
        (prev + delta + WORKBENCH_PIECES.length) % WORKBENCH_PIECES.length;
      const currentPiece = WORKBENCH_PIECES[prev];
      if (currentPiece) {
        setFlippedIds((ids) => ({ ...ids, [currentPiece.id]: false }));
      }
      return next;
    });
  };

  const bringToFront = (id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZMap((prev) => ({ ...prev, [id]: nextZ }));
  };

  const toggleFlip = (id: string) => {
    bringToFront(id);
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOrganizeToggle = () => {
    setIsOrganized((prev) => !prev);
    setLayoutTrigger((n) => n + 1);
  };

  const handleScatterFresh = () => {
    setIsOrganized(false);
    setLayoutTrigger((n) => n + 1);
  };

  const allFlipped = WORKBENCH_PIECES.every((p) => flippedIds[p.id]);
  const handleFlipAll = () => {
    const nextState = !allFlipped;
    const updated: Record<string, boolean> = {};
    WORKBENCH_PIECES.forEach((p) => {
      updated[p.id] = nextState;
    });
    setFlippedIds(updated);
  };

  const flippedCount = Object.values(flippedIds).filter(Boolean).length;

  return (
    <section
      id="mesa-atelie"
      className="relative overflow-hidden bg-[#FFF8F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FFE1E9] px-3.5 py-1 text-xs font-bold text-[#48105B]">
              <Hand className="h-3.5 w-3.5 text-[#48105B]" />
              <span>Bancada do laboratório • Toque, arraste e vire</span>
            </div>
            <h2 className="font-fredoka text-3xl leading-[1.08] font-semibold text-[#48105B] sm:text-5xl">
              A gente acredita que ideias não foram feitas para ficar guardadas.
            </h2>
            <p className="mt-3 text-left text-base leading-relaxed text-[#48105B]/82 sm:text-lg">
              Puxe as amostras pela bancada e vire os cartões para conhecer como
              produtos, soluções e experiências ganham forma por aqui — com curiosidade,
              troca e cuidado em cada detalhe.
            </p>
          </div>

          {/* Desktop Controls */}
          <div className="hidden flex-wrap items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={handleOrganizeToggle}
              className="inline-flex items-center gap-2 rounded-full bg-[#48105B] px-5 py-2.5 text-sm font-bold text-[#FFF8F2] shadow-tactile-btn cursor-pointer"
            >
              {isOrganized ? (
                <>
                  <Shuffle className="h-4 w-4 text-[#FF6B0A]" />
                  <span>Espalhar na mesa</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="h-4 w-4 text-[#FF6B0A]" />
                  <span>Organizar mesa</span>
                </>
              )}
            </button>

            {!isOrganized && (
              <button
                type="button"
                onClick={handleScatterFresh}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#48105B]/20 bg-[#FFF8F2] px-4 py-2.5 text-sm font-bold text-[#48105B] shadow-tactile-soft cursor-pointer"
              >
                <span>Realinhar pilha</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleFlipAll}
              className="inline-flex items-center gap-2 rounded-full border border-[#48105B]/20 bg-[#FFE1E9] px-4 py-2.5 text-sm font-bold text-[#48105B] shadow-tactile-soft cursor-pointer"
            >
              <RotateCw className="h-4 w-4" />
              <span>{allFlipped ? "Desvirar cartões" : "Virar todos"}</span>
            </button>
          </div>
        </div>

        {/* DESKTOP DRAG & PLAY ATELIER MAT */}
        <div
          ref={constraintsRef}
          className="bg-atelier-mat relative mt-10 hidden h-[570px] w-full overflow-hidden rounded-[2.5rem] border-2 border-[#48105B]/15 shadow-[inset_0_4px_24px_rgba(72,16,91,0.06)] lg:block"
        >
          {/* Corner Studio Cutting-Mat Markings */}
          <div className="pointer-events-none absolute top-5 left-6 flex items-center gap-3 text-xs font-bold text-[#48105B]/50">
            <span>Bancada Litti Lab • 96 × 57 cm</span>
            <span>•</span>
            <span>{flippedCount}/6 versos lidos</span>
          </div>
          <div className="pointer-events-none absolute right-6 bottom-5 flex items-center gap-2 text-xs font-bold text-[#48105B]/45">
            <FourPointSparkle size={12} fill="#FF3A6B" />
            <span>Arraste qualquer peça livremente ou clique para ler o verso</span>
          </div>

          {/* Center Subtle Watermark */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045]">
            <EncontroSymbol size={240} />
          </div>

          {WORKBENCH_PIECES.map((piece) => (
            <DraggableWorkbenchCard
              key={piece.id}
              piece={piece}
              isOrganized={isOrganized}
              layoutTrigger={layoutTrigger}
              isFlipped={!!flippedIds[piece.id]}
              zIndex={zMap[piece.id] || 1}
              constraintsRef={constraintsRef}
              onFocus={() => bringToFront(piece.id)}
              onToggleFlip={() => toggleFlip(piece.id)}
            />
          ))}
        </div>

        {/* MOBILE & TABLET TACTILE DECK / GRID */}
        <div className="mt-8 lg:hidden">
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFE1E9]/80 px-3 py-1 text-xs font-bold text-[#48105B]">
              {mobileGridMode
                ? "6 amostras alinhadas"
                : `${String(mobileIndex + 1).padStart(2, "0")} / ${String(
                    WORKBENCH_PIECES.length
                  ).padStart(2, "0")}`}
            </span>
            <button
              type="button"
              onClick={() => setMobileGridMode((v) => !v)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#48105B]/20 bg-[#FFE1E9] px-4 py-1.5 text-xs font-bold text-[#48105B]"
            >
              <Layers2 className="h-3.5 w-3.5" />
              <span>{mobileGridMode ? "Ver em baralho" : "Organizar mesa"}</span>
            </button>
          </div>

          {mobileGridMode ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WORKBENCH_PIECES.map((piece) => {
                const flipped = !!flippedIds[piece.id];
                return (
                  <div
                    key={piece.id}
                    onClick={() => toggleFlip(piece.id)}
                    className="perspective-1200 h-[235px] cursor-pointer"
                  >
                    <div
                      className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        flipped ? "rotate-y-180" : ""
                      }`}
                    >
                      <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#48105B]/16 bg-[#FFF8F2] p-4 shadow-paper">
                        <div className="h-[170px]">
                          <PieceFrontArtwork piece={piece} />
                        </div>
                        <div className="flex items-center justify-between border-t border-[#48105B]/10 pt-2 text-[11px] font-bold text-[#48105B]">
                          <span>{piece.tag}</span>
                          <span className="inline-flex items-center gap-1 text-[#48105B]">
                            <RotateCw className="h-3 w-3" /> Virar
                          </span>
                        </div>
                      </div>

                      <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl bg-[#48105B] p-5 text-[#FFF8F2] shadow-paper">
                        <EncontrosPattern
                          id={`mob-pat-${piece.id}`}
                          opacity={0.08}
                          variant="dark"
                        />
                        <div className="relative z-10">
                          <span className="text-[11px] font-bold text-[#FFE1E9]">
                            Bastidor • {piece.code}
                          </span>
                          <h4 className="mt-1 font-fredoka text-base font-semibold">
                            {piece.curiosityTitle}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-[#FFF8F2]/90">
                            {piece.curiosityBody}
                          </p>
                        </div>
                        <span className="relative z-10 text-[11px] font-semibold text-[#FFE1E9]">
                          {piece.materialSpec}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-atelier-mat overflow-hidden rounded-3xl border border-[#48105B]/15 p-5 shadow-inner">
              <p className="mb-4 text-center text-xs font-bold text-[#48105B]/70">
                Arraste pro lado ou toque para virar
              </p>
              <div className="relative mx-auto h-[250px] max-w-[300px]">
                {WORKBENCH_PIECES.map((piece, idx) => {
                  const offset =
                    (idx - mobileIndex + WORKBENCH_PIECES.length) %
                    WORKBENCH_PIECES.length;
                  if (offset > 2) return null;
                  const isTop = offset === 0;
                  const flipped = isTop && !!flippedIds[piece.id];

                  return (
                    <motion.div
                      key={piece.id}
                      drag={isTop ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.65}
                      onDragStart={() => {
                        mobileDraggedRef.current = true;
                      }}
                      onDragEnd={(_, info) => {
                        if (!isTop) return;
                        if (info.offset.x < -60 || info.velocity.x < -300) {
                          stepMobileCard(1);
                        } else if (info.offset.x > 60 || info.velocity.x > 300) {
                          stepMobileCard(-1);
                        }
                        setTimeout(() => {
                          mobileDraggedRef.current = false;
                        }, 80);
                      }}
                      animate={{
                        x: 0,
                        scale: 1 - offset * 0.05,
                        y: offset * 12,
                        rotate: offset === 0 ? 0 : offset % 2 === 0 ? -3 : 3,
                        opacity: 1 - offset * 0.22,
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      style={{
                        zIndex: 10 - offset,
                        touchAction: isTop ? "pan-y" : "auto",
                      }}
                      onClick={() => {
                        if (isTop && !mobileDraggedRef.current) {
                          toggleFlip(piece.id);
                        }
                      }}
                      className="perspective-1200 absolute inset-0 cursor-pointer select-none"
                    >
                      <div
                        className={`preserve-3d relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          flipped ? "rotate-y-180" : ""
                        }`}
                      >
                        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#48105B]/18 bg-[#FFF8F2] p-4 shadow-paper-lifted">
                          <div className="h-[180px]">
                            <PieceFrontArtwork piece={piece} />
                          </div>
                          <div className="flex items-center justify-between border-t border-[#48105B]/10 pt-2 text-xs font-bold text-[#48105B]">
                            <span>Toque no cartão para virar</span>
                            <RotateCw className="h-3.5 w-3.5" />
                          </div>
                        </div>

                        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl bg-[#48105B] p-5 text-[#FFF8F2] shadow-paper-lifted">
                          <div className="relative z-10">
                            <span className="rounded-full bg-[#FFF8F2]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#FFE1E9]">
                              {piece.code} • {piece.tag}
                            </span>
                            <h4 className="mt-2 font-fredoka text-lg font-semibold">
                              {piece.curiosityTitle}
                            </h4>
                            <p className="mt-2 text-xs leading-relaxed text-[#FFF8F2]/90">
                              {piece.curiosityBody}
                            </p>
                          </div>
                          <span className="relative z-10 text-[11px] font-semibold text-[#FFE1E9]">
                            {piece.materialSpec}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => stepMobileCard(-1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#48105B]/20 bg-[#FFF8F2] text-[#48105B] shadow-tactile-soft"
                  aria-label="Amostra anterior"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleFlip(WORKBENCH_PIECES[mobileIndex].id)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#48105B] px-5 py-2.5 text-xs font-bold text-[#FFF8F2] shadow-tactile-btn"
                >
                  <RotateCw className="h-3.5 w-3.5 text-[#FF6B0A]" />
                  <span>Virar amostra</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepMobileCard(1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#48105B]/20 bg-[#FFF8F2] text-[#48105B] shadow-tactile-soft"
                  aria-label="Próxima amostra"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
