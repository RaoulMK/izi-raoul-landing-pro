import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1691927468546-7ab6d1c0e5c6?auto=format&fit=crop&w=2000&q=85";
const TEXTURE_IMAGE =
  "https://images.unsplash.com/photo-1754725941606-a676f3176bcc?auto=format&fit=crop&w=2000&q=80";

const SHUFFLER_ITEMS = [
  {
    id: "plateau-almadies",
    route: "Plateau → Almadies",
    eta: "34 MIN",
    courier: "Coursier #LX-14 · Corridor Corniche",
    badge: "EXPRESS",
  },
  {
    id: "point-e-pikine",
    route: "Point E → Pikine",
    eta: "29 MIN",
    courier: "Coursier #LX-08 · Voie Dégagement Nord",
    badge: "PRIORITAIRE",
  },
  {
    id: "yoff-medina",
    route: "Yoff → Médina",
    eta: "24 MIN",
    courier: "Coursier #LX-22 · Dispatch Direct",
    badge: "ACTIF",
  },
];

const TELEMETRY_LINES = [
  "[01] Coursier certifié assigné · Matricule #LX-408",
  "[02] Colis scellé & scanné · Point de collecte Plateau",
  "[03] Signature biométrique & preuve photo horodatée",
  "[04] Protocole client validé · Zéro rupture de chaîne",
];

const WEEK_DAYS = ["L", "M", "M", "J", "V", "S", "D"];
const SCHEDULE_TARGETS = [
  { dayIndex: 1, slot: "02:30 — Rotation Nuit Dakar" },
  { dayIndex: 4, slot: "14:15 — Pic Commercial Plateau" },
  { dayIndex: 6, slot: "23:45 — Permanence Week-End" },
];

const PRICING_TIERS = [
  {
    name: "Essentiel",
    subtitle: "Envois ponctuels & particuliers",
    price: "2 500",
    unit: "FCFA / course",
    featured: false,
    features: [
      "Collecte à Dakar en moins de 20 min",
      "Livraison rapide intra-muros (< 45 min)",
      "Lien de suivi GPS partagé par SMS",
      "Confirmation de remise instantanée",
    ],
  },
  {
    name: "Performance",
    subtitle: "PME, boutiques & e-commerce",
    price: "49 000",
    unit: "FCFA / pack 25 courses",
    featured: true,
    features: [
      "Priorité absolue sur les axes Plateau–Almadies",
      "Service professionnel avec scellé sécurisé",
      "Preuve photo HD & signature numérique",
      "Disponible 24/24 y compris week-ends",
    ],
  },
  {
    name: "Entreprise",
    subtitle: "Flotte dédiée & SLA sur mesure",
    price: "Sur devis",
    unit: "Volume illimité",
    featured: false,
    features: [
      "Coursiers dédiés aux couleurs de votre marque",
      "Tournées nocturnes & logistique 24/24",
      "Intégration API & facturation mensuelle",
      "Superviseur opérationnel dédié à Dakar",
    ],
  },
];

const PROTOCOL_STEPS = [
  {
    step: "01",
    title: "Enlèvement & Scellage Clinique",
    description:
      "Dès validation de votre demande, un coursier certifié collecte votre pli sous 15 minutes et applique un code de scellage unique.",
    visual: "orbit",
  },
  {
    step: "02",
    title: "Routage Dynamique Dakar",
    description:
      "Nos itinéraires contournent la congestion en temps réel de la VDN à la Corniche Ouest pour garantir une arrivée chronométrée.",
    visual: "laser",
  },
  {
    step: "03",
    title: "Remise Certifiée 24/24",
    description:
      "Chaque livraison s'achève par une signature numérique, une photo horodatée et un acquittement immédiat sur votre tableau de bord.",
    visual: "ecg",
  },
];

function DiagnosticShufflerCard() {
  const [cards, setCards] = useState(SHUFFLER_ITEMS);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const cycleManually = () => {
    setCards((prev) => {
      const next = [...prev];
      next.unshift(next.pop());
      return next;
    });
  };

  return (
    <div className="feature-card bg-[#F2F0E9] border border-[#2E4036]/15 rounded-[2rem] p-7 md:p-8 shadow-[0_24px_50px_-24px_rgba(46,64,54,0.22)] flex flex-col justify-between min-h-[380px]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2E4036] bg-[#2E4036]/10 px-3 py-1 rounded-full">
            <Zap className="w-3.5 h-3.5 text-[#CC5833]" />
            01 · Vitesse
          </span>
          <button
            type="button"
            onClick={cycleManually}
            className="font-mono text-[11px] text-[#2E4036]/70 hover:text-[#CC5833] transition-colors"
            title="Faire défiler"
          >
            CYCLER ↻
          </button>
        </div>

        <div
          className="relative h-44 w-full cursor-pointer select-none"
          onClick={cycleManually}
        >
          {cards.map((item, index) => {
            const translateY = index * 16;
            const scale = 1 - index * 0.05;
            const opacity = index === 0 ? 1 : index === 1 ? 0.85 : 0.6;
            const zIndex = 30 - index * 10;

            return (
              <div
                key={item.id}
                style={{
                  transform: `translateY(${translateY}px) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className={`shuffler-card absolute inset-x-0 top-0 rounded-[1.5rem] p-4 border ${
                  index === 0
                    ? "bg-[#2E4036] text-[#F2F0E9] border-[#2E4036] shadow-lg"
                    : "bg-[#EAE6DC] text-[#1A1A1A] border-[#2E4036]/15"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono text-[10px] tracking-widest px-2.5 py-0.5 rounded-full ${
                      index === 0
                        ? "bg-[#CC5833] text-[#F2F0E9]"
                        : "bg-[#2E4036]/10 text-[#2E4036]"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <span className="font-mono text-xs font-semibold">
                    {item.eta}
                  </span>
                </div>
                <p className="font-sans font-bold text-sm tracking-tight">
                  {item.route}
                </p>
                <p
                  className={`font-mono text-[11px] mt-1 ${
                    index === 0 ? "text-[#F2F0E9]/75" : "text-[#1A1A1A]/65"
                  }`}
                >
                  {item.courier}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#2E4036]/10">
        <h3 className="font-sans font-bold text-xl tracking-tight text-[#1A1A1A]">
          Livraison rapide
        </h3>
        <p className="text-sm text-[#1A1A1A]/70 mt-1.5 leading-relaxed">
          Acheminement express à travers tout Dakar avec allocation dynamique du
          coursier le plus proche.
        </p>
      </div>
    </div>
  );
}

function TelemetryTypewriterCard() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const currentLine = TELEMETRY_LINES[lineIdx];
    if (charIdx < currentLine.length) {
      const timeout = setTimeout(() => {
        setCharIdx((c) => c + 1);
      }, 34);
      return () => clearTimeout(timeout);
    }

    const pause = setTimeout(() => {
      setHistory((prev) => [...prev.slice(-2), currentLine]);
      setLineIdx((i) => (i + 1) % TELEMETRY_LINES.length);
      setCharIdx(0);
    }, 1450);

    return () => clearTimeout(pause);
  }, [charIdx, lineIdx]);

  const activeText = TELEMETRY_LINES[lineIdx].slice(0, charIdx);

  return (
    <div className="feature-card bg-[#F2F0E9] border border-[#2E4036]/15 rounded-[2rem] p-7 md:p-8 shadow-[0_24px_50px_-24px_rgba(46,64,54,0.22)] flex flex-col justify-between min-h-[380px]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2E4036] bg-[#2E4036]/10 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#CC5833]" />
            02 · Rigueur
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#2E4036]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CC5833] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CC5833]" />
            </span>
            Flux en Direct
          </span>
        </div>

        <div className="bg-[#1A1A1A] text-[#F2F0E9] rounded-[1.5rem] p-5 h-44 flex flex-col justify-between font-mono text-xs overflow-hidden border border-[#2E4036]/30">
          <div className="flex items-center justify-between text-[10px] text-[#F2F0E9]/45 pb-2 border-b border-white/10">
            <span>TERMINAL · PROT-DKR</span>
            <span>TLS-256</span>
          </div>

          <div className="space-y-1.5 my-auto py-2">
            {history.map((line, i) => (
              <p
                key={`${i}-${line.slice(0, 8)}`}
                className="text-[#F2F0E9]/45 truncate"
              >
                {line}
              </p>
            ))}
            <p className="text-[#F2F0E9] leading-relaxed">
              <span className="text-[#CC5833] mr-1">&gt;</span>
              {activeText}
              <span className="inline-block w-2 h-3.5 bg-[#CC5833] ml-1 align-middle cursor-blink" />
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#2E4036]/10">
        <h3 className="font-sans font-bold text-xl tracking-tight text-[#1A1A1A]">
          Service professionnel
        </h3>
        <p className="text-sm text-[#1A1A1A]/70 mt-1.5 leading-relaxed">
          Coursiers en uniforme, scellage inviolable et traçabilité numérique
          certifiée à chaque étape.
        </p>
      </div>
    </div>
  );
}

function ProtocolSchedulerCard() {
  const [targetIdx, setTargetIdx] = useState(0);
  const [activeDay, setActiveDay] = useState(1);
  const [pressingDay, setPressingDay] = useState(null);
  const [savedPulse, setSavedPulse] = useState(false);
  const [cursorStyle, setCursorStyle] = useState({
    x: 24,
    y: 24,
    opacity: 0,
    scale: 1,
  });

  useEffect(() => {
    let cancelled = false;

    const runSequence = () => {
      const currentTarget = SCHEDULE_TARGETS[targetIdx];
      const dayX = 20 + currentTarget.dayIndex * 38;

      setSavedPulse(false);
      setCursorStyle({ x: 16, y: 12, opacity: 1, scale: 1 });

      const t1 = setTimeout(() => {
        if (cancelled) return;
        setCursorStyle({ x: dayX, y: 54, opacity: 1, scale: 1 });
      }, 450);

      const t2 = setTimeout(() => {
        if (cancelled) return;
        setPressingDay(currentTarget.dayIndex);
        setCursorStyle({ x: dayX, y: 54, opacity: 1, scale: 0.9 });
      }, 1150);

      const t3 = setTimeout(() => {
        if (cancelled) return;
        setPressingDay(null);
        setActiveDay(currentTarget.dayIndex);
        setCursorStyle({ x: dayX, y: 54, opacity: 1, scale: 1 });
      }, 1450);

      const t4 = setTimeout(() => {
        if (cancelled) return;
        setCursorStyle({ x: 225, y: 126, opacity: 1, scale: 1 });
      }, 2050);

      const t5 = setTimeout(() => {
        if (cancelled) return;
        setSavedPulse(true);
        setCursorStyle({ x: 225, y: 126, opacity: 1, scale: 0.9 });
      }, 2650);

      const t6 = setTimeout(() => {
        if (cancelled) return;
        setCursorStyle({ x: 225, y: 126, opacity: 0, scale: 1 });
      }, 3150);

      const t7 = setTimeout(() => {
        if (cancelled) return;
        setTargetIdx((prev) => (prev + 1) % SCHEDULE_TARGETS.length);
      }, 4100);

      return [t1, t2, t3, t4, t5, t6, t7];
    };

    const timers = runSequence();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [targetIdx]);

  return (
    <div className="feature-card bg-[#F2F0E9] border border-[#2E4036]/15 rounded-[2rem] p-7 md:p-8 shadow-[0_24px_50px_-24px_rgba(46,64,54,0.22)] flex flex-col justify-between min-h-[380px]">
      <div>
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#2E4036] bg-[#2E4036]/10 px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-[#CC5833]" />
            03 · Continuité
          </span>
          <span className="font-mono text-[11px] text-[#2E4036]/80">
            24H / 24 · 7J / 7
          </span>
        </div>

        <div className="relative bg-[#EAE6DC] rounded-[1.5rem] p-5 h-44 flex flex-col justify-between border border-[#2E4036]/10 overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#2E4036]/75">
              Planification Continue
            </span>
            <span className="font-mono text-[10px] text-[#CC5833] font-semibold">
              {SCHEDULE_TARGETS[targetIdx].slot}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 my-2">
            {WEEK_DAYS.map((day, idx) => {
              const isActive = activeDay === idx;
              const isPressed = pressingDay === idx;
              return (
                <button
                  key={`${day}-${idx}`}
                  type="button"
                  onClick={() => setActiveDay(idx)}
                  style={{
                    transform: isPressed ? "scale(0.95)" : "scale(1)",
                  }}
                  className={`h-10 rounded-xl font-mono text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-[#CC5833] text-[#F2F0E9] shadow-md"
                      : "bg-[#F2F0E9] text-[#1A1A1A]/75 border border-[#2E4036]/10 hover:border-[#2E4036]/30"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[11px] text-[#2E4036]/70">
              {savedPulse ? "Créneau confirmé ✓" : "Rotation prête"}
            </span>
            <span
              className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-medium transition-all duration-300 ${
                savedPulse
                  ? "bg-[#2E4036] text-[#F2F0E9] scale-95"
                  : "bg-[#1A1A1A] text-[#F2F0E9]"
              }`}
            >
              Sauvegarder
            </span>
          </div>

          {/* Animated SVG Cursor */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute top-0 left-0 z-20 transition-all duration-500 ease-out drop-shadow-md"
            style={{
              transform: `translate(${cursorStyle.x}px, ${cursorStyle.y}px) scale(${cursorStyle.scale})`,
              opacity: cursorStyle.opacity,
            }}
          >
            <path
              d="M4 3L19 10.5L12.5 13L10 19.5L4 3Z"
              fill="#1A1A1A"
              stroke="#F2F0E9"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#2E4036]/10">
        <h3 className="font-sans font-bold text-xl tracking-tight text-[#1A1A1A]">
          Disponible 24/24
        </h3>
        <p className="text-sm text-[#1A1A1A]/70 mt-1.5 leading-relaxed">
          Permanence de jour comme de nuit, week-ends et jours fériés inclus sur
          l’ensemble de Dakar.
        </p>
      </div>
    </div>
  );
}

function ProtocolVisual({ type }) {
  if (type === "orbit") {
    return (
      <div className="relative w-56 h-56 md:w-72 md:h-72 flex items-center justify-center">
        <svg viewBox="0 0 240 240" className="w-full h-full">
          <g className="origin-center spin-slow">
            <circle
              cx="120"
              cy="120"
              r="96"
              fill="none"
              stroke="#2E4036"
              strokeWidth="1.5"
              strokeDasharray="8 8"
              opacity="0.45"
            />
            <circle cx="120" cy="24" r="5" fill="#CC5833" />
            <circle cx="216" cy="120" r="4" fill="#2E4036" />
          </g>
          <g className="origin-center spin-slow-reverse">
            <circle
              cx="120"
              cy="120"
              r="66"
              fill="none"
              stroke="#CC5833"
              strokeWidth="1.5"
              strokeDasharray="18 10"
              opacity="0.8"
            />
            <rect
              x="114"
              y="48"
              width="12"
              height="12"
              rx="3"
              fill="#2E4036"
            />
          </g>
          <circle
            cx="120"
            cy="120"
            r="34"
            fill="#2E4036"
            fillOpacity="0.12"
            stroke="#2E4036"
            strokeWidth="1.5"
          />
          <circle cx="120" cy="120" r="8" fill="#CC5833" />
        </svg>
      </div>
    );
  }

  if (type === "laser") {
    const dots = Array.from({ length: 48 });
    return (
      <div className="relative w-64 md:w-80 h-48 rounded-[1.5rem] bg-[#1A1A1A] p-6 overflow-hidden border border-[#2E4036]/40">
        <div className="grid grid-cols-8 gap-3 h-full items-center justify-items-center">
          {dots.map((_, idx) => (
            <span
              key={idx}
              className={`w-2 h-2 rounded-full ${
                idx % 7 === 0
                  ? "bg-[#CC5833]"
                  : idx % 3 === 0
                  ? "bg-[#F2F0E9]/60"
                  : "bg-[#2E4036]"
              }`}
            />
          ))}
        </div>
        <div className="laser-line absolute inset-x-0 top-3 h-0.5 bg-gradient-to-r from-transparent via-[#CC5833] to-transparent shadow-[0_0_16px_4px_rgba(204,88,51,0.75)]" />
      </div>
    );
  }

  return (
    <div className="relative w-64 md:w-80 h-48 rounded-[1.5rem] bg-[#1A1A1A] p-5 flex flex-col justify-between overflow-hidden border border-[#2E4036]/40">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#F2F0E9]/55">
        <span>SIGNAL TÉLÉMÉTRIE</span>
        <span className="text-[#CC5833]">24/24 ACTIF</span>
      </div>
      <svg viewBox="0 0 300 100" className="w-full h-24">
        <path
          d="M0 55 L45 55 L60 55 L72 25 L86 82 L100 16 L114 74 L126 55 L175 55 L190 42 L202 68 L216 55 L300 55"
          fill="none"
          stroke="#2E4036"
          strokeWidth="2"
          opacity="0.35"
        />
        <path
          d="M0 55 L45 55 L60 55 L72 25 L86 82 L100 16 L114 74 L126 55 L175 55 L190 42 L202 68 L216 55 L300 55"
          fill="none"
          stroke="#CC5833"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ecg-path"
        />
      </svg>
      <div className="font-mono text-[10px] text-[#F2F0E9]/45">
        LATENCE DISPATCH : 1.8s · DAKAR RÉSEAU
      </div>
    </div>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

function QuoteModal({ onClose, initialPlan }) {
  const [plan, setPlan] = useState(initialPlan || "Performance");
  const [pickup, setPickup] = useState("Plateau");
  const [dropoff, setDropoff] = useState("Les Almadies");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1A1A1A]/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Demander un devis LivrExpress"
    >
      <div className="relative w-full max-w-lg bg-[#F2F0E9] text-[#1A1A1A] rounded-[2.5rem] p-7 md:p-9 shadow-2xl border border-[#2E4036]/20">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#2E4036]/10 hover:bg-[#2E4036] hover:text-[#F2F0E9] flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <span className="font-mono text-xs uppercase tracking-widest text-[#CC5833]">
              Dispatch LivrExpress · 24/24
            </span>
            <h3 className="font-sans font-bold text-2xl md:text-3xl tracking-tight mt-2">
              Demander un devis
            </h3>
            <p className="text-sm text-[#1A1A1A]/70 mt-1">
              Estimation immédiate et prise en charge prioritaire partout à
              Dakar.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#2E4036] mb-1.5">
                  Formule souhaitée
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Essentiel", "Performance", "Entreprise"].map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setPlan(tier)}
                      className={`py-2.5 px-3 rounded-2xl text-xs font-semibold transition-all ${
                        plan === tier
                          ? "bg-[#2E4036] text-[#F2F0E9]"
                          : "bg-[#EAE6DC] text-[#1A1A1A]/75 hover:bg-[#2E4036]/15"
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#2E4036] mb-1.5">
                    Zone d’enlèvement
                  </label>
                  <select
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full rounded-2xl bg-[#EAE6DC] border border-[#2E4036]/15 px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#CC5833]"
                  >
                    <option>Plateau</option>
                    <option>Point E / Fann</option>
                    <option>Les Almadies</option>
                    <option>Mermoz / Sacré-Cœur</option>
                    <option>Yoff / Ngor</option>
                    <option>Pikine / Guédiawaye</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#2E4036] mb-1.5">
                    Destination
                  </label>
                  <select
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="w-full rounded-2xl bg-[#EAE6DC] border border-[#2E4036]/15 px-4 py-3 text-sm font-medium focus:outline-none focus:border-[#CC5833]"
                  >
                    <option>Les Almadies</option>
                    <option>Plateau</option>
                    <option>Parcelles Assainies</option>
                    <option>Médina</option>
                    <option>Diamniadio</option>
                    <option>Rufisque</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs uppercase tracking-wider text-[#2E4036] mb-1.5">
                  Téléphone ou WhatsApp (Sénégal)
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+221 77 000 00 00"
                  className="w-full rounded-2xl bg-[#EAE6DC] border border-[#2E4036]/15 px-4 py-3 text-sm font-mono focus:outline-none focus:border-[#CC5833]"
                />
              </div>

              <button
                type="submit"
                className="btn-magnetic w-full mt-2 py-4 px-6 rounded-full bg-[#CC5833] text-[#F2F0E9] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <span className="btn-slider bg-[#2E4036] rounded-full" />
                <span className="relative z-10 flex items-center gap-2">
                  Valider ma demande de devis
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#2E4036]/15 text-[#2E4036] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#CC5833]" />
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#2E4036]">
              Requête Enregistrée · Formule {plan}
            </span>
            <h4 className="font-sans font-bold text-2xl mt-2">
              Devis en cours d’édition
            </h4>
            <p className="text-sm text-[#1A1A1A]/75 mt-2 leading-relaxed">
              Trajet <span className="font-semibold">{pickup}</span> →{" "}
              <span className="font-semibold">{dropoff}</span>. Un coordinateur
              LivrExpress vous contacte sur{" "}
              <span className="font-mono font-semibold">{phone}</span> sous 5
              minutes.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-7 py-3 rounded-full bg-[#2E4036] text-[#F2F0E9] text-sm font-semibold"
            >
              Retour au site
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const protocolSectionRef = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Performance");

  const openQuoteModal = (planName = "Performance") => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavScrolled(!entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero staggered entrance
      gsap.from(".hero-stagger", {
        y: 40,
        opacity: 0,
        duration: 1.0,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Features cards entrance
      gsap.from(".feature-card", {
        y: 44,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#fonctionnalites",
          start: "top 80%",
          once: true,
        },
      });

      // Philosophy parallax image
      gsap.to(".philosophy-parallax", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: "#manifeste",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Philosophy word-by-word reveal
      gsap.from(".manifest-word", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#manifeste",
          start: "top 72%",
          once: true,
        },
      });

      // Protocol sticky stacking cards
      const protocolCards = gsap.utils.toArray(".protocol-card");
      protocolCards.forEach((card, idx) => {
        const isLast = idx === protocolCards.length - 1;
        ScrollTrigger.create({
          trigger: card,
          start: "top 14%",
          endTrigger: protocolSectionRef.current,
          end: "bottom bottom",
          pin: true,
          pinSpacing: false,
        });

        if (!isLast) {
          const nextCard = protocolCards[idx + 1];
          gsap.to(card, {
            scale: 0.9,
            filter: "blur(20px)",
            opacity: 0.5,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: nextCard,
              start: "top 85%",
              end: "top 18%",
              scrub: true,
            },
          });
        }
      });

      // Pricing cards entrance
      gsap.from(".pricing-card", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#tarifs",
          start: "top 80%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const manifestStatement =
    "Nous nous concentrons sur :".split(" ");
  const manifestHighlight = "la précision chronométrée.".split(" ");

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#F2F0E9] text-[#1A1A1A]">
      {/* Global SVG noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* A. NAVBAR — L'Île Flottante */}
      <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl">
        <nav
          className={`flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full border transition-all duration-500 ${
            navScrolled
              ? "bg-[#F2F0E9]/70 backdrop-blur-xl text-[#1A1A1A] border-[#2E4036]/15 shadow-[0_12px_40px_-12px_rgba(26,26,26,0.18)]"
              : "bg-transparent text-[#F2F0E9] border-white/20"
          }`}
        >
          <a
            href="#hero-section"
            className="link-lift flex items-center gap-2.5 font-sans font-bold tracking-tight text-base sm:text-lg"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#CC5833]" />
            LivrExpress
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a href="#fonctionnalites" className="link-lift opacity-85 hover:opacity-100">
              Fonctionnalités
            </a>
            <a href="#manifeste" className="link-lift opacity-85 hover:opacity-100">
              Philosophie
            </a>
            <a href="#protocole" className="link-lift opacity-85 hover:opacity-100">
              Protocole
            </a>
            <a href="#tarifs" className="link-lift opacity-85 hover:opacity-100">
              Tarifs
            </a>
          </div>

          <button
            type="button"
            onClick={() => openQuoteModal("Performance")}
            className="btn-magnetic px-4 sm:px-5 py-2 rounded-full bg-[#CC5833] text-[#F2F0E9] text-xs sm:text-sm font-semibold shadow-md"
          >
            <span className="btn-slider bg-[#2E4036] rounded-full" />
            <span className="relative z-10 flex items-center gap-1.5">
              Demander un devis
              <ArrowUpRight className="w-3.5 h-3.5 hidden sm:inline" />
            </span>
          </button>
        </nav>
      </header>

      {/* B. SECTION HERO — Le Plan d'Ouverture */}
      <section
        id="hero-section"
        ref={heroRef}
        className="relative h-[100dvh] min-h-[680px] w-full overflow-hidden flex flex-col justify-end bg-[#2E4036]"
      >
        <img
          src={HERO_IMAGE}
          alt="Forêt sombre et mousse organique illustrant la précision naturelle de LivrExpress"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#2E4036]/75 to-[#1A1A1A]/40" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pb-14 md:pb-20">
          <div className="max-w-4xl">
            <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F2F0E9]/10 backdrop-blur-md border border-[#F2F0E9]/20 mb-6">
              <MapPin className="w-3.5 h-3.5 text-[#CC5833]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F2F0E9]">
                Dakar · Dispatch Actif 24/24
              </span>
            </div>

            <h1 className="text-[#F2F0E9]">
              <span className="hero-stagger block font-sans font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#F2F0E9]/90 mb-1 sm:mb-2">
                La logistique urbaine est le
              </span>
              <span className="hero-stagger block font-serif italic font-semibold text-6xl sm:text-8xl md:text-[8.5rem] leading-[0.88] tracking-tight text-[#F2F0E9]">
                Flux vital.
              </span>
            </h1>

            <p className="hero-stagger mt-6 max-w-xl text-base sm:text-lg text-[#F2F0E9]/80 leading-relaxed font-normal">
              LivrExpress — entreprise de livraison rapide à Dakar. Service
              professionnel, suivi millimétré et disponibilité continue 24/24.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openQuoteModal("Performance")}
                className="btn-magnetic px-7 py-4 rounded-full bg-[#CC5833] text-[#F2F0E9] font-semibold text-sm sm:text-base shadow-xl"
              >
                <span className="btn-slider bg-[#1A1A1A] rounded-full" />
                <span className="relative z-10 flex items-center gap-2.5">
                  Demander un devis
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              <a
                href="#fonctionnalites"
                className="link-lift inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#F2F0E9]/10 backdrop-blur-md border border-[#F2F0E9]/20 text-[#F2F0E9] text-sm font-medium hover:bg-[#F2F0E9]/20"
              >
                <Navigation className="w-4 h-4 text-[#CC5833]" />
                Explorer l’instrument
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* C. FONCTIONNALITÉS — Artefacts Fonctionnels Interactifs */}
      <section
        id="fonctionnalites"
        className="py-20 md:py-28 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#CC5833]">
              Télémétrie & Engagement
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#1A1A1A] mt-3">
              Trois piliers,{" "}
              <span className="font-serif italic font-semibold text-[#2E4036]">
                mesurés en direct.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#1A1A1A]/70 leading-relaxed">
            Chaque course à Dakar est pilotée comme une opération clinique :
            vitesse, tenue professionnelle et continuité 24/24.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <DiagnosticShufflerCard />
          <TelemetryTypewriterCard />
          <ProtocolSchedulerCard />
        </div>
      </section>

      {/* D. PHILOSOPHIE — Le Manifeste */}
      <section
        id="manifeste"
        className="relative mx-3 sm:mx-6 md:mx-10 rounded-[2.5rem] md:rounded-[3rem] bg-[#1A1A1A] text-[#F2F0E9] overflow-hidden py-24 md:py-36 px-6 sm:px-12 md:px-20"
      >
        <img
          src={TEXTURE_IMAGE}
          alt="Texture organique de fougères et mousse sombre"
          className="philosophy-parallax absolute -top-24 inset-x-0 w-full h-[135%] object-cover opacity-20 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/75 via-[#1A1A1A]/55 to-[#1A1A1A]/90 pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#CC5833] block mb-8">
            Manifeste Opérationnel · Dakar
          </span>

          <p className="manifest-word text-lg sm:text-xl md:text-2xl text-[#F2F0E9]/65 font-normal max-w-3xl leading-relaxed mb-10">
            La plupart des services de livraison se concentrent sur :{" "}
            <span className="text-[#F2F0E9]/90">
              l’accumulation de courses et des délais approximatifs.
            </span>
          </p>

          <h2 className="font-serif italic font-semibold text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-tight">
            {manifestStatement.map((word, idx) => (
              <span
                key={`ms-${idx}`}
                className="manifest-word inline-block mr-3 md:mr-4 text-[#F2F0E9]"
              >
                {word}
              </span>
            ))}
            {manifestHighlight.map((word, idx) => (
              <span
                key={`mh-${idx}`}
                className="manifest-word inline-block mr-3 md:mr-4 text-[#CC5833]"
              >
                {word}
              </span>
            ))}
          </h2>
        </div>
      </section>

      {/* E. PROTOCOLE — Archive Empilée Sticky */}
      <section
        id="protocole"
        ref={protocolSectionRef}
        className="relative py-20 md:py-28 px-4 sm:px-8 md:px-14 max-w-6xl mx-auto"
      >
        <div className="mb-12 md:mb-16 px-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#CC5833]">
            Méthodologie LivrExpress
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#1A1A1A] mt-3">
            Protocole d’expédition{" "}
            <span className="font-serif italic font-semibold text-[#2E4036]">
              en 3 séquences.
            </span>
          </h2>
        </div>

        <div className="space-y-12 pb-36 md:pb-52">
          {PROTOCOL_STEPS.map((item) => (
            <div
              key={item.step}
              className="protocol-card w-full min-h-[460px] md:min-h-[520px] rounded-[2.5rem] md:rounded-[3rem] bg-[#EAE6DC] border border-[#2E4036]/20 shadow-[0_30px_70px_-24px_rgba(26,26,26,0.22)] p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 will-change-transform"
            >
              <div className="max-w-lg">
                <span className="inline-block font-mono text-sm font-semibold tracking-widest text-[#CC5833] bg-[#CC5833]/10 px-4 py-1.5 rounded-full mb-6">
                  ÉTAPE {item.step}
                </span>
                <h3 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-[#1A1A1A]">
                  {item.title}
                </h3>
                <p className="mt-4 text-base sm:text-lg text-[#1A1A1A]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="shrink-0">
                <ProtocolVisual type={item.visual} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* F. ADHÉSION / TARIFICATION */}
      <section
        id="tarifs"
        className="py-16 md:py-24 px-6 sm:px-10 md:px-16 max-w-7xl mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#CC5833]">
            Offres Dakar
          </span>
          <h2 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#1A1A1A] mt-3">
            Une cadence adaptée à{" "}
            <span className="font-serif italic font-semibold text-[#2E4036]">
              vos expéditions.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`pricing-card rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between transition-transform duration-300 ${
                tier.featured
                  ? "bg-[#2E4036] text-[#F2F0E9] ring-2 ring-[#CC5833]/50 shadow-[0_32px_64px_-24px_rgba(46,64,54,0.55)] lg:scale-[1.03]"
                  : "bg-[#EAE6DC] text-[#1A1A1A] border border-[#2E4036]/15 shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-sans font-bold text-2xl tracking-tight">
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[#CC5833] text-[#F2F0E9]">
                      Recommandé
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm mt-1.5 ${
                    tier.featured ? "text-[#F2F0E9]/75" : "text-[#1A1A1A]/65"
                  }`}
                >
                  {tier.subtitle}
                </p>

                <div className="mt-7 pb-7 border-b border-current/15">
                  <span className="font-sans font-extrabold text-3xl sm:text-4xl tracking-tight">
                    {tier.price}
                  </span>
                  <span
                    className={`block font-mono text-xs mt-1 ${
                      tier.featured ? "text-[#F2F0E9]/70" : "text-[#1A1A1A]/60"
                    }`}
                  >
                    {tier.unit}
                  </span>
                </div>

                <ul className="mt-7 space-y-3.5 text-sm">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          tier.featured ? "text-[#CC5833]" : "text-[#2E4036]"
                        }`}
                      />
                      <span
                        className={
                          tier.featured ? "text-[#F2F0E9]/90" : "text-[#1A1A1A]/80"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openQuoteModal(tier.name)}
                className={`btn-magnetic mt-9 w-full py-4 px-6 rounded-full font-semibold text-sm flex items-center justify-center gap-2 ${
                  tier.featured
                    ? "bg-[#CC5833] text-[#F2F0E9] shadow-lg"
                    : "bg-[#2E4036] text-[#F2F0E9]"
                }`}
              >
                <span
                  className={`btn-slider rounded-full ${
                    tier.featured ? "bg-[#1A1A1A]" : "bg-[#CC5833]"
                  }`}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Demander un devis
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* G. PIED DE PAGE */}
      <footer className="mt-16 bg-[#1A1A1A] text-[#F2F0E9] rounded-t-[3rem] md:rounded-t-[4rem] pt-16 pb-12 px-6 sm:px-10 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 font-sans font-bold text-2xl tracking-tight">
                <span className="w-3 h-3 rounded-full bg-[#CC5833]" />
                LivrExpress
              </div>
              <p className="mt-4 max-w-sm text-sm text-[#F2F0E9]/65 leading-relaxed">
                Entreprise de livraison rapide à Dakar. Précision clinique,
                coursiers certifiés et permanence opérationnelle 24/24.
              </p>

              <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="font-mono text-xs tracking-wider text-[#F2F0E9]/85">
                  Système Opérationnel · Dakar 24/24
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#CC5833] mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F2F0E9]/75">
                <li>
                  <a href="#fonctionnalites" className="link-lift inline-block hover:text-[#F2F0E9]">
                    Fonctionnalités
                  </a>
                </li>
                <li>
                  <a href="#manifeste" className="link-lift inline-block hover:text-[#F2F0E9]">
                    Philosophie
                  </a>
                </li>
                <li>
                  <a href="#protocole" className="link-lift inline-block hover:text-[#F2F0E9]">
                    Protocole
                  </a>
                </li>
                <li>
                  <a href="#tarifs" className="link-lift inline-block hover:text-[#F2F0E9]">
                    Tarifs
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#CC5833] mb-4">
                Zones & Légal
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F2F0E9]/75">
                <li>Plateau · Almadies · Point E</li>
                <li>Yoff · Pikine · Diamniadio</li>
                <li>
                  <button
                    type="button"
                    onClick={() => openQuoteModal("Entreprise")}
                    className="link-lift hover:text-[#F2F0E9] underline decoration-[#CC5833]/60 underline-offset-4"
                  >
                    Demander un devis
                  </button>
                </li>
                <li className="text-[#F2F0E9]/45 text-xs pt-1">
                  Mentions légales · Confidentialité
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#F2F0E9]/45">
            <span>© {CURRENT_YEAR} LivrExpress Dakar. Tous droits réservés.</span>
            <span>PRESET A · TECH ORGANIQUE</span>
          </div>
        </div>
      </footer>

      {modalOpen && (
        <QuoteModal
          key={selectedPlan}
          onClose={() => setModalOpen(false)}
          initialPlan={selectedPlan}
        />
      )}
    </div>
  );
}
