import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Copy,
  Check,
  MessageCircle,
  RotateCw,
  Sparkles,
  Wand2,
} from "lucide-react";

const InstagramGlyph: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
import {
  LITTI_CONTACT,
  OCCASION_OPTIONS,
  UNIVERSE_OPTIONS,
  MOOD_OPTIONS,
  QUANTITY_OPTIONS,
  SPARK_PROMPTS,
} from "../data/littiData";
import {
  EncontrosPattern,
  FourPointSparkle,
  LittiSignature,
  EncontroSymbol,
} from "./BrandMark";

export interface IdeaFormState {
  occasion: string;
  universe: string;
  mood: string;
  quantity: string;
  clientName: string;
  dateHorizon: string;
  description: string;
  referenceProject?: string;
}

interface CreationStudioSectionProps {
  prefillData: {
    occasion: string;
    universe: string;
    mood: string;
    prompt: string;
    projectTitle?: string;
    timestamp: number;
  } | null;
}

/** Scalloped / Perforated Paper Edge SVG */
const PerforatedEdge: React.FC<{ position: "top" | "bottom" }> = ({ position }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none flex w-full justify-between overflow-hidden px-3 ${
      position === "top" ? "-mt-2.5" : "-mb-2.5"
    }`}
  >
    {Array.from({ length: 17 }).map((_, i) => (
      <span
        key={i}
        className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#48105B]/15 bg-[#FFE1E9]/65"
      />
    ))}
  </div>
);

export const CreationStudioSection: React.FC<CreationStudioSectionProps> = ({
  prefillData,
}) => {
  const [form, setForm] = useState<IdeaFormState>({
    occasion: "Presente ou brinde personalizado",
    universe: "Produtos, brindes e kits",
    mood: "Vibrante & Solar",
    quantity: "Peça única / até 5 un.",
    clientName: "",
    dateHorizon: "",
    description: "",
    referenceProject: undefined,
  });

  const [stampSpin, setStampSpin] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (prefillData) {
      setForm((prev) => ({
        ...prev,
        occasion: prefillData.occasion,
        universe: prefillData.universe,
        mood: prefillData.mood,
        description: prefillData.prompt,
        referenceProject: prefillData.projectTitle,
      }));
      setStampSpin((s) => s + 24);
      setCardFlipped(false);
      setToastMsg(
        prefillData.projectTitle
          ? `Ficha inspirada em “${prefillData.projectTitle}” carregada!`
          : "Ideia aplicada ao seu cartão!"
      );
      const t = setTimeout(() => setToastMsg(null), 4000);
      return () => clearTimeout(t);
    }
  }, [prefillData]);

  const updateField = <K extends keyof IdeaFormState>(
    key: K,
    value: IdeaFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setStampSpin((s) => s + 15);
  };

  const currentMood =
    MOOD_OPTIONS.find((m) => m.id === form.mood) || MOOD_OPTIONS[0];

  const buildSummaryText = () => {
    const lines = [
      "✦ Cartão-Ideia Litti Lab (@litti.lab)",
      "────────────────────────",
      form.clientName.trim() ? `• Nome: ${form.clientName.trim()}` : null,
      `• Momento: ${form.occasion}`,
      `• Universo: ${form.universe}`,
      `• Clima / Paleta: ${form.mood}`,
      `• Tiragem estimada: ${form.quantity}`,
      form.dateHorizon.trim() ? `• Para quando: ${form.dateHorizon.trim()}` : null,
      form.referenceProject ? `• Referência na vitrine: ${form.referenceProject}` : null,
      form.description.trim()
        ? `\n• Sobre a ideia:\n“${form.description.trim()}”`
        : "\n• Quero conversar para desenhar os detalhes dessa ideia!",
    ].filter(Boolean);

    return lines.join("\n");
  };

  const copyToClipboard = async (customToast?: string) => {
    const text = buildSummaryText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setToastMsg(
      customToast || "Ficha copiada! Agora é só colar na conversa com a Litti Lab."
    );
    setTimeout(() => setCopied(false), 2800);
    setTimeout(() => setToastMsg(null), 4200);
  };

  const handleInstagramStart = async () => {
    await copyToClipboard(
      `Copiamos sua ficha! Cole na DM do ${LITTI_CONTACT.instagramHandle} para continuar.`
    );
    window.open(LITTI_CONTACT.instagramUrl, "_blank", "noopener,noreferrer");
  };

  const handleWhatsAppShare = () => {
    const encoded = encodeURIComponent(buildSummaryText());
    const base = LITTI_CONTACT.whatsappNumber
      ? `https://wa.me/${LITTI_CONTACT.whatsappNumber}`
      : "https://wa.me/";
    window.open(`${base}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="criar-ideia"
      className="relative overflow-hidden bg-[#FFE1E9]/65 py-22 sm:py-30 border-t border-[#48105B]/10"
    >
      <EncontrosPattern id="studio-form-bg" opacity={0.07} variant="light" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FFF8F2] px-3.5 py-1 text-xs font-bold text-[#48105B] border border-[#48105B]/12">
            <Wand2 className="h-3.5 w-3.5 text-[#48105B]" />
            <span>Sua ideia é o começo • Atendimento próximo</span>
          </div>
          <h2 className="font-fredoka text-3xl leading-[1.08] font-semibold text-[#48105B] sm:text-5xl">
            Sua ideia é o começo. Vamos dar forma a ela?
          </h2>
          <p className="mt-3 text-left text-base leading-relaxed text-[#48105B]/85 sm:text-lg">
            Tudo bem ainda não ter uma ideia fechada. Monte seu cartão abaixo em poucos
            toques — às vezes, a forma aparece durante a conversa.
          </p>
        </div>

        {/* Toast Feedback Banner */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-[#48105B]/20 bg-[#48105B] px-4 py-2.5 text-sm font-bold text-[#FFF8F2] shadow-lg"
            >
              <FourPointSparkle size={13} fill="#FF6B0A" />
              <span>{toastMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Two-Column Creation Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* LEFT COLUMN: Tactile Chips & Story Inputs */}
          <div className="space-y-8 rounded-[2.25rem] border border-[#48105B]/14 bg-[#FFF8F2] p-6 shadow-paper sm:p-8 lg:col-span-7">
            {/* 01. Occasion */}
            <div>
              <label className="font-fredoka block text-lg font-semibold text-[#48105B]">
                01. O que você gostaria de criar ou viver?
              </label>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {OCCASION_OPTIONS.map((item) => {
                  const active = form.occasion === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => updateField("occasion", item)}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-[#48105B] text-[#FFF8F2] shadow-tactile-btn"
                          : "border border-[#48105B]/18 bg-[#FFF8F2] text-[#48105B] hover:bg-[#FFE1E9]/65"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02. Material Universe */}
            <div>
              <label className="font-fredoka block text-lg font-semibold text-[#48105B]">
                02. Qual caminho ou formato faz sentido agora?
              </label>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {UNIVERSE_OPTIONS.map((item) => {
                  const active = form.universe === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => updateField("universe", item)}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-[#48105B] text-[#FFF8F2] shadow-tactile-btn"
                          : "border border-[#48105B]/18 bg-[#FFF8F2] text-[#48105B] hover:bg-[#FFE1E9]/65"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03. Mood & Color Atmosphere */}
            <div>
              <label className="font-fredoka block text-lg font-semibold text-[#48105B]">
                03. Clima e paleta de partida
              </label>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {MOOD_OPTIONS.map((mood) => {
                  const active = form.mood === mood.id;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => updateField("mood", mood.id)}
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        active
                          ? "border-[#48105B] bg-[#FFE1E9]/75 shadow-sm ring-2 ring-[#48105B]/20"
                          : "border-[#48105B]/15 bg-[#FFF8F2] hover:border-[#48105B]/35"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#48105B]">
                          {mood.label}
                        </p>
                        <p className="mt-0.5 text-xs text-[#48105B]/75">
                          {mood.note}
                        </p>
                      </div>
                      <div className="flex shrink-0 -space-x-1.5 pt-0.5">
                        {mood.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="h-5 w-5 rounded-full border border-[#48105B]/25"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04. Quantity & Identification */}
            <div className="space-y-4">
              <div>
                <label className="font-fredoka block text-lg font-semibold text-[#48105B]">
                  04. Quantidade ou formato estimado
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {QUANTITY_OPTIONS.map((q) => {
                    const active = form.quantity === q;
                    return (
                      <button
                        key={q}
                        type="button"
                        onClick={() => updateField("quantity", q)}
                        className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-[#48105B] text-[#FFF8F2]"
                            : "border border-[#48105B]/18 bg-[#FFF8F2] text-[#48105B] hover:bg-[#FFE1E9]/60"
                        }`}
                      >
                        {q}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="litti-client-name"
                    className="block text-xs font-bold text-[#48105B]"
                  >
                    Seu nome ou marca (opcional)
                  </label>
                  <input
                    id="litti-client-name"
                    type="text"
                    value={form.clientName}
                    onChange={(e) => updateField("clientName", e.target.value)}
                    placeholder="Ex.: Clara / Estúdio Maré"
                    className="mt-1.5 w-full rounded-xl border border-[#48105B]/20 bg-[#FFF8F2] px-3.5 py-2.5 text-sm font-semibold text-[#48105B] placeholder:text-[#48105B]/40 focus:border-[#48105B] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="litti-date-horizon"
                    className="block text-xs font-bold text-[#48105B]"
                  >
                    Data ou horizonte ideal (opcional)
                  </label>
                  <input
                    id="litti-date-horizon"
                    type="text"
                    value={form.dateHorizon}
                    onChange={(e) => updateField("dateHorizon", e.target.value)}
                    placeholder="Ex.: Outubro / Sem pressa"
                    className="mt-1.5 w-full rounded-xl border border-[#48105B]/20 bg-[#FFF8F2] px-3.5 py-2.5 text-sm font-semibold text-[#48105B] placeholder:text-[#48105B]/40 focus:border-[#48105B] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 05. Story / Idea Textarea */}
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="litti-story-input"
                  className="font-fredoka block text-lg font-semibold text-[#48105B]"
                >
                  05. Conte um pouco da sua ideia ou referência
                </label>
              </div>
              <textarea
                id="litti-story-input"
                rows={3}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Quem vai receber? Tem algum tema, cor ou sensação que você gostaria de provocar?"
                className="mt-2.5 w-full rounded-2xl border border-[#48105B]/20 bg-[#FFF8F2] p-4 text-sm leading-relaxed text-[#48105B] placeholder:text-[#48105B]/42 focus:border-[#48105B] focus:outline-none"
              />

              {/* Clickable Spark Prompts */}
              <div className="mt-2.5">
                <span className="text-xs font-bold text-[#48105B]/70">
                  Precisa de faísca? Toque para preencher:
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SPARK_PROMPTS.map((sp, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => updateField("description", sp)}
                      className="rounded-xl border border-[#48105B]/14 bg-[#FFE1E9]/55 px-3 py-1.5 text-left text-xs font-semibold text-[#48105B] transition-colors hover:bg-[#FFE1E9] cursor-pointer"
                    >
                      “{sp}”
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile shortcut to jump straight to live preview card */}
            <div className="pt-1 lg:hidden">
              <a
                href="#cartao-ideia-preview"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#48105B]/20 bg-[#FFE1E9] px-5 py-3 text-sm font-bold text-[#48105B] shadow-tactile-soft"
              >
                <Sparkles className="h-4 w-4 text-[#FF6B0A]" />
                <span>Ver meu Cartão-Ideia ↓</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Live Order Card ("Cartão de Pedido Litti Lab") */}
          <div id="cartao-ideia-preview" className="scroll-mt-24 lg:sticky lg:top-28 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#48105B]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF6B0A]" />
                Prévia ao vivo do seu Cartão-Ideia
              </span>
              <button
                type="button"
                onClick={() => setCardFlipped((f) => !f)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F2] px-3 py-1 text-xs font-bold text-[#48105B] border border-[#48105B]/15 hover:bg-[#48105B] hover:text-[#FFF8F2] transition-colors cursor-pointer"
              >
                <RotateCw className="h-3 w-3" />
                <span>{cardFlipped ? "Ver frente da ficha" : "Espiar verso de seda"}</span>
              </button>
            </div>

            {/* 3D Flipping Physical Ticket Card */}
            <div className="perspective-1200">
              <div
                className={`preserve-3d relative transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  cardFlipped ? "rotate-y-180" : ""
                }`}
              >
                {/* FRONT OF ORDER CARD */}
                <motion.div
                  key={`${form.occasion}-${form.universe}-${form.mood}`}
                  initial={{ scale: 0.99 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className={`backface-hidden relative overflow-hidden rounded-[2rem] border-2 border-[#48105B]/20 bg-[#FFF8F2] shadow-paper-lifted ${
                    cardFlipped ? "pointer-events-none" : "pointer-events-auto"
                  }`}
                >
                  <PerforatedEdge position="top" />

                  {/* Dynamic Mood Top Ribbon */}
                  <div
                    className="h-2 w-full transition-colors duration-300"
                    style={{ backgroundColor: currentMood.cardAccent }}
                  />

                  {/* Subtle Pattern Header */}
                  <div className="relative border-b border-dashed border-[#48105B]/20 bg-[#FFE1E9]/45 px-6 py-5">
                    <EncontrosPattern
                      id="order-card-header"
                      opacity={0.14}
                      variant="color"
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <LittiSignature symbolSize={26} />
                        <p className="mt-1 text-[11px] font-bold text-[#48105B]/70">
                          Onde ideias encontram forma • Rio de Janeiro
                        </p>
                      </div>

                      {/* Rotary Live Studio Stamp */}
                      <motion.div
                        animate={{ rotate: stampSpin }}
                        transition={{ type: "spring", stiffness: 200, damping: 16 }}
                        className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed text-center"
                        style={{ borderColor: currentMood.stampColor }}
                      >
                        <FourPointSparkle size={12} fill={currentMood.stampColor} />
                        <span className="mt-0.5 text-[9px] leading-tight font-extrabold text-[#48105B]">
                          Feito
                          <br />
                          junto
                        </span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="space-y-4 px-6 py-5">
                    <div className="flex items-center justify-between border-b border-[#48105B]/10 pb-3">
                      <div>
                        <span className="block text-[11px] font-bold text-[#48105B]/60">
                          Preparado para
                        </span>
                        <span className="font-fredoka text-lg font-semibold text-[#48105B]">
                          {form.clientName.trim() || "Sua próxima surpresa"}
                        </span>
                      </div>
                      {form.dateHorizon.trim() && (
                        <div className="text-right">
                          <span className="block text-[11px] font-bold text-[#48105B]/60">
                            Horizonte
                          </span>
                          <span className="text-xs font-bold text-[#48105B]">
                            {form.dateHorizon}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Key Specs Grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-[#FFE1E9]/55 p-3">
                        <span className="block text-[11px] font-bold text-[#48105B]/65">
                          Momento
                        </span>
                        <span className="mt-0.5 block text-sm font-bold text-[#48105B]">
                          {form.occasion}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-[#FFE1E9]/55 p-3">
                        <span className="block text-[11px] font-bold text-[#48105B]/65">
                          Universo
                        </span>
                        <span className="mt-0.5 block text-sm font-bold text-[#48105B]">
                          {form.universe}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl border border-[#48105B]/12 bg-[#FFF8F2] px-3.5 py-2.5">
                      <div>
                        <span className="block text-[11px] font-bold text-[#48105B]/65">
                          Clima &amp; Tiragem
                        </span>
                        <span className="text-xs font-bold text-[#48105B]">
                          {form.mood} • {form.quantity}
                        </span>
                      </div>
                      <div className="flex -space-x-1">
                        {currentMood.swatches.map((hex, idx) => (
                          <span
                            key={idx}
                            className="h-4 w-4 rounded-full border border-[#48105B]/25"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    {form.referenceProject && (
                      <div className="rounded-xl border border-[#48105B]/15 bg-[#48105B]/6 px-3 py-2 text-xs font-bold text-[#48105B]">
                        Referência escolhida: {form.referenceProject}
                      </div>
                    )}

                    {/* Story Note Box */}
                    <div className="rounded-2xl border border-dashed border-[#48105B]/22 bg-[#FFF8F2] p-3.5">
                      <span className="block text-[11px] font-bold text-[#48105B]/65">
                        Notas da ideia
                      </span>
                      <p className="mt-1 text-left text-sm leading-relaxed text-[#48105B]/90 italic">
                        {form.description.trim()
                          ? `“${form.description.trim()}”`
                          : "“Sua ideia é o começo. Vamos pensar juntos em como dar forma a ela?”"}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#48105B] px-6 py-3 text-xs font-bold text-[#FFF8F2]">
                    <span>
                      {LITTI_CONTACT.instagramHandle} • {LITTI_CONTACT.whatsappDisplay}
                    </span>
                    <span className="text-[#FFE1E9]">Criar junto muda tudo.</span>
                  </div>

                  <PerforatedEdge position="bottom" />
                </motion.div>

                {/* BACK OF ORDER CARD (Tissue Paper Encontros Repetidos) */}
                <div
                  className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[2rem] border-2 border-[#48105B] bg-[#48105B] p-8 text-center text-[#FFF8F2] shadow-paper-lifted ${
                    cardFlipped ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <EncontrosPattern
                    id="order-card-verso"
                    opacity={0.15}
                    variant="color"
                  />
                  <span className="relative z-10 rounded-full bg-[#FFF8F2]/14 px-3.5 py-1 text-xs font-bold text-[#FFE1E9]">
                    Verso • Estampa Encontros Repetidos
                  </span>

                  <div className="relative z-10 flex flex-col items-center">
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF8F2] shadow-lg">
                      <EncontroSymbol size={42} />
                    </div>
                    <p className="font-fredoka max-w-xs text-2xl leading-snug font-semibold text-[#FFF8F2]">
                      “Onde ideias encontram forma. Criar junto muda tudo.”
                    </p>
                    <p className="mt-2 text-xs text-[#FFE1E9]/85">
                      Produtos, soluções e experiências criativas • Rio de Janeiro.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCardFlipped(false)}
                    className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F2] px-4 py-2 text-xs font-bold text-[#48105B] cursor-pointer"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>Voltar para a frente</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons Below Live Card */}
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#48105B] px-6 py-4 text-base font-bold text-[#FFF8F2] shadow-tactile-btn cursor-pointer"
              >
                <MessageCircle className="h-5 w-5 text-[#FF6B0A]" />
                <span>Conversar no WhatsApp • {LITTI_CONTACT.whatsappDisplay}</span>
              </button>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleInstagramStart}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#48105B]/20 bg-[#FFF8F2] px-4 py-3 text-sm font-bold text-[#48105B] shadow-tactile-soft cursor-pointer"
                >
                  <InstagramGlyph className="h-4 w-4 text-[#FF3A6B]" />
                  <span>Instagram {LITTI_CONTACT.instagramHandle}</span>
                </button>

                <button
                  type="button"
                  onClick={() => copyToClipboard()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#48105B]/20 bg-[#FFF8F2] px-4 py-3 text-sm font-bold text-[#48105B] shadow-tactile-soft cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#48105B]" />
                      <span>Ficha copiada!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar resumo</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
