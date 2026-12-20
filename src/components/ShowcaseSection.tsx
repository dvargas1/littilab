import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  Sparkles,
  Camera,
  Layers,
} from "lucide-react";
import {
  SHOWCASE_PROJECTS,
  type ShowcaseCategory,
  type ShowcaseProject,
} from "../data/littiData";
import {
  EncontroSymbol,
  EncontrosPattern,
  FourPointSparkle,
} from "./BrandMark";

const FILTER_CATEGORIES: ShowcaseCategory[] = [
  "Tudo",
  "Criar",
  "Experimentar",
  "Desenvolver",
  "Conectar",
];

/** Art-directed editorial lookbook frame (ready for real studio photography) */
const EditorialProjectVisual: React.FC<{
  variant: ShowcaseProject["visualVariant"];
  title: string;
  imageUrl?: string;
  large?: boolean;
}> = ({ variant, title, imageUrl, large = false }) => {
  const heightClass = large ? "h-64 sm:h-72" : "h-56 sm:h-64";

  if (imageUrl) {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[#48105B]/12 bg-[#FFE1E9]/40`}
      >
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  switch (variant) {
    case "caixa-hibrida":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[#48105B]/12 bg-gradient-to-br from-[#FFE1E9] via-[#FFF8F2] to-[#FFE1E9] p-5`}
        >
          <EncontrosPattern id="vis-hibrida" opacity={0.14} variant="color" />
          {/* Architectural Studio Frame */}
          <div className="relative z-10 flex h-full items-center justify-center">
            <div className="relative flex items-center gap-4">
              {/* Rigid Paper Box Cutout */}
              <div className="flex h-32 w-36 -rotate-3 flex-col justify-between rounded-2xl border-2 border-[#48105B]/20 bg-[#FFF8F2] p-3.5 shadow-paper">
                <span className="h-2 w-10 rounded-full bg-[#48105B]/20" />
                <div>
                  <p className="font-fredoka text-sm font-semibold text-[#48105B]">
                    Caixa 300g
                  </p>
                  <p className="text-[11px] font-semibold text-[#48105B]/70">
                    Luva &amp; berço
                  </p>
                </div>
              </div>

              {/* Overlapping 3D Relief Piece */}
              <div className="-ml-6 flex h-28 w-28 rotate-6 flex-col items-center justify-center rounded-3xl border-2 border-[#FF6B0A] bg-[#48105B] p-3 text-center text-[#FFF8F2] shadow-paper-lifted">
                <EncontroSymbol size={28} />
                <span className="mt-2 font-fredoka text-xs font-semibold text-[#FFF8F2]">
                  Peça 3D
                </span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F2]/92 px-3 py-1 text-[11px] font-bold text-[#48105B]">
            <Camera className="h-3 w-3 text-[#48105B]/70" />
            <span>Moldura editorial • Produtos, brindes &amp; kits</span>
          </div>
        </div>
      );

    case "relevo-3d":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden rounded-2xl bg-[#48105B] p-5 text-[#FFF8F2]`}
        >
          <EncontrosPattern id="vis-3d" opacity={0.08} variant="dark" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center">
            {/* Layered Polymer Tag Representation */}
            <div className="relative flex h-36 w-52 items-center justify-center">
              <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-[2rem] bg-[#1E0B29]" />
              <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-[2rem] bg-[#FF6B0A]" />
              <div className="relative flex h-full w-full flex-col items-center justify-center rounded-[2rem] border border-[#FFF8F2]/25 bg-[#FF3A6B] px-4 text-center shadow-lg">
                <span className="mb-1.5 h-3 w-3 rounded-full border-2 border-[#FFF8F2] bg-[#48105B]" />
                <span className="font-fredoka text-xl font-semibold text-[#FFF8F2]">
                  Seu Nome
                </span>
                <span className="mt-0.5 text-[11px] font-bold text-[#FFF8F2]/90">
                  Alto-relevo bicolor • 3D
                </span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#1E0B29]/85 px-3 py-1 text-[11px] font-bold text-[#FFE1E9]">
            <Camera className="h-3 w-3" />
            <span>Novos materiais &amp; impressão 3D</span>
          </div>
        </div>
      );

    case "mesa-celebracao":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[#48105B]/12 bg-[#FFE1E9]/75 p-5`}
        >
          <div className="relative z-10 flex h-full items-center justify-center gap-3">
            {/* Arch Menu Card */}
            <div className="flex h-40 w-28 flex-col items-center justify-between rounded-t-[999px] rounded-b-xl border border-[#48105B]/20 bg-[#FFF8F2] p-3 shadow-paper">
              <FourPointSparkle size={12} fill="#FF6B0A" className="mt-1" />
              <div className="space-y-1 text-center">
                  <span className="block font-fredoka text-xs font-semibold text-[#48105B]">
                    Oficina Criativa
                  </span>
                  <span className="mx-auto block h-1 w-12 rounded bg-[#48105B]/15" />
                  <span className="mx-auto block h-1 w-10 rounded bg-[#48105B]/15" />
                </div>
                <span className="text-[9px] font-bold text-[#48105B]/60">Litti Lab</span>
              </div>

              {/* Hands-on Workshop Badge */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-[6px] border-[#FF6B0A] bg-[#FFF8F2] shadow-md">
                  <span className="font-fredoka text-[10px] font-semibold text-[#48105B]">
                    Prática
                  </span>
                </div>
                <span className="rounded-lg bg-[#48105B] px-2.5 py-1 text-[10px] font-bold text-[#FFF8F2]">
                  Sob consulta
                </span>
              </div>
            </div>

            <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F2]/92 px-3 py-1 text-[11px] font-bold text-[#48105B]">
              <Camera className="h-3 w-3" />
              <span>Oficinas &amp; Experiências</span>
            </div>
        </div>
      );

    case "papelaria-identidade":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[#48105B]/12 bg-[#FFF8F2] p-5`}
        >
          <EncontrosPattern id="vis-papel" opacity={0.12} variant="color" />
          <div className="relative z-10 flex h-full items-center justify-center">
            <div className="relative h-36 w-48">
              <div className="absolute inset-0 -rotate-6 rounded-2xl bg-[#FF3A6B] shadow-md" />
              <div className="absolute inset-0 rotate-3 rounded-2xl bg-[#FFE1E9] border border-[#48105B]/15 shadow-md" />
              <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-[#48105B]/20 bg-[#FFF8F2] p-4 shadow-paper">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#48105B]/70">
                    Camadas em papel
                  </span>
                  <FourPointSparkle size={12} fill="#FF3A6B" />
                </div>
                <p className="font-fredoka text-base leading-snug font-semibold text-[#48105B]">
                  Corte limpo &amp; cor na massa
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FFE1E9] px-3 py-1 text-[11px] font-bold text-[#48105B]">
            <Camera className="h-3 w-3" />
            <span>Papelaria &amp; Celebrações</span>
          </div>
        </div>
      );

    case "objetos-bancada-3d":
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[#48105B]/15 bg-[#1E0B29] p-5 text-[#FFF8F2]`}
        >
          <div className="relative z-10 flex h-full items-center justify-center">
            {/* Geometric Architectural Tray & Stand */}
            <svg viewBox="0 0 220 130" className="h-36 w-52" aria-hidden="true">
              {/* Ribbed Tray Base */}
              <rect
                x="18"
                y="78"
                width="184"
                height="32"
                rx="16"
                fill="#FFE1E9"
              />
              {/* Vertical Card / Object Stand */}
              <rect
                x="46"
                y="22"
                width="64"
                height="66"
                rx="18"
                fill="#FF6B0A"
              />
              {/* Accent Sphere / Holder */}
              <circle cx="148" cy="58" r="24" fill="#FF3A6B" />
              <circle cx="148" cy="58" r="9" fill="#1E0B29" />
            </svg>
          </div>
          <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#48105B] px-3 py-1 text-[11px] font-bold text-[#FFF8F2]">
            <Camera className="h-3 w-3 text-[#FF6B0A]" />
            <span>Encontros, Grupos &amp; Colaborações</span>
          </div>
        </div>
      );

    case "kit-boas-vindas":
    default:
      return (
        <div
          className={`relative ${heightClass} w-full overflow-hidden rounded-2xl border border-[#48105B]/14 bg-gradient-to-tr from-[#48105B] via-[#3B0D4B] to-[#48105B] p-5 text-[#FFF8F2]`}
        >
          <EncontrosPattern id="vis-b2b" opacity={0.09} variant="dark" />
          <div className="relative z-10 flex h-full items-center justify-center gap-3">
            <div className="flex h-32 w-44 flex-col justify-between rounded-2xl border border-[#FFF8F2]/20 bg-[#FFF8F2] p-3.5 text-[#48105B] shadow-xl">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-[#FFE1E9] px-2 py-0.5 text-[10px] font-bold">
                  Série Marca
                </span>
                <EncontroSymbol size={18} />
              </div>
              <div>
                <p className="font-fredoka text-sm font-semibold">
                  Onde ideias encontram forma.
                </p>
              </div>
            </div>
            <div className="hidden sm:flex h-28 w-24 flex-col justify-between rounded-2xl bg-[#FF6B0A] p-3 text-[#1E0B29] shadow-lg">
              <FourPointSparkle size={14} fill="#1E0B29" />
              <span className="font-fredoka text-xs font-semibold leading-tight">
                Tag + Objeto 3D
              </span>
            </div>
          </div>

          <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F2]/15 px-3 py-1 text-[11px] font-bold text-[#FFF8F2] backdrop-blur-xs">
            <Camera className="h-3 w-3 text-[#FF6B0A]" />
            <span>Projetos Sob Medida &amp; Marcas</span>
          </div>
        </div>
      );
  }
};

/** Individual Showcase Card with 2.5D Spring Micro-Tilt */
const TiltProjectCard: React.FC<{
  project: ShowcaseProject;
  onSelect: (project: ShowcaseProject) => void;
}> = ({ project, onSelect }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 24 });
  const sy = useSpring(my, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-4, 4]);

  const spanClass =
    project.span === "wide"
      ? "md:col-span-2 lg:col-span-7"
      : project.span === "tall"
      ? "md:col-span-1 lg:col-span-5"
      : "md:col-span-1 lg:col-span-4";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      onClick={() => onSelect(project)}
      className={`group perspective-1200 flex cursor-pointer flex-col justify-between rounded-[2rem] border border-[#48105B]/14 bg-[#FFF8F2] p-4 shadow-paper transition-shadow duration-300 hover:border-[#48105B]/30 hover:shadow-paper-lifted sm:p-5 ${spanClass}`}
    >
      <div>
        <EditorialProjectVisual
          variant={project.visualVariant}
          title={project.title}
          imageUrl={project.imageUrl}
          large={project.span === "wide" || project.span === "tall"}
        />

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#FFE1E9] px-3 py-1 text-xs font-bold text-[#48105B]">
            {project.category}
          </span>
          <span className="rounded-full border border-[#48105B]/15 px-2.5 py-0.5 text-xs font-semibold text-[#48105B]/75">
            {project.secondaryTag}
          </span>
        </div>

        <h3 className="mt-3 font-fredoka text-xl leading-snug font-semibold text-[#48105B] transition-colors group-hover:text-[#48105B] sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-2 text-left text-sm leading-relaxed text-[#48105B]/80 sm:text-[15px]">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#48105B]/10 pt-3.5">
        <span className="text-xs font-bold text-[#48105B]/65">
          {project.materials.length} camadas personalizáveis
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#48105B]/8 px-3.5 py-1.5 text-xs font-bold text-[#48105B] transition-all group-hover:bg-[#48105B] group-hover:text-[#FFF8F2]">
          <span>Ver possibilidades</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
};

interface ShowcaseSectionProps {
  activeCategory: ShowcaseCategory;
  onCategoryChange: (category: ShowcaseCategory) => void;
  onPrefillIdea: (prefill: ShowcaseProject["prefill"], projectTitle: string) => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onPrefillIdea,
}) => {
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "Tudo"
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.category === activeCategory);

  const handleChooseProjectLine = (project: ShowcaseProject) => {
    onPrefillIdea(project.prefill, project.title);
    setSelectedProject(null);
    setTimeout(() => {
      const el = document.getElementById("criar-ideia");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  return (
    <section
      id="universo"
      className="relative bg-[#FFF8F2] py-22 sm:py-30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FFE1E9] px-3.5 py-1 text-xs font-bold text-[#48105B]">
            <Layers className="h-3.5 w-3.5" />
            <span>Os 4 pilares • Criar • Experimentar • Desenvolver • Conectar</span>
          </div>
          <h2 className="font-fredoka text-3xl leading-[1.08] font-semibold text-[#48105B] sm:text-5xl">
            Produtos, soluções e experiências criativas.
          </h2>
          <p className="mt-3 text-left text-base leading-relaxed text-[#48105B]/82 sm:text-lg">
            Filtre por pilar ou toque em qualquer cartão para conhecer o que incluímos,
            como funciona e o que personalizamos juntos.
          </p>
        </div>

        {/* Elastic Sliding Filter Bar (single horizontal swipe strip on mobile) */}
        <div
          role="tablist"
          aria-label="Filtrar frentes criativas"
          className="no-scrollbar mt-8 flex flex-nowrap items-center gap-2 overflow-x-auto rounded-full border border-[#48105B]/12 bg-[#FFE1E9]/55 p-2 sm:inline-flex"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`relative min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#FFF8F2]"
                    : "text-[#48105B]/80 hover:text-[#48105B]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="universeFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#48105B] shadow-md"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <TiltProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* BOTTOM SHEET (mobile) / SLIDE-OVER LATERAL DRAWER (desktop) */}
      <AnimatePresence>
        {selectedProject && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 bg-[#1E0B29]/55 backdrop-blur-xs"
            />

            {/* Mobile Bottom Sheet / Desktop Right Drawer */}
            <motion.aside
              initial={{ y: "100%", opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.9 }}
              transition={{ type: "spring", stiffness: 310, damping: 32 }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[88dvh] w-full flex-col overflow-y-auto rounded-t-[2rem] border-t border-[#48105B]/15 bg-[#FFF8F2] p-5 pb-8 shadow-2xl md:inset-y-0 md:right-0 md:left-auto md:max-h-none md:max-w-lg md:rounded-t-none md:rounded-l-[2rem] md:border-t-0 md:border-l md:p-8"
            >
              {/* Subtle mobile drag indicator pill */}
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1.5 w-12 shrink-0 rounded-full bg-[#48105B]/20 md:hidden"
              />

              {/* Top Close Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-[#48105B]/10">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#FFE1E9] px-3 py-1 text-xs font-bold text-[#48105B]">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs font-semibold text-[#48105B]/65">
                    {selectedProject.secondaryTag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#48105B]/15 bg-[#FFE1E9]/60 text-[#48105B] transition-colors hover:bg-[#48105B] hover:text-[#FFF8F2] cursor-pointer"
                  aria-label="Fechar detalhes"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Visual Header */}
              <div className="mt-5">
                <EditorialProjectVisual
                  variant={selectedProject.visualVariant}
                  title={selectedProject.title}
                  imageUrl={selectedProject.imageUrl}
                  large
                />
                <p className="mt-2 text-xs font-semibold text-[#48105B]/60">
                  {selectedProject.editorialNote}
                </p>
              </div>

              {/* Title & Summary */}
              <h3 className="mt-5 font-fredoka text-2xl leading-tight font-semibold text-[#48105B] sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-left text-base leading-relaxed text-[#48105B]/85">
                {selectedProject.summary}
              </p>

              {/* Ideal For Box */}
              <div className="mt-6 rounded-2xl border border-[#48105B]/12 bg-[#FFE1E9]/60 p-4">
                <p className="text-xs font-bold text-[#48105B]">
                  Quando faz todo sentido:
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#48105B]/90">
                  {selectedProject.idealFor}
                </p>
              </div>

              {/* Combination of Materials */}
              <div className="mt-6">
                <h4 className="font-fredoka text-lg font-semibold text-[#48105B]">
                  O que inclui / como funciona
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.materials.map((mat) => (
                    <li
                      key={mat}
                      className="flex items-start gap-2.5 text-sm text-[#48105B]/88"
                    >
                      <FourPointSparkle
                        size={13}
                        fill="#FF6B0A"
                        className="mt-1 shrink-0"
                      />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What Can Be Customized */}
              <div className="mt-6">
                <h4 className="font-fredoka text-lg font-semibold text-[#48105B]">
                  O que personalizamos juntos
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.customizable.map((cust) => (
                    <li
                      key={cust}
                      className="flex items-start gap-2.5 text-sm text-[#48105B]/88"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#48105B]" />
                      <span>{cust}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sticky Bottom CTA */}
              <div className="mt-8 pt-5 border-t border-[#48105B]/12">
                <button
                  type="button"
                  onClick={() => handleChooseProjectLine(selectedProject)}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#48105B] px-6 py-4 text-base font-bold text-[#FFF8F2] shadow-tactile-btn cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[#FF6B0A]" />
                  <span>Quero algo nessa linha</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};
