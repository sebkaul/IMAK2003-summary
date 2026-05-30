import React, { useState } from "react";
import {
  ChevronRight,
  Flame,
  Target,
  Map,
  Lightbulb,
  AlertCircle,
  Atom,
  Zap,
  Beaker,
  Dna,
  ArrowRight,
  Star,
  TrendingUp,
} from "lucide-react";

// ============================================================
// Frequency analysis from past exams 2021-2025
// ============================================================
//
// Topic appearances across 5 past exams:
// - Enzymkinetikk + Lineweaver-Burk: 5/5 (every year)
// - EAS (nitrering, dirigerende): 5/5 (every year)
// - Sitronsyresyklus: 5/5
// - Glykolyse: 5/5
// - ETC + ATP-syntase: 4/5
// - DNA replikasjon enzymer: 4/5
// - Transkripsjon promoter/mRNA: 4/5
// - Translasjon kodon/tRNA: 3/5
// - Aldol + biokjemisk aldol: 3/5
// - Beta-oksidasjon (fettsyrer): 3/5
// - ATP-struktur/energi: 3/5
// - Cellestruktur/organeller: 3/5 (alltid i flervalg)
// - Membraner/transport: 3/5
// - Lab-spørsmål (SDS-PAGE, DNA-iso): 4/5

// ============================================================
// Color/style helpers
// ============================================================

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-stone-300/80 bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_32px_-16px_rgba(0,0,0,0.18)] ${className}`}>
    {children}
  </div>
);

const FreqBadge = ({ count, total = 5 }) => {
  const pct = count / total;
  const tone =
    pct >= 1 ? "bg-rose-600 text-white"
    : pct >= 0.8 ? "bg-amber-500 text-white"
    : pct >= 0.6 ? "bg-amber-200 text-amber-900"
    : "bg-stone-200 text-stone-700";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tone}`}>
      <Flame size={10} />
      {count}/{total} år
    </span>
  );
};

const Pill = ({ children, tone = "stone" }) => {
  const tones = {
    stone: "bg-stone-100 text-stone-700 border-stone-300",
    amber: "bg-amber-100 text-amber-900 border-amber-300",
    rose: "bg-rose-100 text-rose-900 border-rose-300",
    emerald: "bg-emerald-100 text-emerald-900 border-emerald-300",
    sky: "bg-sky-100 text-sky-900 border-sky-300",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tones[tone]}`}>
      {children}
    </span>
  );
};

// ============================================================
// PAGE: Overview / strategy
// ============================================================

const StrategyPage = ({ go }) => (
  <div className="space-y-6">
    <div className="space-y-2">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-500">
        IMAK2003 · 5 dager til eksamen · strategisk oversikt
      </div>
      <h1 className="font-serif text-5xl leading-none tracking-tight text-stone-900">
        Hva som <em>faktisk</em><br />
        står på eksamen.
      </h1>
      <p className="mt-3 max-w-2xl font-serif text-lg leading-relaxed text-stone-600">
        Frekvensanalyse av eksamen 2021–2025. Det som dukker opp år etter år, og hvordan du bør prioritere de neste dagene.
      </p>
    </div>

    {/* Reading order recommendation */}
    <Card className="border-amber-400 bg-gradient-to-br from-amber-50 to-stone-50">
      <div className="mb-3 flex items-center gap-2">
        <Map size={18} className="text-amber-700" />
        <h2 className="font-serif text-xl text-stone-900">Anbefalt leserekkefølge for de neste 5 dagene</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {[
          {
            day: "Dag 1–2",
            title: "Metabolisme-spinen",
            items: ["Glykolyse (10 trinn)", "Sitronsyresyklus (8 trinn)", "ETC + ATP-syntase", "ATP som energimolekyl"],
            why: "Dette er ryggraden. Alt annet henger på det.",
          },
          {
            day: "Dag 3",
            title: "Organisk kjerne",
            items: ["EAS mekanisme + dirigenter", "Aldolkondensasjon", "β-oksidasjon av fett", "Redoks + Grignard"],
            why: "Du sa du er stuck her — derfor egen dag.",
          },
          {
            day: "Dag 4",
            title: "Mol.bio + kinetikk",
            items: ["DNA replikasjon", "Transkripsjon + mRNA-prosessering", "Translasjon", "Lineweaver-Burk + inhibitorer"],
            why: "Mye flervalg her. Effektiv repetisjon.",
          },
        ].map((d) => (
          <div key={d.day} className="rounded-xl border border-stone-200 bg-white p-4">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-amber-700">{d.day}</div>
            <div className="font-serif text-lg text-stone-900">{d.title}</div>
            <ul className="mt-2 space-y-1 text-sm text-stone-700">
              {d.items.map((i) => <li key={i}>• {i}</li>)}
            </ul>
            <div className="mt-3 border-t border-stone-200 pt-2 text-xs italic text-stone-500">{d.why}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-sm text-stone-700">
        <strong>Dag 5:</strong> kjør 1–2 gamle eksamener under tidspress (4t hver), gå gjennom løsningsforslag.
      </div>
    </Card>

    {/* Top recurring topics */}
    <div>
      <h2 className="mb-3 flex items-center gap-2 font-serif text-2xl text-stone-900">
        <TrendingUp size={20} className="text-rose-600" />
        Tema som dukker opp <em>hvert år</em>
      </h2>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          { t: "Lineweaver-Burk + inhibitor-typer", d: "Tegne plottet, identifisere inhibitor (compet/uncompet/non-compet) fra kurver. Kommer hvert år.", target: "kinetics" },
          { t: "EAS — nitrering + dirigenter", d: "Mekanisme, resonansformer, hvorfor o/p eller m. 2024 testet meta-brom-toluen, 2021 testet anilin.", target: "eas" },
          { t: "Glykolyse + sitronsyresyklus", d: "Tegne pathway, identifisere reguleringstrinn, kobling til ATP-produksjon.", target: "metabolism" },
          { t: "ETC + ATP-syntase", d: "Kjemiosmotisk hypotese, kompleks I-IV, hva skjer anaerobt.", target: "metabolism" },
        ].map((c) => (
          <button key={c.t} onClick={() => go(c.target)}
            className="group rounded-xl border border-stone-300 bg-white p-4 text-left transition hover:border-rose-500 hover:bg-rose-50">
            <div className="mb-1 flex items-center justify-between">
              <FreqBadge count={5} />
              <ChevronRight size={14} className="text-stone-400 group-hover:text-rose-600" />
            </div>
            <div className="mt-1 font-serif text-lg text-stone-900">{c.t}</div>
            <div className="mt-1 text-sm text-stone-600">{c.d}</div>
          </button>
        ))}
      </div>
    </div>

    {/* Your stuck topics */}
    <Card className="border-2 border-amber-500 bg-amber-50">
      <div className="mb-3 flex items-center gap-2">
        <Target size={18} className="text-amber-700" />
        <h2 className="font-serif text-xl text-stone-900">Dine stuck-topics — hvor du skal starte</h2>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <button onClick={() => go("atp")} className="rounded-xl border border-amber-300 bg-white p-4 text-left hover:border-amber-600">
          <div className="flex items-center justify-between">
            <Pill tone="rose">⭐ start her</Pill>
            <FreqBadge count={3} />
          </div>
          <div className="mt-2 font-serif text-lg text-stone-900">ATP — energimolekylet</div>
          <div className="mt-1 text-sm text-stone-600">Hvorfor frigir hydrolysen energi? Tre grunner. Klikk for mental modell.</div>
        </button>
        <button onClick={() => go("fett")} className="rounded-xl border border-amber-300 bg-white p-4 text-left hover:border-amber-600">
          <div className="flex items-center justify-between">
            <Pill tone="amber">stuck</Pill>
            <FreqBadge count={3} />
          </div>
          <div className="mt-2 font-serif text-lg text-stone-900">Fett-katabolisme</div>
          <div className="mt-1 text-sm text-stone-600">β-oksidasjon trinn for trinn. Hvor mye ATP per fettsyre?</div>
        </button>
        <button onClick={() => go("aldol")} className="rounded-xl border border-amber-300 bg-white p-4 text-left hover:border-amber-600">
          <div className="flex items-center justify-between">
            <Pill tone="amber">stuck</Pill>
            <FreqBadge count={3} />
          </div>
          <div className="mt-2 font-serif text-lg text-stone-900">Aldol — alle varianter</div>
          <div className="mt-1 text-sm text-stone-600">Lab-versjon, biokjemisk versjon, koblingen til glykolyse.</div>
        </button>
      </div>
    </Card>

    {/* Time / point distribution */}
    <Card>
      <h2 className="mb-3 font-serif text-xl text-stone-900">Eksamenstrategi (4 timer, Inspera)</h2>
      <div className="space-y-3 text-sm text-stone-700">
        <div className="flex gap-3">
          <Pill tone="rose">~30 %</Pill>
          <div><strong>Oppgave 1 — flervalg.</strong> Negativ retting: <em>ikke gjett</em>. Hvis du er usikker, hopp over. Bedre 0 enn -1.</div>
        </div>
        <div className="flex gap-3">
          <Pill tone="amber">~70 %</Pill>
          <div><strong>Skriftlige + tegne-oppgaver.</strong> Her tjener du poeng — gi alltid et delsvar selv om du ikke er sikker. Tegn mekanismer med elektronpiler.</div>
        </div>
        <div className="rounded-lg bg-stone-100 p-3 text-stone-800">
          <strong>Tidsplan:</strong> ~30 min på flervalg → ~3 t på skriftlige → 30 min buffer / kontroll.
        </div>
      </div>
    </Card>
  </div>
);

// ============================================================
// PAGE: ATP — clearest mental model
// ============================================================

const ATPPage = () => (
  <div className="space-y-6">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-700">stuck-topic 1 · ⭐ start her</div>
      <h1 className="mt-1 font-serif text-4xl text-stone-900">ATP — hvorfor er det «energi»?</h1>
      <p className="mt-2 max-w-2xl text-stone-600">Glem «høyenergi-binding». Den frasen forvirrer mer enn den hjelper. Tenk slik istedenfor:</p>
    </div>

    {/* The mental model */}
    <Card className="bg-gradient-to-br from-stone-50 to-amber-50">
      <div className="mb-2 flex items-center gap-2">
        <Lightbulb size={18} className="text-amber-700" />
        <h2 className="font-serif text-2xl text-stone-900">Mental modell: ATP er <em>ustabil</em>, produktene er <em>stabile</em></h2>
      </div>
      <p className="text-stone-700">
        Energi frigis fordi ADP + Pi (eller AMP + PPi) er mer stabile enn ATP. Tre grunner:
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-rose-600">grunn 1</div>
          <div className="mt-1 font-serif text-lg text-stone-900">Elektrostatisk frastøtning</div>
          <div className="mt-2 text-sm text-stone-700">
            ATP har ladning ≈ −3.3 ved fysiologisk pH. Fire negative oksygener like ved hverandre vil <em>vekk fra hverandre</em>. Når du splitter opp, fordeler ladningene seg på to molekyler (ADP −2.8, Pi −1.8). Mindre frastøtning = mer stabilt.
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-rose-600">grunn 2</div>
          <div className="mt-1 font-serif text-lg text-stone-900">Bedre solvatisering</div>
          <div className="mt-2 text-sm text-stone-700">
            To separate molekyler kan «pakkes inn» av vann hver for seg. Total ladning produkter (−2.8 + −1.8 = −4.6) er bedre solvatisert enn ATP (−3.3). Vann liker dette.
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-rose-600">grunn 3</div>
          <div className="mt-1 font-serif text-lg text-stone-900">Resonansstabilisering</div>
          <div className="mt-2 text-sm text-stone-700">
            Pi (uorganisk fosfat) har <em>flere</em> resonansformer som fordeler den negative ladningen utover. ATP har færre. Mer resonans = mer stabilt produkt.
          </div>
        </div>
      </div>
    </Card>

    {/* α/β/γ attack diagram */}
    <Card>
      <h3 className="mb-3 font-serif text-2xl text-stone-900">α-, β-, γ-angrep — hvilke produkter?</h3>
      <p className="mb-4 text-stone-700">ATP har 3 fosfatgrupper. Et nukleofilt angrep kan skje på hvilken som helst av dem, og produktene blir forskjellige.</p>

      <svg viewBox="0 0 720 280" className="w-full">
        <rect width="720" height="280" rx="8" fill="#fafaf9" />

        {/* ATP structure */}
        <g transform="translate(40, 40)">
          <text x="0" y="0" fontSize="11" fill="#78716c" fontFamily="monospace">ATP:</text>
          <text x="0" y="40" fontSize="20" fontFamily="monospace" fill="#1c1917">⁻O—P—O—P—O—P—O—Adenosin</text>
          <text x="35" y="20" fontSize="13" fill="#7c2d12" fontFamily="monospace">γ</text>
          <text x="100" y="20" fontSize="13" fill="#1e40af" fontFamily="monospace">β</text>
          <text x="165" y="20" fontSize="13" fill="#92400e" fontFamily="monospace">α</text>
        </g>

        {/* γ-attack */}
        <g transform="translate(40, 110)">
          <circle cx="10" cy="10" r="10" fill="#7c2d12" />
          <text x="10" y="14" textAnchor="middle" fontSize="11" fill="white" fontFamily="monospace">γ</text>
          <text x="30" y="14" fontSize="13" fontFamily="monospace" fill="#1c1917">angrep:</text>
          <text x="100" y="14" fontSize="13" fontFamily="monospace" fill="#1c1917">→ ADP + Pi</text>
          <text x="240" y="14" fontSize="11" fill="#78716c">(reversibelt — vanligst i kinaser)</text>
        </g>

        {/* β-attack */}
        <g transform="translate(40, 160)">
          <circle cx="10" cy="10" r="10" fill="#1e40af" />
          <text x="10" y="14" textAnchor="middle" fontSize="11" fill="white" fontFamily="monospace">β</text>
          <text x="30" y="14" fontSize="13" fontFamily="monospace" fill="#1c1917">angrep:</text>
          <text x="100" y="14" fontSize="13" fontFamily="monospace" fill="#1c1917">→ AMP + PPi</text>
          <text x="240" y="14" fontSize="11" fill="#dc2626">irreversibelt! (PPi hydrolyseres videre)</text>
        </g>

        {/* α-attack */}
        <g transform="translate(40, 210)">
          <circle cx="10" cy="10" r="10" fill="#92400e" />
          <text x="10" y="14" textAnchor="middle" fontSize="11" fill="white" fontFamily="monospace">α</text>
          <text x="30" y="14" fontSize="13" fontFamily="monospace" fill="#1c1917">angrep:</text>
          <text x="100" y="14" fontSize="13" fontFamily="monospace" fill="#1c1917">→ R-AMP + PPi</text>
          <text x="270" y="14" fontSize="11" fill="#dc2626">irreversibelt (DNA/RNA-syntese!)</text>
        </g>
      </svg>

      <div className="mt-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-4">
        <div className="font-serif text-base text-stone-900">Eksamen-fakta</div>
        <p className="mt-1 text-sm text-stone-800">
          Når DNA-polymerase legger til et nytt nukleotid, skjer α-angrepet. Det frigir PPi (pyrofosfat) som så hydrolyseres til 2 Pi. <strong>Den siste hydrolysen er det som gjør reaksjonen irreversibel</strong> — derfor «kan DNA bare bygges, ikke brytes ned i samme retning». Dette er hvorfor svaret på 2024-eksamen «hvor mange høy-energi fosfatbindinger i ATP» er <strong>2</strong> (ikke 3): bare β- og α-bindingene er energirike.
        </p>
      </div>
    </Card>

    {/* Where ATP comes from */}
    <Card>
      <h3 className="mb-3 font-serif text-2xl text-stone-900">Hvor lages ATP?</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-700">substratnivå-fosforylering</div>
          <div className="font-serif text-lg text-stone-900">Direkte fra metabolitt</div>
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            <li>• Glykolyse trinn 7 og 10 → 2 + 2 = 4 ATP per glukose</li>
            <li>• Sitronsyresyklus trinn 5 → 1 GTP/ATP per acetyl-CoA</li>
            <li>• Lite ATP, men rask og oksygen-uavhengig</li>
          </ul>
        </div>
        <div className="rounded-xl border-l-4 border-sky-500 bg-sky-50 p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-sky-700">oksidativ fosforylering</div>
          <div className="font-serif text-lg text-stone-900">Fra protongradient</div>
          <ul className="mt-2 space-y-1 text-sm text-stone-700">
            <li>• ETC pumper H⁺ ut av matrix → gradient</li>
            <li>• ATP-syntase lar H⁺ flyte tilbake → driver ATP-syntese</li>
            <li>• ~26 ATP per glukose (tilsammen ~30–32)</li>
          </ul>
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-stone-100 p-3 text-sm text-stone-800">
        <strong>Total ATP per glukose:</strong> 2 (glykolyse netto) + 2 (TCA) + ~26 (oksidativ) ≈ <strong>30 ATP</strong>. Anaerobt: kun 2 ATP. Forskjellen er hvorfor cellen din føler seg dårlig under anaerobisk muskeltrening.
      </div>
    </Card>
  </div>
);

// ============================================================
// PAGE: Fettsyre-katabolisme
// ============================================================

const FettPage = () => (
  <div className="space-y-6">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-700">stuck-topic 2 · β-oksidasjon</div>
      <h1 className="mt-1 font-serif text-4xl text-stone-900">Fett — fra triglycerid til ATP</h1>
      <p className="mt-2 max-w-2xl text-stone-600">Kommer på 3 av 5 eksamener. Test: V23 ba om å forklare hvorfor produktet er β-hydroksy og ikke α-hydroksy.</p>
    </div>

    {/* The big picture */}
    <Card>
      <h2 className="mb-3 font-serif text-2xl text-stone-900">Hele forløpet — én oversikt</h2>
      <svg viewBox="0 0 720 380" className="w-full">
        <rect width="720" height="380" rx="8" fill="#fafaf9" />

        {/* Step 1: Hydrolysis */}
        <g transform="translate(20, 20)">
          <rect width="200" height="60" rx="8" fill="#fef3c7" stroke="#f59e0b" />
          <text x="100" y="25" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#78350f">Triglycerid (fett)</text>
          <text x="100" y="45" textAnchor="middle" fontSize="11" fill="#92400e">3 fettsyrer + glyserol</text>
        </g>
        <text x="120" y="100" fontSize="11" fontFamily="monospace" fill="#15803d" textAnchor="middle">hydrolyse</text>
        <path d="M 120 85 L 120 115" stroke="#78716c" strokeWidth="2" markerEnd="url(#fA)" />

        {/* Step 2: Two paths */}
        <g transform="translate(20, 130)">
          <rect width="200" height="50" rx="8" fill="#dbeafe" stroke="#3b82f6" />
          <text x="100" y="22" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#1e3a8a">Glyserol</text>
          <text x="100" y="40" textAnchor="middle" fontSize="10" fill="#1e40af">+ 1 ATP, + 1 NADH</text>
        </g>

        <g transform="translate(280, 130)">
          <rect width="200" height="50" rx="8" fill="#fee2e2" stroke="#dc2626" />
          <text x="100" y="22" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#7f1d1d">Fettsyre (lang R-COOH)</text>
          <text x="100" y="40" textAnchor="middle" fontSize="10" fill="#991b1b">f.eks. C18 (stearinsyre)</text>
        </g>

        {/* Glyserol arrow down */}
        <path d="M 120 185 L 120 220" stroke="#78716c" strokeWidth="2" markerEnd="url(#fA)" />
        <text x="125" y="208" fontSize="10" fill="#78716c">2 trinn</text>

        <g transform="translate(20, 230)">
          <rect width="200" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" />
          <text x="100" y="25" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#14532d">DHAP → glykolyse</text>
        </g>

        {/* Fatty acid arrow down */}
        <path d="M 380 185 L 380 220" stroke="#78716c" strokeWidth="2" markerEnd="url(#fA)" />
        <text x="385" y="208" fontSize="10" fill="#78716c">aktivering: + ATP, + CoA-SH</text>

        <g transform="translate(280, 230)">
          <rect width="200" height="40" rx="8" fill="#fed7aa" stroke="#ea580c" />
          <text x="100" y="25" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#7c2d12">Fettsyre-acyl-CoA</text>
        </g>

        <path d="M 380 275 L 380 310" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#fAr)" />
        <text x="495" y="298" fontSize="11" fontFamily="monospace" fill="#991b1b">β-oksidasjon</text>
        <text x="495" y="313" fontSize="10" fill="#7f1d1d">2 C av gangen</text>

        <g transform="translate(280, 320)">
          <rect width="200" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" />
          <text x="100" y="22" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#14532d">Acetyl-CoA → TCA</text>
          <text x="100" y="40" textAnchor="middle" fontSize="10" fill="#166534">+ FADH₂, + NADH per syklus</text>
        </g>

        <defs>
          <marker id="fA" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#78716c" />
          </marker>
          <marker id="fAr" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#dc2626" />
          </marker>
        </defs>
      </svg>
    </Card>

    {/* The β-oxidation cycle */}
    <Card className="bg-gradient-to-br from-stone-50 to-rose-50">
      <h2 className="mb-2 font-serif text-2xl text-stone-900">β-oksidasjons-syklusen — 4 trinn som gjentar seg</h2>
      <p className="mb-4 text-stone-700">Hver omgang fjerner 2 karboner som acetyl-CoA og produserer 1 FADH₂ + 1 NADH.</p>

      <div className="space-y-3">
        {[
          { n: 1, t: "Oksidasjon", r: "R-CH₂-CH₂-CO-S-CoA → R-CH=CH-CO-S-CoA", c: "FAD → FADH₂", color: "rose" },
          { n: 2, t: "Hydrering (addisjon av H₂O)", r: "R-CH=CH-CO-S-CoA → R-CH(OH)-CH₂-CO-S-CoA", c: "(β-hydroksy! ikke α)", color: "sky" },
          { n: 3, t: "Oksidasjon", r: "R-CH(OH)-CH₂-CO-S-CoA → R-CO-CH₂-CO-S-CoA", c: "NAD⁺ → NADH", color: "rose" },
          { n: 4, t: "Spalting (tiolyse)", r: "R-CO-CH₂-CO-S-CoA + CoA-SH → R-CO-S-CoA + CH₃-CO-S-CoA", c: "→ acetyl-CoA + 2-C-kortere kjede", color: "emerald" },
        ].map((s) => (
          <div key={s.n} className="rounded-xl border border-stone-200 bg-white p-3">
            <div className="flex items-baseline gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 font-mono text-xs text-amber-100">{s.n}</div>
              <div className="flex-1">
                <div className="font-serif text-base text-stone-900">{s.t}</div>
                <div className="mt-1 break-all font-mono text-xs text-stone-700">{s.r}</div>
                <div className="mt-1 text-xs italic text-stone-500">{s.c}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>

    {/* The α/β question */}
    <Card className="border-2 border-rose-400">
      <div className="mb-2 flex items-center gap-2">
        <Pill tone="rose">eksamen V23</Pill>
        <h3 className="font-serif text-xl text-stone-900">«Hvorfor blir produktet β-hydroksy og ikke α-hydroksy?»</h3>
      </div>
      <p className="text-sm text-stone-700">
        Trinn 2 er addisjon av vann til en α,β-umettet fettsyre. Markovnikov-lignende argument: OH går til <strong>det karbonet som best stabiliserer positiv ladning</strong> i overgangstilstanden. Her er β-karbonet lengst unna det elektronfattige karbonyl-karbonet, og dermed mest «villig» til å bære en partiell positiv ladning under hydratiseringen. Resultatet: vann legger seg slik at OH ender opp på β-karbonet, H på α.
      </p>
      <div className="mt-2 rounded-lg bg-rose-50 p-3 text-xs text-stone-700">
        Alternativ formulering: enzymet (enoyl-CoA hydratase) styrer regiokjemien, og biokjemisk er det <em>nødvendig</em> at OH havner på β slik at neste trinn (oksidasjon til β-keto) gir en spaltbar β-ketoester.
      </div>
    </Card>

    {/* Yield */}
    <Card>
      <h3 className="mb-3 font-serif text-2xl text-stone-900">Hvor mye ATP fra én C18 fettsyre?</h3>
      <div className="overflow-hidden rounded-xl border border-stone-300">
        <table className="w-full text-sm">
          <thead className="bg-stone-100 text-stone-700">
            <tr><th className="px-3 py-2 text-left font-mono text-[11px] uppercase">trinn</th><th className="px-3 py-2 text-left font-mono text-[11px] uppercase">utbytte</th><th className="px-3 py-2 text-left font-mono text-[11px] uppercase">ATP-ekvivalenter</th></tr>
          </thead>
          <tbody className="divide-y divide-stone-200 font-mono text-xs">
            <tr><td className="px-3 py-2">Aktivering (kostnad)</td><td className="px-3 py-2 text-rose-700">−1 ATP (men hydrolyseres til AMP + 2 Pi → koster 2 ATP-ekv)</td><td className="px-3 py-2 text-rose-700">−2</td></tr>
            <tr><td className="px-3 py-2">8 runder β-oksidasjon</td><td className="px-3 py-2">8 FADH₂ + 8 NADH</td><td className="px-3 py-2 text-emerald-700">8·1.5 + 8·2.5 = 32</td></tr>
            <tr><td className="px-3 py-2">9 acetyl-CoA → 9 TCA-runder</td><td className="px-3 py-2">9·(3 NADH + 1 FADH₂ + 1 GTP)</td><td className="px-3 py-2 text-emerald-700">9·10 = 90</td></tr>
            <tr className="bg-amber-50"><td className="px-3 py-2 font-bold">Netto</td><td className="px-3 py-2"></td><td className="px-3 py-2 font-bold text-emerald-800">≈ 120 ATP per C18</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-stone-600">Til sammenligning: én glukose gir ~30 ATP. Fett er <em>tett pakket energi</em> — derfor lagrer kroppen overskudd som fett, ikke som karbohydrater.</p>
    </Card>
  </div>
);

// ============================================================
// PAGE: Aldol — three contexts
// ============================================================

const AldolPage = () => (
  <div className="space-y-6">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-700">stuck-topic 3 · alle aldol-varianter</div>
      <h1 className="mt-1 font-serif text-4xl text-stone-900">Aldol — én reaksjon, tre kontekster</h1>
      <p className="mt-2 max-w-2xl text-stone-600">Du bør kunne kjenne igjen og tegne aldol i: <strong>(1) labversjon</strong>, <strong>(2) i glykolysen som revers aldol</strong>, og <strong>(3) i sitronsyresyklusen</strong> (citratsyntase).</p>
    </div>

    {/* The unifying mental model */}
    <Card className="bg-gradient-to-br from-amber-50 to-stone-50">
      <div className="mb-2 flex items-center gap-2">
        <Lightbulb size={18} className="text-amber-700" />
        <h2 className="font-serif text-2xl text-stone-900">Den ene mentale modellen som dekker alt</h2>
      </div>
      <p className="text-stone-700">
        En karbonyl-forbindelse har et surt α-H. En base/enzym fjerner det → enolat. Enolatet er en <strong>karbon-nukleofil</strong>. Den angriper karbonyl-karbonet i et annet molekyl. Resultat: <strong>ny C–C-binding</strong>. Det er det. Hele aldol-historien.
      </p>
      <div className="mt-3 rounded-lg bg-white p-3 text-sm">
        <div className="font-mono text-[10px] uppercase tracking-widest text-stone-500">tre kjerneprosesser</div>
        <div className="mt-1 grid grid-cols-3 gap-2 text-center font-mono text-xs">
          <div className="rounded-lg bg-stone-100 p-2">1. Lag enolat<br /><span className="text-stone-500">(base fjerner α-H)</span></div>
          <div className="rounded-lg bg-stone-100 p-2">2. Angripe<br /><span className="text-stone-500">(enolat → karbonyl)</span></div>
          <div className="rounded-lg bg-stone-100 p-2">3. (evt) dehydrer<br /><span className="text-stone-500">(–H₂O)</span></div>
        </div>
      </div>
    </Card>

    {/* Context 1: Lab */}
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <Pill tone="amber">kontekst 1 — laben din</Pill>
        <FreqBadge count={3} />
      </div>
      <h3 className="font-serif text-xl text-stone-900">Aceton + 2 PhCHO → Dibenzalaceton</h3>

      <svg viewBox="0 0 720 130" className="mt-3 w-full">
        <rect width="720" height="130" rx="8" fill="#fafaf9" />
        <text x="20" y="40" fontSize="13" fontFamily="monospace" fill="#1c1917">CH₃—CO—CH₃</text>
        <text x="20" y="58" fontSize="10" fill="#78716c">aceton (har α-H på begge sider)</text>

        <text x="200" y="40" fontSize="13" fontFamily="monospace" fill="#1c1917">+ 2 PhCHO</text>

        <path d="M 330 35 L 440 35" stroke="#1c1917" strokeWidth="2" markerEnd="url(#aA)" />
        <text x="385" y="25" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#15803d">NaOH, EtOH</text>

        <text x="460" y="40" fontSize="13" fontFamily="monospace" fill="#1c1917">Ph—CH=CH—CO—CH=CH—Ph</text>
        <text x="460" y="58" fontSize="10" fill="#92400e">dibenzalaceton, gult fast stoff, smp 112 °C</text>

        <text x="20" y="100" fontSize="11" fill="#dc2626" fontFamily="monospace">+ 2 H₂O («kondensasjon»)</text>

        <defs>
          <marker id="aA" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#1c1917" />
          </marker>
        </defs>
      </svg>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg bg-stone-100 p-3 text-sm text-stone-800">
          <strong>Hvorfor 2 ganger?</strong> Aceton har α-H på begge CH₃-grupper. Etter første aldol+dehydrering, fortsetter den andre CH₃ i en ny syklus. Symmetri sikrer dobbeltkondensasjon.
        </div>
        <div className="rounded-lg bg-stone-100 p-3 text-sm text-stone-800">
          <strong>Fra rapporten din:</strong> Begrensende reaktant = benzaldehyd. Teoretisk 0.33 g, faktisk 0.13 g (39 %), smp 112.6 °C. Bli klar for spørsmål om utbytte og rensing.
        </div>
      </div>
    </Card>

    {/* Context 2: Glycolysis */}
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <Pill tone="emerald">kontekst 2 — glykolyse trinn 4</Pill>
        <FreqBadge count={3} />
      </div>
      <h3 className="font-serif text-xl text-stone-900">Aldolase — kjører reaksjonen <em>baklengs</em></h3>

      <svg viewBox="0 0 720 160" className="mt-3 w-full">
        <rect width="720" height="160" rx="8" fill="#fafaf9" />
        <g transform="translate(40, 50)">
          <rect width="200" height="60" rx="8" fill="#fef3c7" stroke="#f59e0b" />
          <text x="100" y="25" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#78350f">Fruktose-1,6-bisP</text>
          <text x="100" y="45" textAnchor="middle" fontSize="10" fill="#92400e">(allerede et β-hydroksyketon)</text>
        </g>

        <path d="M 270 80 L 380 80" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#bA)" />
        <text x="325" y="70" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#991b1b">aldolase</text>
        <text x="325" y="95" textAnchor="middle" fontSize="10" fill="#7f1d1d">revers aldol</text>

        <g transform="translate(400, 20)">
          <rect width="280" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" />
          <text x="140" y="22" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#14532d">DHAP (keton, C3)</text>
          <text x="140" y="40" textAnchor="middle" fontSize="10" fill="#166534">dihydroksyaceton-fosfat</text>
        </g>
        <g transform="translate(400, 90)">
          <rect width="280" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" />
          <text x="140" y="22" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#14532d">GAP (aldehyd, C3)</text>
          <text x="140" y="40" textAnchor="middle" fontSize="10" fill="#166534">glyseraldehyd-3-fosfat</text>
        </g>

        <defs>
          <marker id="bA" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#dc2626" />
          </marker>
        </defs>
      </svg>

      <div className="mt-3 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-stone-800">
        <strong>Mental modell:</strong> Hvis aldolkondensasjon lager β-hydroksy-ketoner ved å forme nye C–C-bindinger, så bryter aldolase samme bindingstype i revers. Fruktose-1,6-BP <em>er</em> et β-hydroksyketon. Aldolasen ser den, og spalter den.
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2 text-sm">
        <div className="rounded-lg bg-amber-50 p-3 text-stone-800">
          <strong>Klasse 1 (dyr/planter):</strong> bruker en <em>Schiff-base</em> mellom enzymets lysin og substratets karbonyl. Lysin-NH₂ angriper C=O → iminium. Iminium aktiverer α-H (sterkere syre enn ketonet).
        </div>
        <div className="rounded-lg bg-sky-50 p-3 text-stone-800">
          <strong>Klasse 2 (bakterier/sopp):</strong> bruker et <em>Zn²⁺-metallion</em> som elektrofil aktivator av karbonylet. Ingen Schiff-base.
        </div>
      </div>
    </Card>

    {/* Context 3: Citrate synthase */}
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <Pill tone="sky">kontekst 3 — sitronsyresyklus trinn 1</Pill>
      </div>
      <h3 className="font-serif text-xl text-stone-900">Citratsyntase — aldol-lignende kondensasjon</h3>
      <svg viewBox="0 0 720 110" className="mt-3 w-full">
        <rect width="720" height="110" rx="8" fill="#fafaf9" />
        <text x="20" y="35" fontSize="13" fontFamily="monospace" fill="#1c1917">Acetyl-CoA + Oksaloacetat</text>
        <text x="20" y="55" fontSize="10" fill="#78716c">acetyl har α-H → enolat-lignende intermediat</text>

        <path d="M 330 45 L 430 45" stroke="#1c1917" strokeWidth="2" markerEnd="url(#cA)" />
        <text x="380" y="35" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#15803d">citratsyntase</text>

        <text x="450" y="45" fontSize="13" fontFamily="monospace" fill="#1c1917">Citrat + HS-CoA</text>
        <text x="450" y="65" fontSize="10" fill="#78716c">ny C–C-binding mellom acetyl og oksaloacetat</text>

        <defs>
          <marker id="cA" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#1c1917" />
          </marker>
        </defs>
      </svg>
      <div className="mt-3 rounded-lg bg-stone-100 p-3 text-sm text-stone-800">
        Acetyl-CoAs metyl-gruppe har α-H. Enzymet aktiverer det → enolat angriper karbonylet på oksaloacetat. <strong>Samme tre-trinns logikk.</strong> Eneste forskjell: ingen dehydrering — i stedet hydrolyseres tioesteren av CoA, og driver reaksjonen forover (sterkt eksergon).
      </div>
    </Card>

    {/* Three-row comparison */}
    <Card>
      <h3 className="mb-3 font-serif text-2xl text-stone-900">Side ved side — det samme overalt</h3>
      <div className="overflow-hidden rounded-xl border border-stone-300">
        <table className="w-full text-sm">
          <thead className="bg-stone-100 text-stone-700">
            <tr>
              <th className="px-3 py-2 text-left font-mono text-[11px] uppercase">kontekst</th>
              <th className="px-3 py-2 text-left font-mono text-[11px] uppercase">«base»</th>
              <th className="px-3 py-2 text-left font-mono text-[11px] uppercase">retning</th>
              <th className="px-3 py-2 text-left font-mono text-[11px] uppercase">drivkraft</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            <tr><td className="px-3 py-2 font-medium">Lab (dibenzalaceton)</td><td className="px-3 py-2">NaOH</td><td className="px-3 py-2">forover (kondensasjon)</td><td className="px-3 py-2 text-stone-600">resonansstabilisert produkt + dehydrering</td></tr>
            <tr className="bg-stone-50"><td className="px-3 py-2 font-medium">Glykolyse (aldolase)</td><td className="px-3 py-2">Lys-NH₂ (kl. 1) / Zn²⁺ (kl. 2)</td><td className="px-3 py-2">revers (spalter)</td><td className="px-3 py-2 text-stone-600">videre forbruk av GAP/DHAP i glykolyse</td></tr>
            <tr><td className="px-3 py-2 font-medium">Sitronsyresyklus (citratsyntase)</td><td className="px-3 py-2">enzymets aktive sete</td><td className="px-3 py-2">forover (kondensasjon)</td><td className="px-3 py-2 text-stone-600">CoA-tioester-hydrolyse er sterkt eksergon</td></tr>
          </tbody>
        </table>
      </div>
    </Card>
  </div>
);

// ============================================================
// PAGE: Metabolism core
// ============================================================

const MetabolismPage = () => (
  <div className="space-y-6">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-rose-700">5/5 år · høyest yield</div>
      <h1 className="mt-1 font-serif text-4xl text-stone-900">Metabolisme-spinen</h1>
      <p className="mt-2 max-w-2xl text-stone-600">Glykolyse → TCA → ETC. Tegn dette helt ut én gang per dag.</p>
    </div>

    <Card className="bg-gradient-to-br from-stone-50 to-emerald-50">
      <h2 className="mb-3 font-serif text-2xl text-stone-900">Det store bildet — én tegning</h2>
      <svg viewBox="0 0 720 360" className="w-full">
        <rect width="720" height="360" rx="8" fill="#fafaf9" />

        {/* Glucose */}
        <g transform="translate(20, 20)">
          <rect width="160" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b" />
          <text x="80" y="30" textAnchor="middle" fontSize="14" fontFamily="monospace" fill="#78350f">Glukose</text>
        </g>

        <text x="100" y="90" fontSize="11" fontFamily="monospace" textAnchor="middle" fill="#15803d">glykolyse</text>
        <text x="100" y="105" fontSize="9" textAnchor="middle" fill="#166534">i cytosol</text>
        <path d="M 100 70 L 100 115" stroke="#16a34a" strokeWidth="2.5" markerEnd="url(#mA)" />
        <text x="190" y="100" fontSize="10" fill="#15803d">netto: 2 ATP, 2 NADH</text>

        {/* Pyruvate */}
        <g transform="translate(20, 120)">
          <rect width="160" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b" />
          <text x="80" y="30" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#78350f">2 × Pyruvat</text>
        </g>

        <text x="100" y="190" fontSize="11" fontFamily="monospace" textAnchor="middle" fill="#15803d">PDH-kompleks</text>
        <text x="100" y="205" fontSize="9" textAnchor="middle" fill="#166534">i mitokondrie</text>
        <path d="M 100 170 L 100 215" stroke="#16a34a" strokeWidth="2.5" markerEnd="url(#mA)" />
        <text x="190" y="200" fontSize="10" fill="#15803d">+ 2 NADH, − 2 CO₂</text>

        {/* Acetyl-CoA */}
        <g transform="translate(20, 220)">
          <rect width="160" height="50" rx="8" fill="#fed7aa" stroke="#ea580c" />
          <text x="80" y="30" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#7c2d12">2 × Acetyl-CoA</text>
        </g>

        {/* TCA cycle */}
        <g transform="translate(280, 220)">
          <circle cx="80" cy="50" r="55" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
          <text x="80" y="45" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#14532d">TCA</text>
          <text x="80" y="62" textAnchor="middle" fontSize="10" fill="#166534">×2</text>
        </g>
        <path d="M 185 245 L 285 245" stroke="#16a34a" strokeWidth="2.5" markerEnd="url(#mA)" />

        <text x="450" y="240" fontSize="11" fontFamily="monospace" fill="#15803d">per Ac-CoA:</text>
        <text x="450" y="255" fontSize="10" fontFamily="monospace" fill="#166534">3 NADH + 1 FADH₂ + 1 GTP</text>
        <text x="450" y="270" fontSize="10" fontFamily="monospace" fill="#166534">+ 2 CO₂</text>

        {/* ETC */}
        <g transform="translate(280, 50)">
          <rect width="420" height="120" rx="8" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
          <text x="210" y="30" textAnchor="middle" fontSize="14" fontFamily="monospace" fill="#1e3a8a">Elektrontransportkjede</text>
          <text x="210" y="50" textAnchor="middle" fontSize="11" fill="#1e40af">Kompleks I → II → III → IV → O₂</text>
          <text x="210" y="70" textAnchor="middle" fontSize="10" fill="#1e40af">pumper H⁺ ut → gradient</text>
          <text x="210" y="100" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#dc2626">ATP-syntase: H⁺ inn → ATP</text>
        </g>

        {/* arrows from NADH/FADH2 to ETC */}
        <path d="M 350 215 Q 350 180 420 170" fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#mA)" />
        <text x="370" y="195" fontSize="9" fill="#15803d">NADH</text>
        <text x="370" y="208" fontSize="9" fill="#15803d">FADH₂</text>

        <defs>
          <marker id="mA" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#16a34a" />
          </marker>
        </defs>
      </svg>
    </Card>

    {/* Glycolysis cheat sheet */}
    <Card>
      <h3 className="mb-2 font-serif text-2xl text-stone-900">Glykolyse — 10 trinn (det du må kunne)</h3>
      <div className="grid gap-2 md:grid-cols-2 text-sm">
        <div className="space-y-1">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700">heksosetrinn (1–4): bruker 2 ATP</div>
          <div>1. <strong>Heksokinase</strong> · ATP → glukose-6-P · <em>regulering</em></div>
          <div>2. Isomerase · glukose-6-P → fruktose-6-P</div>
          <div>3. <strong>PFK-1</strong> · ATP → fruktose-1,6-BP · <em>hovedregulator</em></div>
          <div>4. <strong>Aldolase</strong> · spalter til DHAP + GAP · <em>revers aldol</em></div>
        </div>
        <div className="space-y-1">
          <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-700">triosetrinn (5–10): danner 4 ATP, 2 NADH</div>
          <div>5. Isomerase · DHAP ↔ GAP (alt går videre som GAP)</div>
          <div>6. <strong>GAPDH</strong> · NAD⁺ → NADH · <em>oksidasjonstrinn</em></div>
          <div>7. PGK · ATP-dannelse · <em>substratnivå</em></div>
          <div>8. PGM · isomerisering</div>
          <div>9. Enolase · −H₂O → PEP</div>
          <div>10. <strong>Pyruvat-kinase</strong> · ATP-dannelse · <em>regulering</em></div>
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-stone-800">
        <strong>Reguleringstrinn = trinn 1, 3, 10</strong> (de irreversible). Det er disse cellen «slår av» når den ikke trenger mer ATP.
      </div>
    </Card>

    {/* TCA cheat sheet */}
    <Card>
      <h3 className="mb-2 font-serif text-2xl text-stone-900">Sitronsyresyklus — netto per acetyl-CoA</h3>
      <div className="rounded-xl bg-stone-100 p-4 font-mono text-sm">
        <div className="text-stone-500">Acetyl-CoA + 3 NAD⁺ + Q + GDP + Pi + 2 H₂O →</div>
        <div className="mt-1 text-stone-900">HS-CoA + <span className="text-emerald-700">3 NADH</span> + <span className="text-emerald-700">1 QH₂</span> + <span className="text-emerald-700">1 GTP</span> + 2 CO₂ + 2 H⁺</div>
      </div>
      <div className="mt-3 grid gap-2 md:grid-cols-2 text-sm text-stone-700">
        <div>• Trinn 1: <strong>citratsyntase</strong> (aldol-kondensasjon, ikke-reversibel)</div>
        <div>• Trinn 3: <strong>isocitrat-DH</strong> (1. oksidative dekarboksylering, NADH)</div>
        <div>• Trinn 4: <strong>α-ketoglutarat-DH</strong> (2. oks. dek., NADH)</div>
        <div>• Trinn 5: <strong>GTP-dannelse</strong> (substratnivå)</div>
        <div>• Trinn 6: <strong>ravsyre-DH = kompleks II</strong> i ETC, FADH₂</div>
        <div>• Trinn 8: <strong>malat-DH</strong> (NADH)</div>
      </div>
    </Card>
  </div>
);

// ============================================================
// PAGE: EAS
// ============================================================

const EASPage = () => (
  <div className="space-y-6">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-rose-700">5/5 år · alltid på eksamen</div>
      <h1 className="mt-1 font-serif text-4xl text-stone-900">EAS — elektrofil aromatisk substitusjon</h1>
      <p className="mt-2 max-w-2xl text-stone-600">Du må kunne tegne mekanismen <em>med resonansformer</em> og forklare hvorfor en substituent dirigerer dit den gjør.</p>
    </div>

    <Card>
      <h2 className="mb-3 font-serif text-2xl text-stone-900">Mekanisme i 3 trinn</h2>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700">trinn 1</div>
          <div className="mt-1 font-serif text-lg text-stone-900">Generere elektrofil</div>
          <div className="mt-2 font-mono text-xs text-stone-700 space-y-1">
            <div>Nitrering: HNO₃ + H₂SO₄ → NO₂⁺</div>
            <div>Sulfonering: H₂SO₄ rykende → SO₃H⁺</div>
            <div>Halogenering: Br₂ + FeBr₃ → Br⁺</div>
            <div>F-C alkyl: RCl + AlCl₃ → R⁺</div>
            <div>F-C acyl: RCOCl + AlCl₃ → RCO⁺</div>
          </div>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700">trinn 2</div>
          <div className="mt-1 font-serif text-lg text-stone-900">Elektrofilt angrep</div>
          <div className="mt-2 text-sm text-stone-700">
            Aromatens π-elektroner angriper E⁺ → arenium-ion (positiv ladning, 3 resonansformer). Aromatisitet er midlertidig brutt.
          </div>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-amber-700">trinn 3</div>
          <div className="mt-1 font-serif text-lg text-stone-900">Gjendanne aromat</div>
          <div className="mt-2 text-sm text-stone-700">
            Base fjerner H⁺ fra det sp³-karbonet → aromatisitet gjenopprettet. <em>Substitusjon, ikke addisjon</em> — fordi aromatisk produkt er mye mer stabilt enn ikke-aromatisk addisjonsprodukt.
          </div>
        </div>
      </div>
    </Card>

    {/* Directors */}
    <Card>
      <h3 className="mb-3 font-serif text-2xl text-stone-900">Substituent-effekter — det avgjørende</h3>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-700">aktiverende + o/p-dirigerende</div>
          <div className="mt-1 font-serif text-base text-stone-900">Elektron-donerende grupper</div>
          <div className="mt-2 font-mono text-sm text-stone-700">−OH, −OR, −NH₂, −NHR, −NR₂, −R (alkyl)</div>
          <div className="mt-2 text-xs text-stone-600">
            Donerer elektroner → ringen blir mer nukleofil → reagerer raskere. Resonansstrukturene som har positiv ladning på <em>orto/para</em>-karbon er stabilisert av substituenten (lone pair gir elektroner). Meta er <em>ikke</em> stabilisert.
          </div>
        </div>
        <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 p-4">
          <div className="font-mono text-[10px] uppercase tracking-widest text-rose-700">deaktiverende + meta-dirigerende</div>
          <div className="mt-1 font-serif text-base text-stone-900">Elektron-tiltrekkende grupper</div>
          <div className="mt-2 font-mono text-sm text-stone-700">−NO₂, −CN, −SO₃H, −COOH, −COR, −CHO, −NR₃⁺</div>
          <div className="mt-2 text-xs text-stone-600">
            Tiltrekker elektroner → ringen blir mindre nukleofil → reagerer langsommere. Resonansformene med positiv ladning på orto/para er <em>destabilisert</em> (to + ladninger ved siden av). Meta er minst dårlig.
          </div>
        </div>
      </div>
      <div className="mt-3 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3 text-sm text-stone-800">
        <strong>Unntak:</strong> halogener (−F, −Cl, −Br, −I) er <em>deaktiverende men o/p-dirigerende</em>. Tiltrekker induktivt (deaktiverer) men donerer via lone pair (dirigerer o/p).
      </div>
    </Card>

    {/* Past exam questions */}
    <Card>
      <h3 className="mb-3 font-serif text-xl text-stone-900">Slik har det blitt spurt om</h3>
      <div className="space-y-2 text-sm">
        <div className="rounded-lg bg-stone-100 p-3"><strong>V21:</strong> Vis med mekanisme + resonansformer hvorfor nitrering av <em>anilin</em> gir m-isomeren (utenfor forventning, fordi anilin er protonert i sterkt sur løsning → −NH₃⁺ er meta-dirigent!).</div>
        <div className="rounded-lg bg-stone-100 p-3"><strong>V24:</strong> Hovedprodukt ved nitrering av m-brom-toluen. Toluen er o/p, brom er o/p — finn karbonet som er o/p til <em>begge</em>.</div>
        <div className="rounded-lg bg-stone-100 p-3"><strong>V24:</strong> Sekvens for å lage p-bromtoluen: <strong>først</strong> Br₂/FeBr₃ på toluen (gir o + p, separer ut p). Hvis du gjør halogenering først på benzen så toluen → får 4 ulike isomerer.</div>
        <div className="rounded-lg bg-stone-100 p-3"><strong>V25:</strong> Hva betyr «aktiverende substituent»? — at EAS går raskere enn på usubstituert benzen.</div>
      </div>
    </Card>
  </div>
);

// ============================================================
// PAGE: Kinetics
// ============================================================

const KineticsPage = () => (
  <div className="space-y-6">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-rose-700">5/5 år · garantert på eksamen</div>
      <h1 className="mt-1 font-serif text-4xl text-stone-900">Lineweaver-Burk + inhibitor-typer</h1>
      <p className="mt-2 max-w-2xl text-stone-600">Tegn plottet, identifiser inhibitor-type fra hvordan kurver endrer seg.</p>
    </div>

    {/* The plot */}
    <Card>
      <h2 className="mb-3 font-serif text-2xl text-stone-900">Lineweaver-Burk-plottet</h2>
      <svg viewBox="0 0 720 320" className="w-full">
        <rect width="720" height="320" rx="8" fill="#fafaf9" />
        {/* Axes */}
        <line x1="120" y1="40" x2="120" y2="280" stroke="#1c1917" strokeWidth="2" />
        <line x1="60" y1="220" x2="660" y2="220" stroke="#1c1917" strokeWidth="2" />
        <text x="105" y="35" fontSize="13" fontFamily="monospace" fill="#1c1917">1/V₀</text>
        <text x="665" y="225" fontSize="13" fontFamily="monospace" fill="#1c1917">1/[S]</text>

        {/* No inhibitor line */}
        <line x1="60" y1="180" x2="600" y2="80" stroke="#1c1917" strokeWidth="2" />
        <text x="610" y="80" fontSize="11" fontFamily="monospace" fill="#1c1917">uten inhibitor</text>

        {/* Competitive — same y-intercept, steeper slope */}
        <line x1="40" y1="200" x2="600" y2="50" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 3" />
        <text x="610" y="50" fontSize="11" fontFamily="monospace" fill="#dc2626">kompetitiv</text>

        {/* Uncompetitive — parallel line, shifted up */}
        <line x1="60" y1="240" x2="600" y2="140" stroke="#16a34a" strokeWidth="2" strokeDasharray="6 3" />
        <text x="610" y="140" fontSize="11" fontFamily="monospace" fill="#16a34a">ukompetitiv</text>

        {/* Non-competitive — same x-intercept, steeper */}
        <line x1="80" y1="280" x2="600" y2="20" stroke="#7c3aed" strokeWidth="2" strokeDasharray="6 3" />
        <text x="610" y="20" fontSize="11" fontFamily="monospace" fill="#7c3aed">non-kompetitiv</text>

        {/* y-intercept label */}
        <text x="80" y="135" fontSize="11" fontFamily="monospace" fill="#78716c">1/V_max</text>
        <circle cx="120" cy="130" r="3" fill="#1c1917" />

        {/* x-intercept label */}
        <text x="55" y="245" fontSize="11" fontFamily="monospace" fill="#78716c">−1/K_m</text>
        <circle cx="65" cy="220" r="3" fill="#1c1917" />
      </svg>

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 p-3">
          <div className="font-serif text-base text-stone-900">Kompetitiv</div>
          <div className="mt-1 font-mono text-xs text-stone-700">
            <div>K_m: ↑</div>
            <div>V_max: <strong>uendret</strong></div>
          </div>
          <div className="mt-2 text-xs text-stone-600">Linjer krysser samme y-aksen (1/V_max likt). Mer S overvinner I.</div>
        </div>
        <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-3">
          <div className="font-serif text-base text-stone-900">Ukompetitiv</div>
          <div className="mt-1 font-mono text-xs text-stone-700">
            <div>K_m: ↓</div>
            <div>V_max: ↓</div>
          </div>
          <div className="mt-2 text-xs text-stone-600">Parallelle linjer. I binder kun til ES, ikke fritt E.</div>
        </div>
        <div className="rounded-xl border-l-4 border-violet-500 bg-violet-50 p-3">
          <div className="font-serif text-base text-stone-900">Non-kompetitiv</div>
          <div className="mt-1 font-mono text-xs text-stone-700">
            <div>K_m: uendret (klassisk)</div>
            <div>V_max: ↓</div>
          </div>
          <div className="mt-2 text-xs text-stone-600">Linjer krysser på x-aksen. I binder annet sete.</div>
        </div>
      </div>
    </Card>

    {/* Why competitive doesn't change Vmax */}
    <Card className="bg-amber-50 border-amber-300">
      <div className="mb-2 flex items-center gap-2">
        <Pill tone="amber">klassisk eksamenspørsmål</Pill>
      </div>
      <h3 className="font-serif text-lg text-stone-900">«Hvorfor endrer ikke kompetitiv inhibitor V_max?»</h3>
      <p className="mt-2 text-sm text-stone-800">
        En kompetitiv inhibitor binder samme sete som S. Ved <em>høy nok</em> [S] blir alle enzymer mettet med S, og I-bindingen overvinnes. Maksimal hastighet (V_max) er uforandret — bare K_m øker (det trengs mer S for å nå halv-V_max). Dette er forskjellen fra non-kompetitiv (annet sete → kan ikke overvinnes med mer S).
      </p>
    </Card>
  </div>
);

// ============================================================
// PAGE: Mol bio quick
// ============================================================

const MolBioPage = () => (
  <div className="space-y-6">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-700">4/5 år · høy frekvens</div>
      <h1 className="mt-1 font-serif text-4xl text-stone-900">DNA → RNA → Protein</h1>
      <p className="mt-2 max-w-2xl text-stone-600">Mest flervalgsspørsmål her. Vit hvilket enzym gjør hva, og forskjellen prokaryot vs eukaryot.</p>
    </div>

    {/* Replication */}
    <Card>
      <h2 className="mb-3 font-serif text-2xl text-stone-900">Replikasjon — enzymer du må kunne</h2>
      <div className="overflow-hidden rounded-xl border border-stone-300">
        <table className="w-full text-sm">
          <thead className="bg-stone-100"><tr><th className="px-3 py-2 text-left font-mono text-[11px] uppercase">enzym</th><th className="px-3 py-2 text-left font-mono text-[11px] uppercase">oppgave</th></tr></thead>
          <tbody className="divide-y divide-stone-200">
            <tr><td className="px-3 py-2 font-mono">Topoisomerase</td><td className="px-3 py-2">tvinner opp dobbeltheliksen (ikke i replisomet)</td></tr>
            <tr><td className="px-3 py-2 font-mono">Helikase</td><td className="px-3 py-2">separerer de to trådene</td></tr>
            <tr><td className="px-3 py-2 font-mono">SSB-protein</td><td className="px-3 py-2">stabiliserer enkelttråden så den ikke parer opp igjen</td></tr>
            <tr><td className="px-3 py-2 font-mono">Primase</td><td className="px-3 py-2">lager kort RNA-primer (~10 nt) så DNA-pol har et 3'-OH å bygge fra</td></tr>
            <tr><td className="px-3 py-2 font-mono">DNA-pol III</td><td className="px-3 py-2">hovedreplikasjonsenzymet — leading & lagging strand (E. coli)</td></tr>
            <tr><td className="px-3 py-2 font-mono">DNA-pol I</td><td className="px-3 py-2">fjerner RNA-primer, fyller gap (har 5'→3' eksonuklease-aktivitet)</td></tr>
            <tr><td className="px-3 py-2 font-mono">Ligase</td><td className="px-3 py-2">knytter Okazaki-fragmentene sammen på lagging strand</td></tr>
          </tbody>
        </table>
      </div>
      <div className="mt-3 rounded-lg bg-stone-100 p-3 text-sm text-stone-800">
        <strong>Leading vs lagging:</strong> DNA-pol kan kun jobbe 5'→3'. Leading strand syntetiseres kontinuerlig samme retning som gaffelen beveger seg. Lagging går motsatt → må gjøres i Okazaki-fragmenter med ny primer for hver.
      </div>
    </Card>

    {/* Transcription */}
    <Card>
      <h2 className="mb-3 font-serif text-2xl text-stone-900">Transkripsjon</h2>
      <div className="grid gap-3 md:grid-cols-2 text-sm">
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-serif text-base text-stone-900">3 trinn</div>
          <ol className="mt-2 list-decimal pl-5 text-stone-700 space-y-1">
            <li>Initiering: RNA-pol binder <strong>promotor</strong> (TATA-boks i eukaryote, Pribnow-boks i prokaryote)</li>
            <li>Elongering: syntese 5'→3' av mRNA, U erstatter T</li>
            <li>Terminering: frigjøring av mRNA</li>
          </ol>
        </div>
        <div className="rounded-xl border border-stone-200 bg-white p-4">
          <div className="font-serif text-base text-stone-900">Eukaryot mRNA-prosessering</div>
          <ul className="mt-2 space-y-1 text-stone-700">
            <li>• <strong>5'-cap</strong> (7-metylguanosin) — beskytter, hjelper translasjon</li>
            <li>• <strong>3'-poly(A)-hale</strong> — beskytter, regulerer levetid</li>
            <li>• <strong>Spleising</strong> — fjerner introner, beholder eksoner (spleiseosom)</li>
          </ul>
        </div>
      </div>
    </Card>

    {/* Translation */}
    <Card>
      <h2 className="mb-3 font-serif text-2xl text-stone-900">Translasjon</h2>
      <div className="grid gap-3 md:grid-cols-3 text-sm">
        <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-3">
          <div className="font-serif text-base text-stone-900">Initiering</div>
          <div className="mt-1 text-stone-700">Liten subenhet + mRNA + initiator-tRNA (Met) → AUG start-kodon → stor subenhet binder</div>
        </div>
        <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-3">
          <div className="font-serif text-base text-stone-900">Elongering</div>
          <div className="mt-1 text-stone-700">tRNA m/aminosyre kommer i A-sete → peptidbinding dannes → translokasjon → tom tRNA forlater E-sete</div>
        </div>
        <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 p-3">
          <div className="font-serif text-base text-stone-900">Terminering</div>
          <div className="mt-1 text-stone-700">Stop-kodon (UAA, UAG, UGA) leses av release-faktor → polypeptid frigjøres</div>
        </div>
      </div>
      <div className="mt-3 rounded-lg bg-stone-100 p-3 text-xs text-stone-700">
        <strong>Genetisk kode:</strong> 64 kodoner, 20 aminosyrer → degenerert. Wobble-baseparing i 3. posisjon av kodon tillater færre tRNA-typer.
      </div>
    </Card>
  </div>
);

// ============================================================
// PAGES list & main
// ============================================================

const PAGES = [
  { id: "strategy", title: "Strategi", icon: Map },
  { id: "atp", title: "ATP", icon: Zap },
  { id: "fett", title: "Fett-katabolisme", icon: Flame },
  { id: "aldol", title: "Aldol — alle varianter", icon: Beaker },
  { id: "metabolism", title: "Metabolisme-spinen", icon: Atom },
  { id: "eas", title: "EAS", icon: Star },
  { id: "kinetics", title: "Enzymkinetikk", icon: TrendingUp },
  { id: "molbio", title: "DNA → RNA → protein", icon: Dna },
];

export default function App() {
  const [page, setPage] = useState("strategy");
  const idx = PAGES.findIndex((p) => p.id === page);

  const renderPage = () => {
    switch (page) {
      case "strategy": return <StrategyPage go={setPage} />;
      case "atp": return <ATPPage />;
      case "fett": return <FettPage />;
      case "aldol": return <AldolPage />;
      case "metabolism": return <MetabolismPage />;
      case "eas": return <EASPage />;
      case "kinetics": return <KineticsPage />;
      case "molbio": return <MolBioPage />;
      default: return <StrategyPage go={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900"
      style={{
        fontFamily: "'Source Serif 4', 'Iowan Old Style', Georgia, serif",
        backgroundImage:
          "radial-gradient(circle at 0% 0%, rgba(244,63,94,0.06), transparent 35%), radial-gradient(circle at 100% 100%, rgba(245,158,11,0.07), transparent 40%)",
      }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700;8..60,800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .font-serif { font-family: 'Source Serif 4', 'Iowan Old Style', Georgia, serif; }
        .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
      `}</style>

      <div className="mx-auto max-w-6xl p-4 md:p-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-stone-300 pb-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-500">
              IMAK2003 · høyt-yield eksamenrep · vår 2026
            </div>
            <div className="font-serif text-xl text-stone-900">Det som faktisk står på eksamen</div>
          </div>
          <div className="font-mono text-[11px] text-stone-500">side {idx + 1} / {PAGES.length}</div>
        </header>

        <nav className="mb-6 flex flex-wrap gap-1">
          {PAGES.map((p) => {
            const Icon = p.icon;
            const active = p.id === page;
            return (
              <button key={p.id} onClick={() => setPage(p.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition ${
                  active ? "border-stone-900 bg-stone-900 text-amber-100"
                  : "border-stone-300 bg-stone-50 text-stone-700 hover:border-stone-500"
                }`}>
                <Icon size={12} />
                {p.title}
              </button>
            );
          })}
        </nav>

        <main>{renderPage()}</main>

        <footer className="mt-10 flex items-center justify-between border-t border-stone-300 pt-4">
          <button onClick={() => idx > 0 && setPage(PAGES[idx - 1].id)} disabled={idx === 0}
            className="rounded-full border border-stone-300 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-stone-700 hover:border-stone-500 disabled:opacity-30">
            ← {idx > 0 ? PAGES[idx - 1].title : "—"}
          </button>
          <button onClick={() => idx < PAGES.length - 1 && setPage(PAGES[idx + 1].id)} disabled={idx === PAGES.length - 1}
            className="rounded-full bg-stone-900 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-amber-100 hover:bg-stone-800 disabled:opacity-30">
            {idx < PAGES.length - 1 ? PAGES[idx + 1].title : "—"} →
          </button>
        </footer>
      </div>
    </div>
  );
}
