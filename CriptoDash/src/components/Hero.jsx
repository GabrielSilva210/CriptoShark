const heroCss = `
/* traço do tubarão e da linha de preço sendo desenhados ao carregar */
.shark-draw {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: shark-draw 2.4s cubic-bezier(.45,.05,.25,1) .15s forwards;
}
.shark-draw-late { animation-delay: .9s; animation-duration: 1.8s; }
.shark-fade { opacity: 0; animation: shark-fade .8s ease-out 1.8s forwards; }

@keyframes shark-draw { to { stroke-dashoffset: 0; } }
@keyframes shark-fade { to { opacity: 1; } }
@keyframes hero-text-in {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
.hero-text-in { animation: hero-text-in .7s ease-out .1s both; }

@media (prefers-reduced-motion: reduce) {
  .shark-draw, .shark-fade, .hero-text-in { animation: none; }
  .shark-draw { stroke-dashoffset: 0; }
  .shark-fade { opacity: 1; }
}
`

/* Contorno do tubarão, nadando para a direita, de cauda a cauda */
const SHARK =
  'M372 132 C400 120 425 108 458 102 ' + // dorso até a base traseira da barbatana
  'C462 84 460 62 452 40 ' + // borda de trás da barbatana dorsal
  'C478 56 498 78 512 96 ' + // borda da frente da barbatana
  'C548 94 582 102 606 118 ' + // dorso até o focinho
  'C611 122 610 127 603 130 ' + // focinho
  'C592 136 578 140 560 142 ' + // queixo
  'C546 150 530 156 516 158 ' + // barriga até a nadadeira peitoral
  'C506 172 494 186 476 198 ' + // nadadeira peitoral (frente)
  'C482 182 484 168 482 158 ' + // nadadeira peitoral (trás)
  'C458 158 432 155 410 150 ' + // barriga
  'C404 158 398 164 390 168 ' + // nadadeira pélvica
  'C391 160 390 154 386 148 ' +
  'L372 144 ' + // pedúnculo da cauda
  'C358 156 346 170 332 186 ' + // lobo inferior da cauda
  'C336 170 342 152 350 138 ' +
  'C338 118 328 96 318 76 ' + // lobo superior da cauda
  'C338 96 356 116 372 132 Z'

const MOUTH = 'M600 132 C588 134 574 134 562 132'
const GILLS = ['M548 112 C545 120 545 128 548 136', 'M540 114 C537 121 537 129 540 137', 'M532 116 C529 123 529 130 532 138']
const LATERAL = 'M540 124 C500 126 450 132 392 140'

/* linha de preço que passa por trás do tubarão e sai acima do focinho */
const PRICE_IN = 'M60 228 L92 206 L108 214 L136 186 L150 196 L178 162 L196 170 L222 140 L246 152 L276 128 L300 136 L330 112'
/* mar fixo: ondas paradas, período de 120.
   Começam bem à esquerda do viewBox (x negativo): como o SVG ocupa a largura
   toda do hero e a arte fica alinhada à direita, essa parte aparece até a borda esquerda. */
const SEA_START = -3000
function wave(y, a) {
  let d = `M${SEA_START} ${y} Q${SEA_START + 30} ${y - a} ${SEA_START + 60} ${y}`
  for (let x = SEA_START + 120; x <= 720; x += 60) d += ` T${x} ${y}`
  return d
}
const SEA_BACK = wave(166, 6)
const SEA_FRONT = wave(190, 7)
const SEA_DEEP = wave(214, 5)

const PRICE_OUT = 'M616 104 L626 88 L636 96 L656 58'

function HeroArt() {
  return (
    <svg
      viewBox="0 0 660 240"
      preserveAspectRatio="xMaxYMid meet"
      aria-hidden="true"
      className="hero-art absolute inset-y-0 right-0 h-full w-full"
    >
      <defs>
        <radialGradient id="shark-glow" cx="0.72" cy="0.5" r="0.45">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="shark-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--app-bg-2)' }} />
          <stop offset="1" style={{ stopColor: 'var(--app-bg)' }} />
        </linearGradient>
        <linearGradient id="sea-tint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.1" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="sea-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--app-bg-2)' }} />
          <stop offset="1" style={{ stopColor: 'var(--app-bg)' }} />
        </linearGradient>
        <filter id="shark-neon" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="660" height="240" fill="url(#shark-glow)" />

      {/* água atrás do tubarão */}
      <path d={`${SEA_BACK} V240 H${SEA_START} Z`} fill="url(#sea-tint)" />
      <path d={SEA_BACK} className="hero-wave" fill="none" stroke="#3b82f6" strokeOpacity="0.35" strokeWidth="1.5" />

      <g fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#shark-neon)">
        <path className="shark-draw" pathLength="1" d={PRICE_IN} strokeOpacity="0.85" />

        {/* o corpo é preenchido com a cor do fundo para esconder a linha que passa por trás */}
        <path d={SHARK} fill="url(#shark-body)" stroke="none" />
        <path className="shark-draw" pathLength="1" d={SHARK} />

        <g className="shark-fade" strokeOpacity="0.7" strokeWidth="1.5">
          <path d={MOUTH} />
          {GILLS.map((d) => (
            <path key={d} d={d} />
          ))}
          <path d={LATERAL} strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="584" cy="116" r="2.6" />
        </g>

        <path className="shark-draw shark-draw-late" pathLength="1" d={PRICE_OUT} />
      </g>

      {/* água na frente: cobre a parte de baixo do tubarão e o começo da linha */}
      <path d={`${SEA_FRONT} V240 H${SEA_START} Z`} fill="url(#sea-front)" />
      <path d={`${SEA_FRONT} V240 H${SEA_START} Z`} fill="url(#sea-tint)" />
      <path d={SEA_FRONT} className="hero-wave" fill="none" stroke="#3b82f6" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" filter="url(#shark-neon)" />
      <path d={SEA_DEEP} className="hero-wave" fill="none" stroke="#3b82f6" strokeOpacity="0.3" strokeWidth="1.5" />
    </svg>
  )
}

function Hero() {
  return (
    <>
      <style>{heroCss}</style>
      <section className="relative isolate h-52 overflow-hidden border-b border-white/[0.06] bg-gradient-to-br from-(--app-bg) to-(--app-bg-2) sm:h-64">
        <HeroArt />

        {/* véu para manter o texto legível sobre a arte */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-(--app-bg) via-(--app-bg)/85 to-transparent sm:via-(--app-bg)/50"
          style={{
            maskImage: 'linear-gradient(to bottom, #000 60%, transparent 70%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 60%, transparent 70%)',
          }}
        />

        <div className="hero-text-in relative flex h-full flex-col justify-center px-8 pb-16">
          <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Bem-vindo ao
          </p>
          <h1 className="text-4xl font-extrabold leading-none tracking-tight text-white sm:text-6xl">
            Cripto<span className="text-blue-500">Shark</span>
          </h1>
          <p className="mt-3 max-w-sm text-sm text-slate-300 sm:text-base">
            Acompanhe as principais criptomoedas e fique por dentro de tudo o
            que acontece no mercado.
          </p>
        </div>
      </section>
    </>
  )
}

export default Hero
