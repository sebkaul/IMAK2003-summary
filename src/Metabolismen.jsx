import { useState } from "react";

const COLORS = {
  bg: "#0d1117",
  surface: "#161b22",
  border: "#21262d",
  accent: "#58a6ff",
  green: "#3fb950",
  yellow: "#d29922",
  red: "#f85149",
  purple: "#bc8cff",
  orange: "#f0883e",
  text: "#e6edf3",
  muted: "#8b949e",
};

// ─── DATA ───────────────────────────────────────────────────────────────────

const GLYCOLYSIS_STEPS = [
  { n: 1, sub: "Glukose", prod: "Glukose-6-fosfat", enz: "Heksokinase", type: "Kinase", co: "ATP→ADP", note: "Irreversibelt, reguleringstrinn ⭐ – feedback-inhibert av G6P", reg: true },
  { n: 2, sub: "Glukose-6-fosfat", prod: "Fruktose-6-fosfat", enz: "G6P-isomerase", type: "Isomerase", co: "—", note: "Aldose→Ketose isomerisering", reg: false },
  { n: 3, sub: "Fruktose-6-fosfat", prod: "Fruktose-1,6-bisfosfat", enz: "PFK-1", type: "Kinase", co: "ATP→ADP", note: "HOVED-reguleringstrinn ⭐ – inhibert av høy [ATP]", reg: true },
  { n: 4, sub: "Fruktose-1,6-bisP", prod: "DHAP + G3P", enz: "Aldolase", type: "Aldolase", co: "—", note: "C–C spalting: 1×C₆ → 2×C₃", reg: false },
  { n: 5, sub: "DHAP", prod: "Glyseraldehyd-3-P (×2)", enz: "Triosefosfat isomerase", type: "Isomerase", co: "—", note: "Fra nå: ALT SKJER 2 GANGER ×2", reg: false },
  { n: 6, sub: "G3P + NAD⁺ + Pᵢ", prod: "1,3-BPG + NADH", enz: "G3P-dehydrogenase", type: "Dehydrogenase", co: "NAD⁺", note: "Oksidering + fosforylering → NADH produsert ⭐", reg: false },
  { n: 7, sub: "1,3-BPG + ADP", prod: "3-PG + ATP", enz: "Fosfoglyserat kinase", type: "Kinase", co: "ADP→ATP", note: "Substratnivåfosforylering ⭐", reg: false },
  { n: 8, sub: "3-PG", prod: "2-PG", enz: "Fosfoglyserat mutase", type: "Isomerase", co: "—", note: "Fosfatgruppe flyttes", reg: false },
  { n: 9, sub: "2-PG", prod: "PEP + H₂O", enz: "Enolase", type: "Lyase", co: "—", note: "Dehydrering → energirik fosfatbinding", reg: false },
  { n: 10, sub: "PEP + ADP", prod: "Pyruvat + ATP", enz: "Pyruvat kinase", type: "Kinase", co: "ADP→ATP", note: "Substratnivåfosforylering, irreversibelt ⭐", reg: true },
];

const TCA_STEPS = [
  { n: 1, sub: "Acetyl-CoA (C₂) + Oksaleddiksyre (C₄)", prod: "Sitronsyre (C₆)", enz: "Citrat syntase", out: "—", note: "Kondensasjon, irreversibelt – inhibert av høy [ATP] ⭐", reg: true },
  { n: 2, sub: "Sitronsyre", prod: "Isositronsyre", enz: "Akonitase", out: "—", note: "OH-gruppe flyttes (3°→2° alkohol), forberedelse til trinn 3", reg: false },
  { n: 3, sub: "Isositronsyre", prod: "α-Ketoglutarsyre (C₅) + CO₂", enz: "Isositrat dehydrogenase", out: "NADH", note: "1. oksidative dekarboksylering, reguleringstrinn ⭐", reg: true },
  { n: 4, sub: "α-Ketoglutarsyre + CoA", prod: "Succinyl-CoA (C₄) + CO₂", enz: "α-Ketoglutarat dehydrogenase", out: "NADH", note: "2. oksidative dekarboksylering, reguleringstrinn ⭐", reg: true },
  { n: 5, sub: "Succinyl-CoA + GDP + Pᵢ", prod: "Ravsyre (Succinat) + GTP", enz: "Succinyl-CoA syntase", out: "GTP/ATP", note: "Substratnivåfosforylering ⭐", reg: false },
  { n: 6, sub: "Ravsyre", prod: "Fumarat", enz: "Ravsyre dehydrogenase (= Kompleks II!)", out: "QH₂", note: "FAD→FADH₂→Q→QH₂. DIREKTE link til elektrontransportkjeden ⭐⭐", reg: false },
  { n: 7, sub: "Fumarat + H₂O", prod: "Eplesyre (Malat)", enz: "Fumarase", out: "—", note: "Hydratisering, reversibelt", reg: false },
  { n: 8, sub: "Eplesyre", prod: "Oksaleddiksyre (C₄)", enz: "Malat dehydrogenase", out: "NADH", note: "Syklusen starter på nytt ⭐", reg: false },
];

const QUIZ_QUESTIONS = [
  {
    q: "Hvilke 3 trinn i glykolysen er viktige reguleringstrinn?",
    a: "Trinn 1, 3 og 10 (Heksokinase, PFK-1, Pyruvat kinase). Alle er irreversible.",
    hint: "Tenk: irreversible trinn = reguleringstrinn"
  },
  {
    q: "Hvilken enzymtype katalyserer flest trinn i glykolysen?",
    a: "Kinaser – 4 trinn (1, 3, 7, 10). Isomeraser tar 3 trinn (2, 5, 8).",
    hint: "Tell opp: kinase, isomerase, dehydrogenase, aldolase..."
  },
  {
    q: "Hva skjer med pyruvat under aerobe vs. anaerobe forhold?",
    a: "Aerob: Pyruvat → Acetyl-CoA → sitronsyresyklusen (maks ATP). Anaerob (muskel): Pyruvat + NADH → Laktat + NAD⁺. Anaerob (gjær): Pyruvat → Etanol + CO₂.",
    hint: "Tre mulige veier – hva regenererer NAD⁺ uten oksygen?"
  },
  {
    q: "Skriv nettoreaksjonsligningen for glykolysen.",
    a: "Glukose + 2 ADP + 2 NAD⁺ + 2 Pᵢ → 2 Pyruvat + 2 ATP + 2 NADH + 2 H⁺ + 2 H₂O",
    hint: "Husk: 2 ATP investert, 4 produsert → netto 2 ATP"
  },
  {
    q: "Hvilket trinn i sitronsyresyklusen kobler syklusen direkte til elektrontransportkjeden?",
    a: "Trinn 6 – Ravsyre dehydrogenase er identisk med Kompleks II i elektrontransportkjeden. Produserer QH₂ som direkte donerer elektroner til Q-pool.",
    hint: "Et enzym tilhører BEGGE veier..."
  },
  {
    q: "Hva er rekkefølgen av metabolitter i glukosekatabolismen?",
    a: "Glukose → Pyruvat → Acetyl-CoA → Oksaleddiksyre → Sitronsyre → ... → Oksaleddiksyre",
    hint: "OBS: Oksaleddiksyre kommer FØR sitronsyre (trinn 1 i TCA)"
  },
  {
    q: "Forklar feedback-inhibering med et eksempel fra glykolysen.",
    a: "Produktet av en reaksjonsvei hemmer et enzym tidlig i veien. Eks: Glukose-6-fosfat (produkt av trinn 1) inhiberer Heksokinase (enzym i trinn 1). Hindrer opphoping og sparer ATP.",
    hint: "Produktet → hemmer enzymet som lager det"
  },
  {
    q: "Hva er forskjellen mellom substratnivåfosforylering og oksidativ fosforylering?",
    a: "Substratnivå: direkte overføring av fosfatgruppe fra energirik forbindelse til ADP (trinn 7, 10 i glykolysen; trinn 5 i TCA). Lite ATP totalt. Oksidativ: elektrontransportkjede + protongradient → ATP syntase. Skjer i indre mitokondriemembran. Mye ATP.",
    hint: "Én er direkte, én er via elektrongradient"
  },
  {
    q: "Hva produseres per Acetyl-CoA i sitronsyresyklusen?",
    a: "3 NADH + 1 QH₂ + 1 GTP/ATP + 2 CO₂",
    hint: "Tell kofaktorer per runde"
  },
  {
    q: "Koblingsoppgave: Pyruvat kinase → ? | Ravsyre dehydrogenase → ? | RNA polymerase → ?",
    a: "Pyruvat kinase → Glykolysen | Ravsyre dehydrogenase → Sitronsyresyklus OG Elektrontransportkjeden ⭐ | RNA polymerase → Transkripsjon",
    hint: "Ravsyre dehydrogenase er spesiell – tilhører to prosesser"
  },
];

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function Badge({ children, color }) {
  const c = color === "reg" ? COLORS.red : color === "enz" ? COLORS.accent : color === "out" ? COLORS.green : COLORS.yellow;
  return (
    <span style={{ fontSize: 11, fontWeight: 700, color: c, background: c + "22", padding: "2px 7px", borderRadius: 4, whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

function StepCard({ step, type }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        background: step.reg ? COLORS.red + "11" : COLORS.surface,
        border: `1px solid ${step.reg ? COLORS.red + "55" : COLORS.border}`,
        borderRadius: 8, padding: "10px 14px", cursor: "pointer",
        marginBottom: 6, transition: "background 0.15s"
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ fontWeight: 800, fontSize: 13, color: COLORS.accent, minWidth: 22 }}>{step.n}</span>
        <span style={{ fontSize: 13, color: COLORS.text, flex: 1 }}>
          <span style={{ color: COLORS.muted }}>{step.sub}</span>
          <span style={{ color: COLORS.purple, margin: "0 6px" }}>→</span>
          <span style={{ color: COLORS.green }}>{step.prod}</span>
        </span>
        <Badge color="enz">{type === "tca" ? step.enz : step.type}</Badge>
        {step.reg && <Badge color="reg">REG ⭐</Badge>}
        {type === "tca" && step.out && step.out !== "—" && <Badge color="out">{step.out}</Badge>}
      </div>
      {open && (
        <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px solid ${COLORS.border}`, fontSize: 12, color: COLORS.muted }}>
          <div><span style={{ color: COLORS.text }}>Enzym:</span> {type === "tca" ? step.enz : step.enz || "–"}</div>
          {type !== "tca" && <div><span style={{ color: COLORS.text }}>Kofaktor:</span> {step.co}</div>}
          <div style={{ marginTop: 4, color: COLORS.yellow }}>{step.note}</div>
        </div>
      )}
    </div>
  );
}

function QuizCard({ item, idx }) {
  const [state, setState] = useState("hidden"); // hidden | hint | answer
  return (
    <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "14px 18px", marginBottom: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, marginBottom: 10 }}>
        <span style={{ color: COLORS.accent, marginRight: 8 }}>Q{idx + 1}</span>{item.q}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {state === "hidden" && (
          <>
            <button onClick={() => setState("hint")} style={btnStyle(COLORS.yellow)}>Hint</button>
            <button onClick={() => setState("answer")} style={btnStyle(COLORS.green)}>Vis svar</button>
          </>
        )}
        {state === "hint" && (
          <>
            <div style={{ fontSize: 12, color: COLORS.yellow, flex: 1 }}>💡 {item.hint}</div>
            <button onClick={() => setState("answer")} style={btnStyle(COLORS.green)}>Vis svar</button>
          </>
        )}
        {state === "answer" && (
          <div style={{ fontSize: 12, color: COLORS.green, lineHeight: 1.6 }}>✓ {item.a}</div>
        )}
      </div>
      {state !== "hidden" && (
        <button onClick={() => setState("hidden")} style={{ ...btnStyle(COLORS.muted), marginTop: 8, fontSize: 11 }}>↩ Skjul</button>
      )}
    </div>
  );
}

function btnStyle(c) {
  return {
    background: c + "22", color: c, border: `1px solid ${c}55`,
    borderRadius: 5, padding: "4px 12px", fontSize: 12, fontWeight: 700,
    cursor: "pointer", whiteSpace: "nowrap"
  };
}

// ─── OVERVIEW DIAGRAMS ───────────────────────────────────────────────────────

function CatabolismOverview() {
  const boxes = [
    { label: "GLYKOLYSEN", loc: "cytosol", out: "2 ATP + 2 NADH", color: COLORS.accent },
    { label: "Pyruvat → Acetyl-CoA", loc: "bro (pyruvat dehydrogenase)", out: "2 NADH + 2 CO₂", color: COLORS.purple },
    { label: "SITRONSYRESYKLUS", loc: "mitokondriematrix", out: "6 NADH + 2 QH₂ + 2 GTP", color: COLORS.orange },
    { label: "OKSIDATIV FOSFORYLERING", loc: "indre mitokondriemembran", out: "~26-28 ATP", color: COLORS.green },
  ];
  return (
    <div style={{ maxWidth: 480 }}>
      <div style={{ textAlign: "center", fontSize: 13, fontWeight: 800, color: COLORS.yellow, marginBottom: 4 }}>
        GLUKOSE (C₆H₁₂O₆)
      </div>
      {boxes.map((b, i) => (
        <div key={i}>
          <div style={{ display: "flex", justifyContent: "center", color: COLORS.muted, fontSize: 14 }}>↓</div>
          <div style={{ background: b.color + "15", border: `1px solid ${b.color}55`, borderRadius: 8, padding: "10px 14px" }}>
            <div style={{ fontWeight: 800, color: b.color, fontSize: 13 }}>{b.label}</div>
            <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{b.loc}</div>
            <div style={{ fontSize: 12, color: COLORS.green, marginTop: 4, fontWeight: 700 }}>→ {b.out}</div>
          </div>
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "center", color: COLORS.muted, fontSize: 14 }}>↓</div>
      <div style={{ background: COLORS.green + "22", border: `2px solid ${COLORS.green}`, borderRadius: 8, padding: "10px 14px", textAlign: "center" }}>
        <span style={{ fontWeight: 900, color: COLORS.green, fontSize: 15 }}>~30–32 ATP per glukose</span>
        <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>+ 6 CO₂ + 6 H₂O</div>
      </div>
      <div style={{ marginTop: 14, fontSize: 11, color: COLORS.muted, background: COLORS.surface, borderRadius: 6, padding: "8px 12px" }}>
        <span style={{ color: COLORS.accent, fontWeight: 700 }}>NADH → ~2.5 ATP</span> &nbsp;|&nbsp;
        <span style={{ color: COLORS.orange, fontWeight: 700 }}>QH₂ → ~1.5 ATP</span> &nbsp;(via oksidativ fosforylering)
      </div>
    </div>
  );
}

function PyruvateFate() {
  return (
    <div style={{ fontSize: 12 }}>
      <div style={{ textAlign: "center", fontWeight: 800, color: COLORS.purple, marginBottom: 10 }}>PYRUVAT — SKJEBNE</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[
          { cond: "Aerob (O₂ til stede)", path: "Pyruvat → Acetyl-CoA → TCA → ~30 ATP", col: COLORS.green },
          { cond: "Anaerob – muskelcelle", path: "Pyruvat + NADH → Laktat + NAD⁺\n(regenererer NAD⁺, kun 2 ATP totalt)", col: COLORS.yellow },
          { cond: "Anaerob – gjær", path: "Pyruvat → Acetaldehyd + CO₂ → Etanol\n(fermentering)", col: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ flex: "1 1 140px", background: x.col + "15", border: `1px solid ${x.col}55`, borderRadius: 7, padding: "8px 10px" }}>
            <div style={{ fontWeight: 700, color: x.col, marginBottom: 4 }}>{x.cond}</div>
            <div style={{ color: COLORS.text, whiteSpace: "pre-line", lineHeight: 1.5 }}>{x.path}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TCACircle() {
  const metabolites = [
    "Oksaleddiksyre (C₄)", "Sitronsyre (C₆)", "Isositronsyre (C₆)",
    "α-Ketoglutarsyre (C₅)", "Succinyl-CoA (C₄)", "Ravsyre (C₄)",
    "Fumarat (C₄)", "Eplesyre (C₄)"
  ];
  const radius = 110, cx = 140, cy = 140;
  return (
    <svg viewBox="0 0 280 280" width="280" height="280" style={{ display: "block", margin: "0 auto" }}>
      <circle cx={cx} cy={cy} r={radius} fill="none" stroke={COLORS.border} strokeWidth={1} strokeDasharray="4 3" />
      <text x={cx} y={cy - 8} textAnchor="middle" fontSize={11} fill={COLORS.accent} fontWeight="800">Sitronsyre-</text>
      <text x={cx} y={cy + 8} textAnchor="middle" fontSize={11} fill={COLORS.accent} fontWeight="800">syklus</text>
      <text x={cx} y={cy + 24} textAnchor="middle" fontSize={9} fill={COLORS.green}>matrix</text>
      {metabolites.map((m, i) => {
        const angle = (i / metabolites.length) * 2 * Math.PI - Math.PI / 2;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        const tx = cx + (radius + 18) * Math.cos(angle);
        const ty = cy + (radius + 18) * Math.sin(angle);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={6} fill={i === 0 ? COLORS.orange + "aa" : COLORS.surface} stroke={i === 0 ? COLORS.orange : COLORS.accent} strokeWidth={1.5} />
            <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" fontSize={7.5} fill={i === 0 ? COLORS.orange : COLORS.muted}
              style={{ fontFamily: "monospace" }}>
              {m.length > 18 ? m.slice(0, 16) + "…" : m}
            </text>
          </g>
        );
      })}
      <text x={cx - 125} y={cy - 30} fontSize={9} fill={COLORS.green}>+ Acetyl-CoA (C₂)</text>
      <text x={cx + 60} y={cy + 50} fontSize={9} fill={COLORS.red}>3×NADH</text>
      <text x={cx + 60} y={cy + 62} fontSize={9} fill={COLORS.orange}>1×QH₂</text>
      <text x={cx + 60} y={cy + 74} fontSize={9} fill={COLORS.yellow}>1×GTP</text>
      <text x={cx + 60} y={cy + 86} fontSize={9} fill={COLORS.muted}>2×CO₂</text>
    </svg>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────

const TABS = ["Oversikt", "Glykolysen", "Sitronsyresyklus", "Quiz"];

export default function App() {
  const [tab, setTab] = useState(0);

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'JetBrains Mono', 'Fira Code', monospace", color: COLORS.text, padding: "16px 12px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 2, marginBottom: 4 }}>IMAK2003 · EKSAMENSREV</div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: COLORS.text, lineHeight: 1.2 }}>
            Metabolisme & Energiproduksjon
          </h1>
          <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4 }}>Kap. 10, 11 (Glykolysen) + Kap. 13 (Sitronsyresyklus)</div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, flexWrap: "wrap" }}>
          {TABS.map((t, i) => (
            <button key={i} onClick={() => setTab(i)} style={{
              background: tab === i ? COLORS.accent : COLORS.surface,
              color: tab === i ? COLORS.bg : COLORS.muted,
              border: `1px solid ${tab === i ? COLORS.accent : COLORS.border}`,
              borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer"
            }}>{t}</button>
          ))}
        </div>

        {/* ── OVERSIKT ── */}
        {tab === 0 && (
          <div>
            <section style={{ marginBottom: 24 }}>
              <h2 style={h2Style}>Katabolismen — full flyt</h2>
              <CatabolismOverview />
            </section>

            <section style={{ marginBottom: 24 }}>
              <h2 style={h2Style}>Skjebnen til pyruvat</h2>
              <PyruvateFate />
            </section>

            <section style={{ marginBottom: 24 }}>
              <h2 style={h2Style}>To måter å lage ATP ⭐</h2>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { title: "Substratnivåfosforylering", desc: "Direkte overføring av fosfat fra energirik forbindelse → ADP. Glykolysen trinn 7 & 10, TCA trinn 5. Lite ATP.", col: COLORS.yellow },
                  { title: "Oksidativ fosforylering", desc: "Elektrontransportkjede + protongradient → ATP syntase. Indre mitokondriemembran. Mye ATP (~26-28).", col: COLORS.green },
                ].map((x, i) => (
                  <div key={i} style={{ flex: "1 1 200px", background: x.col + "15", border: `1px solid ${x.col}55`, borderRadius: 8, padding: "12px 14px" }}>
                    <div style={{ fontWeight: 800, color: x.col, marginBottom: 6, fontSize: 12 }}>{x.title}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted, lineHeight: 1.6 }}>{x.desc}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 8, padding: "8px 12px", background: COLORS.surface, borderRadius: 6 }}>
                ⭐ V22 oppg. 3g spør om ALLE tre: substratnivå + oksidativ + <span style={{ color: COLORS.accent }}>fotofosforylering</span> (fotosyntesen)
              </div>
            </section>
          </div>
        )}

        {/* ── GLYKOLYSEN ── */}
        {tab === 1 && (
          <div>
            <div style={{ background: COLORS.surface, borderRadius: 8, padding: "12px 14px", marginBottom: 16, fontSize: 12 }}>
              <div style={{ fontWeight: 800, color: COLORS.accent, marginBottom: 8 }}>NETTO</div>
              <code style={{ color: COLORS.green, fontSize: 11 }}>
                Glukose + 2 ADP + 2 NAD⁺ + 2 Pᵢ → 2 Pyruvat + 2 ATP + 2 NADH + 2 H⁺ + 2 H₂O
              </code>
              <div style={{ marginTop: 8, display: "flex", gap: 12, flexWrap: "wrap", fontSize: 11 }}>
                <span style={{ color: COLORS.red }}>2 ATP investert (trinn 1, 3)</span>
                <span style={{ color: COLORS.green }}>4 ATP produsert (trinn 7×2, 10×2)</span>
                <span style={{ color: COLORS.yellow }}>= netto 2 ATP</span>
              </div>
            </div>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 10 }}>
              Klikk på et trinn for detaljer. <span style={{ color: COLORS.red }}>Rød bakgrunn = reguleringstrinn.</span>
            </div>
            <div style={{ fontSize: 11, color: COLORS.accent, background: COLORS.accent + "11", borderRadius: 6, padding: "6px 10px", marginBottom: 10 }}>
              ⭐ V24 flervalg: Kinaser katalyserer flest trinn (4 stk: 1, 3, 7, 10). Reguleringstrinn: 1, 3 og 10.
            </div>
            {GLYCOLYSIS_STEPS.map((s, i) => (
              <StepCard key={i} step={s} type="glykolyse" />
            ))}
          </div>
        )}

        {/* ── TCA ── */}
        {tab === 2 && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <TCACircle />
            </div>
            <div style={{ background: COLORS.surface, borderRadius: 8, padding: "12px 14px", marginBottom: 14, fontSize: 12 }}>
              <div style={{ fontWeight: 800, color: COLORS.orange, marginBottom: 6 }}>NETTO per Acetyl-CoA</div>
              <code style={{ color: COLORS.green, fontSize: 11 }}>
                Acetyl-CoA + 3 NAD⁺ + Q + GDP + Pᵢ + 2 H₂O → CoA + 3 NADH + QH₂ + GTP + 2 CO₂
              </code>
              <div style={{ marginTop: 8, fontSize: 11, color: COLORS.muted }}>
                Per glukose (×2): <span style={{ color: COLORS.green }}>6 NADH + 2 QH₂ + 2 GTP + 4 CO₂</span>
              </div>
            </div>
            <div style={{ fontSize: 11, color: COLORS.yellow, background: COLORS.yellow + "11", borderRadius: 6, padding: "6px 10px", marginBottom: 10 }}>
              ⭐ V25: Vanligste reaksjonstype = oksidasjon. V23: Ravsyre dehydrogenase = Kompleks II.
            </div>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 10 }}>
              Pyruvat → matrix via <span style={{ color: COLORS.accent }}>sekundær aktiv transport (symport med H⁺)</span>
            </div>
            {TCA_STEPS.map((s, i) => (
              <StepCard key={i} step={s} type="tca" />
            ))}
          </div>
        )}

        {/* ── QUIZ ── */}
        {tab === 3 && (
          <div>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 14 }}>
              {QUIZ_QUESTIONS.length} spørsmål · Klikk «Vis svar» når du er klar.
            </div>
            {QUIZ_QUESTIONS.map((q, i) => (
              <QuizCard key={i} item={q} idx={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const h2Style = { fontSize: 13, fontWeight: 800, color: COLORS.muted, letterSpacing: 1, textTransform: "uppercase", marginTop: 0, marginBottom: 12 };
