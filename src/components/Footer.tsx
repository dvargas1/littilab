import React, { useState } from "react";
import { ArrowUp, MapPin } from "lucide-react";
import {
  EncontrosPattern,
  FourPointSparkle,
  LittiSignature,
} from "./BrandMark";

const BRAND_SWATCHES = [
  { name: "Rosa encontro", hex: "#FF3A6B" },
  { name: "Laranja surpresa", hex: "#FF6B0A" },
  { name: "Aubergine criação", hex: "#48105B" },
  { name: "Creme respiro", hex: "#FFF8F2" },
  { name: "Rosa acolhimento", hex: "#FFE1E9" },
];

export const Footer: React.FC = () => {
  const [hoveredSwatch, setHoveredSwatch] = useState<string>(
    "Cores com memória e presença."
  );

  return (
    <footer className="relative overflow-hidden bg-[#1E0B29] text-[#FFF8F2]">
      <EncontrosPattern id="footer-pattern" opacity={0.05} variant="dark" />

      {/* Top Ribbon */}
      <div className="flex h-2 w-full">
        <span className="h-full flex-1 bg-[#FF3A6B]" />
        <span className="h-full flex-1 bg-[#FF6B0A]" />
        <span className="h-full flex-1 bg-[#48105B]" />
        <span className="h-full flex-1 bg-[#FFE1E9]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Manifesto & Signature */}
          <div className="lg:col-span-6">
            <LittiSignature variant="light" symbolSize={42} />

            <p className="mt-6 font-fredoka max-w-md text-2xl leading-snug font-medium text-[#FFF8F2] sm:text-3xl">
              Um lugar para ideias ganharem vida.
            </p>

            <p className="mt-3 max-w-md text-left text-sm leading-relaxed text-[#FFE1E9]/85">
              Somos um laboratório de criação e experiências no Rio de Janeiro.
              Inspiramos, criamos e compartilhamos por meio de produtos, projetos,
              oficinas, workshops e encontros.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://www.instagram.com/litti.lab/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF3A6B] px-5 py-2.5 text-sm font-bold text-[#FFF8F2] transition-transform hover:-translate-y-0.5"
              >
                <span>@litti.lab no Instagram</span>
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF8F2]/15 bg-[#48105B]/60 px-4 py-2.5 text-xs font-semibold text-[#FFE1E9]">
                <MapPin className="h-3.5 w-3.5 text-[#FF6B0A]" />
                <span>Rio de Janeiro • Envios sob consulta</span>
              </span>
            </div>
          </div>

          {/* Middle Navigation */}
          <div className="sm:grid sm:grid-cols-2 sm:gap-8 lg:col-span-6">
            <div>
              <h3 className="font-fredoka text-lg font-semibold text-[#FFF8F2]">
                Frentes do laboratório
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  ["Litti Cria", "Produtos, presentes e projetos autorais"],
                  ["Litti Experiências", "Oficinas, workshops e encontros"],
                  ["Litti Desenvolve", "Soluções sob medida para marcas"],
                  ["Litti Comunidade", "Trocas e iniciativas colaborativas"],
                ].map(([name, detail]) => (
                  <li key={name} className="text-sm">
                    <span className="font-semibold text-[#FFE1E9]/90">
                      {name}
                    </span>
                    <p className="text-xs text-[#FFE1E9]/65">{detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 sm:mt-0">
              <h3 className="font-fredoka text-lg font-semibold text-[#FFF8F2]">
                Explorar o site
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="#mesa-atelie"
                    className="font-semibold text-[#FFE1E9]/80 transition-colors hover:text-[#FF6B0A]"
                  >
                    Materiais e técnicas
                  </a>
                </li>
                <li>
                  <a
                    href="#laboratorio"
                    className="font-semibold text-[#FFE1E9]/80 transition-colors hover:text-[#FF6B0A]"
                  >
                    Conheça o laboratório
                  </a>
                </li>
                <li>
                  <a
                    href="#criar-ideia"
                    className="font-semibold text-[#FFE1E9]/80 transition-colors hover:text-[#FF6B0A]"
                  >
                    Conte o que você quer criar
                  </a>
                </li>
              </ul>

              {/* Interactive Brand Palette Easter Egg */}
              <div className="mt-7 rounded-2xl border border-[#FFF8F2]/12 bg-[#48105B]/45 p-3.5">
                <div className="flex items-center gap-2">
                  {BRAND_SWATCHES.map((sw) => (
                    <button
                      key={sw.hex}
                      type="button"
                      onMouseEnter={() => setHoveredSwatch(`${sw.name} • ${sw.hex}`)}
                      onClick={() => setHoveredSwatch(`${sw.name} • ${sw.hex}`)}
                      aria-label={sw.name}
                      className="h-6 w-6 rounded-lg border border-[#FFF8F2]/25 transition-transform hover:scale-115 cursor-pointer"
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs font-semibold text-[#FFE1E9]/90">
                  {hoveredSwatch}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-top */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FFF8F2]/12 pt-6 text-xs text-[#FFE1E9]/70 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <FourPointSparkle size={12} fill="#FF6B0A" />
            <span>
              © {new Date().getFullYear()} Litti Lab • Criação possível na vida real.
            </span>
          </div>

          <a
            href="#topo"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF8F2]/18 bg-[#48105B]/70 px-4 py-2 text-xs font-bold text-[#FFF8F2] transition-transform hover:-translate-y-0.5"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#FF6B0A]" />
          </a>
        </div>
      </div>
    </footer>
  );
};
