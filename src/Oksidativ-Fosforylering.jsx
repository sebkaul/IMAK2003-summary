import { useState } from "react";

const COLORS = {
  bg: "#0a0e17",
  membrane: "#1a3a5c",
  membraneLight: "#264d73",
  matrix: "#0d1520",
  ims: "#141e2d",
  accent1: "#4fc3f7", // cyan - electrons
  accent2: "#ff7043", // orange - H+
  accent3: "#66bb6a", // green - ATP
  accent4: "#ab47bc", // purple
  accent5: "#ffd54f", // gold
  text: "#e0e7ef",
  textDim: "#8899aa",
  correct: "#4caf50",
  wrong: "#ef5350",
  cardBg: "#111827",
  cardBorder: "#1e2d40",
};

// ── ETC OVERVIEW DIAGRAM ──
function ETCDiagram() {
  return (
    <svg viewBox="0 0 900 420" style={{ width: "100%", maxWidth: 900 }}>
      <defs>
        <linearGradient id="membGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a3a5c" />
          <stop offset="50%" stopColor="#264d73" />
          <stop offset="100%" stopColor="#1a3a5c" />
        </linearGradient>
        <linearGradient id="protonGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff7043" />
          <stop offset="100%" stopColor="#ff704300" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Labels */}
      <text x="450" y="28" textAnchor="middle" fill={COLORS.accent2} fontSize="13" fontWeight="600">
        INTERMEMBRANROM (høy [H⁺])
      </text>
      <text x="450" y="408" textAnchor="middle" fill={COLORS.accent1} fontSize="13" fontWeight="600">
        MATRIX (lav [H⁺])
      </text>

      {/* Membrane */}
      <rect x="20" y="140" width="860" height="80" rx="6" fill="url(#membGrad)" opacity="0.8" />
      <text x="895" y="185" textAnchor="end" fill={COLORS.textDim} fontSize="10">
        INDRE MEMBRAN
      </text>

      {/* ─── COMPLEX I ─── */}
      <rect x="60" y="115" width="100" height="130" rx="10" fill="#1565c0" stroke="#42a5f5" strokeWidth="1.5" />
      <text x="110" y="160" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">I</text>
      <text x="110" y="178" textAnchor="middle" fill="#bbdefb" fontSize="9">NADH</text>
      <text x="110" y="190" textAnchor="middle" fill="#bbdefb" fontSize="9">dehydrogenase</text>
      <text x="110" y="210" textAnchor="middle" fill={COLORS.accent1} fontSize="9">FMN, Fe-S</text>
      {/* NADH input */}
      <text x="110" y="270" textAnchor="middle" fill={COLORS.accent1} fontSize="11" fontWeight="600">
        NADH → NAD⁺
      </text>
      {/* H+ arrows */}
      <line x1="90" y1="135" x2="90" y2="65" stroke={COLORS.accent2} strokeWidth="2" markerEnd="url(#arrowOrange)" />
      <line x1="110" y1="135" x2="110" y2="55" stroke={COLORS.accent2} strokeWidth="2" />
      <line x1="130" y1="135" x2="130" y2="65" stroke={COLORS.accent2} strokeWidth="2" />
      <text x="110" y="50" textAnchor="middle" fill={COLORS.accent2} fontSize="11" fontWeight="700">4 H⁺</text>

      {/* ─── Q shuttle I→III ─── */}
      <circle cx="200" cy="180" r="16" fill="#ffa726" stroke="#ffcc02" strokeWidth="1.5" />
      <text x="200" y="184" textAnchor="middle" fill="#333" fontSize="11" fontWeight="700">Q</text>
      <path d="M 216 180 C 240 180, 240 180, 310 180" stroke={COLORS.accent5} strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
      <text x="255" y="172" textAnchor="middle" fill={COLORS.accent5} fontSize="9">QH₂</text>

      {/* ─── COMPLEX II ─── */}
      <rect x="250" y="155" width="80" height="90" rx="10" fill="#6a1b9a" stroke="#ba68c8" strokeWidth="1.5" />
      <text x="290" y="190" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">II</text>
      <text x="290" y="207" textAnchor="middle" fill="#e1bee7" fontSize="8">Succinat DH</text>
      <text x="290" y="219" textAnchor="middle" fill="#e1bee7" fontSize="8">FAD</text>
      <text x="290" y="270" textAnchor="middle" fill={COLORS.accent4} fontSize="10" fontWeight="600">
        Ravsyre → Røyksyre
      </text>
      <text x="290" y="285" textAnchor="middle" fill={COLORS.accent2} fontSize="10" fontWeight="700">
        0 H⁺ ⚠️
      </text>
      {/* Q from II */}
      <circle cx="350" cy="180" r="12" fill="#ffa726" stroke="#ffcc02" strokeWidth="1" />
      <text x="350" y="184" textAnchor="middle" fill="#333" fontSize="9" fontWeight="700">Q</text>
      <path d="M 362 180 C 380 180, 380 175, 405 175" stroke={COLORS.accent5} strokeWidth="1.5" strokeDasharray="4 3" fill="none" />

      {/* ─── COMPLEX III ─── */}
      <rect x="400" y="115" width="100" height="130" rx="10" fill="#00695c" stroke="#4db6ac" strokeWidth="1.5" />
      <text x="450" y="160" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">III</text>
      <text x="450" y="178" textAnchor="middle" fill="#b2dfdb" fontSize="9">Cytokrom bc₁</text>
      <text x="450" y="196" textAnchor="middle" fill={COLORS.accent1} fontSize="9">QH₂ → Cyt c</text>
      {/* H+ */}
      <line x1="430" y1="135" x2="430" y2="65" stroke={COLORS.accent2} strokeWidth="2" />
      <line x1="450" y1="135" x2="450" y2="55" stroke={COLORS.accent2} strokeWidth="2" />
      <line x1="470" y1="135" x2="470" y2="65" stroke={COLORS.accent2} strokeWidth="2" />
      <text x="450" y="50" textAnchor="middle" fill={COLORS.accent2} fontSize="11" fontWeight="700">4 H⁺</text>

      {/* ─── Cyt c shuttle ─── */}
      <circle cx="545" cy="125" r="14" fill="#e53935" stroke="#ef9a9a" strokeWidth="1.5" />
      <text x="545" y="118" textAnchor="middle" fill="white" fontSize="7" fontWeight="700">Cyt</text>
      <text x="545" y="130" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">c</text>
      <path d="M 559 125 C 580 125, 590 130, 610 130" stroke="#ef9a9a" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
      <text x="580" y="108" textAnchor="middle" fill="#ef9a9a" fontSize="9">III → IV</text>
      <text x="580" y="96" textAnchor="middle" fill={COLORS.wrong} fontSize="8" fontWeight="700">⚠️ IKKE I/II→III!</text>

      {/* ─── COMPLEX IV ─── */}
      <rect x="610" y="115" width="100" height="130" rx="10" fill="#b71c1c" stroke="#ef5350" strokeWidth="1.5" />
      <text x="660" y="160" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">IV</text>
      <text x="660" y="178" textAnchor="middle" fill="#ffcdd2" fontSize="9">Cyt c oksidase</text>
      <text x="660" y="196" textAnchor="middle" fill="#ffcdd2" fontSize="9">O₂ → H₂O</text>
      {/* H+ */}
      <line x1="650" y1="135" x2="650" y2="65" stroke={COLORS.accent2} strokeWidth="2" />
      <line x1="670" y1="135" x2="670" y2="55" stroke={COLORS.accent2} strokeWidth="2" />
      <text x="660" y="50" textAnchor="middle" fill={COLORS.accent2} fontSize="11" fontWeight="700">2 H⁺</text>
      {/* O2 */}
      <text x="660" y="270" textAnchor="middle" fill="#4fc3f7" fontSize="11" fontWeight="700">
        ½O₂ + 2H⁺ → H₂O
      </text>

      {/* ─── COMPLEX V ─── */}
      <rect x="770" y="105" width="90" height="150" rx="12" fill="#1b5e20" stroke="#66bb6a" strokeWidth="2" />
      <text x="815" y="148" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">V</text>
      <text x="815" y="166" textAnchor="middle" fill="#c8e6c9" fontSize="9">ATP-syntase</text>
      {/* H+ flowing back DOWN */}
      <line x1="815" y1="65" x2="815" y2="105" stroke={COLORS.accent2} strokeWidth="2.5" strokeDasharray="3 3" />
      <text x="815" y="55" textAnchor="middle" fill={COLORS.accent2} fontSize="10">H⁺ tilbake</text>
      {/* ATP out */}
      <text x="815" y="200" textAnchor="middle" fill={COLORS.accent3} fontSize="10" fontWeight="700">F₀ (membran)</text>
      <text x="815" y="218" textAnchor="middle" fill={COLORS.accent3} fontSize="10" fontWeight="700">F₁ (matrix)</text>
      <text x="815" y="270" textAnchor="middle" fill={COLORS.accent3} fontSize="13" fontWeight="700" filter="url(#glow)">
        ADP + Pᵢ → ATP
      </text>

      {/* Summary bar */}
      <rect x="60" y="310" width="800" height="45" rx="8" fill="#111827" stroke="#1e2d40" strokeWidth="1" />
      <text x="460" y="330" textAnchor="middle" fill={COLORS.text} fontSize="11">
        Per NADH: I(4) + III(4) + IV(2) = 10 H⁺ pumpes → ~2.5 ATP
      </text>
      <text x="460" y="347" textAnchor="middle" fill={COLORS.textDim} fontSize="11">
        Per QH₂/FADH₂: II(0) + III(4) + IV(2) = 6 H⁺ pumpes → ~1.5 ATP
      </text>

      {/* Legends */}
      <rect x="60" y="370" width="10" height="10" rx="2" fill={COLORS.accent1} />
      <text x="76" y="379" fill={COLORS.textDim} fontSize="9">Elektronflyt</text>
      <rect x="160" y="370" width="10" height="10" rx="2" fill={COLORS.accent2} />
      <text x="176" y="379" fill={COLORS.textDim} fontSize="9">H⁺ pumpes</text>
      <rect x="260" y="370" width="10" height="10" rx="2" fill={COLORS.accent5} />
      <text x="276" y="379" fill={COLORS.textDim} fontSize="9">Mobile bærere (Q, Cyt c)</text>
      <rect x="430" y="370" width="10" height="10" rx="2" fill={COLORS.accent3} />
      <text x="446" y="379" fill={COLORS.textDim} fontSize="9">ATP produksjon</text>
    </svg>
  );
}

// ── ATP SYNTHASE DETAIL ──
function ATPSynthaseDiagram() {
  return (
    <svg viewBox="0 0 500 400" style={{ width: "100%", maxWidth: 500 }}>
      {/* Membrane */}
      <rect x="50" y="200" width="400" height="40" rx="4" fill="url(#membGrad2)" opacity="0.7" />
      <defs>
        <linearGradient id="membGrad2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a3a5c" />
          <stop offset="100%" stopColor="#264d73" />
        </linearGradient>
      </defs>
      <text x="460" y="225" fill={COLORS.textDim} fontSize="9">Indre membran</text>

      <text x="250" y="190" textAnchor="middle" fill={COLORS.accent2} fontSize="10">← Intermembranrom (H⁺ høy)</text>
      <text x="250" y="260" textAnchor="middle" fill={COLORS.accent1} fontSize="10">← Matrix</text>

      {/* F0 - in membrane */}
      <rect x="180" y="195" width="140" height="50" rx="8" fill="#1b5e20" stroke="#4caf50" strokeWidth="1.5" opacity="0.9" />
      <text x="250" y="215" textAnchor="middle" fill="#a5d6a7" fontSize="11" fontWeight="600">F₀</text>
      <text x="250" y="230" textAnchor="middle" fill="#c8e6c9" fontSize="8">a₁ b₂ c₁₀₋₁₄</text>
      {/* c-ring */}
      <ellipse cx="250" cy="220" rx="30" ry="12" fill="none" stroke="#66bb6a" strokeWidth="1" strokeDasharray="3 2" />

      {/* F1 - in matrix */}
      <ellipse cx="250" cy="300" rx="55" ry="35" fill="#0d47a1" stroke="#42a5f5" strokeWidth="1.5" />
      <text x="250" y="295" textAnchor="middle" fill="white" fontSize="11" fontWeight="600">F₁</text>
      <text x="250" y="310" textAnchor="middle" fill="#bbdefb" fontSize="8">α₃β₃γδε</text>

      {/* γ shaft connecting F0 to F1 */}
      <line x1="250" y1="245" x2="250" y2="265" stroke="#ffb74d" strokeWidth="4" />
      <text x="270" y="258" fill="#ffb74d" fontSize="9">γ (rotor)</text>

      {/* Stator arm */}
      <line x1="195" y1="195" x2="195" y2="270" stroke="#5c6bc0" strokeWidth="3" />
      <text x="170" y="270" textAnchor="end" fill="#7986cb" fontSize="9">b₂ (stator)</text>

      {/* H+ flow through F0 */}
      <path d="M 250 170 Q 250 180, 250 195" stroke={COLORS.accent2} strokeWidth="2" strokeDasharray="4 3" fill="none" />
      <text x="290" y="175" fill={COLORS.accent2} fontSize="10" fontWeight="600">H⁺ inn</text>

      {/* ATP out */}
      <text x="330" y="300" fill={COLORS.accent3} fontSize="11" fontWeight="700">→ ATP</text>
      <text x="330" y="315" fill={COLORS.textDim} fontSize="9">frigis!</text>

      {/* Labels */}
      <rect x="50" y="345" width="400" height="50" rx="6" fill={COLORS.cardBg} stroke={COLORS.cardBorder} strokeWidth="1" />
      <text x="250" y="363" textAnchor="middle" fill={COLORS.accent3} fontSize="10" fontWeight="600">
        Rotor: c-ring + γ + ε  |  Stator: alt annet (a, b₂, α₃β₃, δ)
      </text>
      <text x="250" y="380" textAnchor="middle" fill={COLORS.textDim} fontSize="9">
        Katalytisk sete i α₃β₃-hexameren → 3 seter med ulik konformasjon
      </text>
    </svg>
  );
}

// ── BINDING CHANGE MECHANISM ──
function BindingChangeDiagram() {
  const states = [
    { name: "Åpent", color: "#66bb6a", desc: "ATP frigitt. Ny ADP + Pᵢ ankommer. Svake bindinger." },
    { name: "Løst", color: "#ffa726", desc: "Sterkere bindinger mellom ADP + Pᵢ og setet." },
    { name: "Lukket", color: "#ef5350", desc: "ATP dannes SPONTANT. Svært sterke bindinger — ATP sitter fast." },
  ];
  return (
    <div style={{ background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 16 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.accent3, marginBottom: 12 }}>
        "Binding Change" — 3 konformasjoner
      </div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {states.map((s, i) => (
          <div key={i} style={{
            flex: "1 1 140px", minWidth: 140,
            background: `${s.color}15`, border: `1px solid ${s.color}40`,
            borderRadius: 8, padding: 10,
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: s.color }}>{i + 1}. {s.name}</div>
            <div style={{ fontSize: 11, color: COLORS.text, marginTop: 4 }}>{s.desc}</div>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, padding: 10, background: "#1b5e2020", border: "1px solid #66bb6a40",
        borderRadius: 6, fontSize: 11, color: COLORS.accent3, fontWeight: 600,
      }}>
        ⭐ Nøkkelinnsikt: Energien fra protongradienten brukes IKKE til å danne ATP (det skjer spontant).
        Energien brukes til å FRIGJØRE ATP fra katalytisk sete via konformasjonsendring.
      </div>
    </div>
  );
}

// ── QUIZ SECTION ──
const quizQuestions = [
  { q: "Kompleks I: Hva er elektrondonor og hva er prostetisk gruppe?", a: "Elektrondonor: NADH (oksideres til NAD⁺). Prostetisk gruppe: FMN (flavin mononukleotid) + Fe-S-klustere. Elektroner → Q → QH₂. Pumper 4 H⁺." },
  { q: "Kompleks II: Pumper det protoner?", a: "NEI — for lite energi frigis. Derfor gir FADH₂/QH₂ ~1.5 ATP vs NADH ~2.5 ATP. Kompleks II = ravsyre dehydrogenase fra sitronsyresyklusen (trinn 6)." },
  { q: "Cytokrom c: Transporterer den elektroner fra kompleks I og II til III?", a: "NEI! ⚠️ Eksamensfelle (V22). Cyt c transporterer elektroner fra kompleks III → IV. Det er Q/QH₂ som shuttler fra I/II → III." },
  { q: "Protongradienten dannes over hvilken membran?", a: "INDRE mitokondriemembranen! ⚠️ \"Yttermembranen\" er FEIL (V22 felle). H⁺ pumpes fra matrix → intermembranrom." },
  { q: "NADH: Blir det oksidert eller redusert i ETC?", a: "OKSIDERT til NAD⁺ (avgir elektroner). ⚠️ \"NADH reduseres til NAD⁺\" er FEIL (V22)." },
  { q: "ATP-syntase: Beskriv F₀ vs F₁.", a: "F₀: I membranen, protonkanal, underenheter a₁b₂c₁₀₋₁₄. F₁: I matrix, katalytiske seter, α₃β₃γδε. Rotor = c + γ + ε. Stator = resten." },
  { q: "Binding change: Hva brukes energien fra protongradienten til?", a: "Til å FRIGJØRE ATP fra katalytisk sete (konformasjonsendring lukket→åpent). Selve ATP-dannelsen skjer spontant!" },
  { q: "Hva skjer hvis kompleks IV hemmes (f.eks. cyanid)?", a: "Ingen e⁻-overføring til O₂ → ETC stopper → gradient kollapser → ingen oksidativ fosforylering. O₂ forbrukes IKKE. Cellen er begrenset til glykolyse (2 ATP/glukose)." },
  { q: "Total ATP per glukose (aerob)?", a: "Glykolyse: 2 ATP + 2 NADH. Pyruvat→AcCoA: 2 NADH. Sitronsyresyklus: 2 GTP + 6 NADH + 2 QH₂. Oksfos: 10×2.5 + 2×1.5 = 28 ATP. Totalt ~32 ATP." },
  { q: "Nevn de 3 typene fosforylering og forskjellen.", a: "1) Substratnivå: direkte fosfatoverføring, ingen membran. 2) Oksidativ: ETC → protongradient → ATP-syntase, indre mito.membran, krever O₂. 3) Foto: lys → ETC → gradient → ATP-syntase, tylakoidmembran, lager NADPH." },
  { q: "FAD mottar elektroner fra NADH — riktig eller galt?", a: "GALT! ⚠️ FMN (i kompleks I) mottar fra NADH. FAD er i kompleks II og mottar fra ravsyre (succinat)." },
  { q: "Hva skjer ved anaerobe forhold?", a: "ETC stopper helt → ingen oksfos → celle begrenset til glykolyse + fermentering (laktat/etanol). ATP-yield: ~32 → bare 2 per glukose." },
];

function Quiz() {
  const [idx, setIdx] = useState(0);
  const [showA, setShowA] = useState(false);
  const [score, setScore] = useState({ right: 0, wrong: 0 });

  const q = quizQuestions[idx];

  const handleMark = (correct) => {
    setScore(s => ({ ...s, [correct ? "right" : "wrong"]: s[correct ? "right" : "wrong"] + 1 }));
    setShowA(false);
    setIdx(i => (i + 1) % quizQuestions.length);
  };

  return (
    <div style={{ background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ color: COLORS.textDim, fontSize: 12 }}>Kort {idx + 1}/{quizQuestions.length}</span>
        <span style={{ fontSize: 12 }}>
          <span style={{ color: COLORS.correct }}>✓ {score.right}</span>
          {" "}
          <span style={{ color: COLORS.wrong }}>✗ {score.wrong}</span>
        </span>
      </div>

      <div style={{
        background: "#0d1520", borderRadius: 8, padding: 14, marginBottom: 12,
        border: "1px solid #1e2d40", minHeight: 50,
      }}>
        <div style={{ color: COLORS.accent1, fontSize: 13, fontWeight: 600 }}>{q.q}</div>
      </div>

      {showA && (
        <div style={{
          background: "#1b5e2015", borderRadius: 8, padding: 14, marginBottom: 12,
          border: "1px solid #66bb6a30",
        }}>
          <div style={{ color: COLORS.text, fontSize: 12, lineHeight: 1.5 }}>{q.a}</div>
        </div>
      )}

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {!showA ? (
          <button onClick={() => setShowA(true)} style={{
            flex: 1, padding: "8px 14px", borderRadius: 6, border: `1px solid ${COLORS.accent1}40`,
            background: `${COLORS.accent1}15`, color: COLORS.accent1, cursor: "pointer", fontSize: 12,
            fontWeight: 600,
          }}>
            Vis svar
          </button>
        ) : (
          <>
            <button onClick={() => handleMark(true)} style={{
              flex: 1, padding: "8px 14px", borderRadius: 6, border: `1px solid ${COLORS.correct}40`,
              background: `${COLORS.correct}15`, color: COLORS.correct, cursor: "pointer", fontSize: 12,
              fontWeight: 600,
            }}>
              ✓ Kunne det
            </button>
            <button onClick={() => handleMark(false)} style={{
              flex: 1, padding: "8px 14px", borderRadius: 6, border: `1px solid ${COLORS.wrong}40`,
              background: `${COLORS.wrong}15`, color: COLORS.wrong, cursor: "pointer", fontSize: 12,
              fontWeight: 600,
            }}>
              ✗ Øv mer
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ── ATP ACCOUNTING TABLE ──
function ATPTable() {
  const rows = [
    { stage: "Glykolyse", loc: "Cytosol", atp: "2", nadh: "2", qh2: "—" },
    { stage: "Pyruvat → Acetyl-CoA (×2)", loc: "Matrix", atp: "—", nadh: "2", qh2: "—" },
    { stage: "Sitronsyresyklus (×2)", loc: "Matrix", atp: "2 (GTP)", nadh: "6", qh2: "2" },
    { stage: "Sum koenzymer", loc: "", atp: "", nadh: "10", qh2: "2", bold: true },
    { stage: "Oksidativ fosforylering", loc: "Indre membran", atp: "28", nadh: "", qh2: "", bold: true, highlight: true },
    { stage: "TOTALT", loc: "", atp: "~32", nadh: "", qh2: "", bold: true, highlight: true },
  ];

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
        <thead>
          <tr>
            {["Trinn", "Lokalisering", "ATP", "NADH", "QH₂"].map(h => (
              <th key={h} style={{
                textAlign: "left", padding: "6px 8px", borderBottom: `1px solid ${COLORS.cardBorder}`,
                color: COLORS.textDim, fontWeight: 600, fontSize: 10,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ background: r.highlight ? `${COLORS.accent3}10` : "transparent" }}>
              <td style={{ padding: "5px 8px", color: r.bold ? COLORS.accent3 : COLORS.text, fontWeight: r.bold ? 700 : 400, borderBottom: `1px solid ${COLORS.cardBorder}20` }}>{r.stage}</td>
              <td style={{ padding: "5px 8px", color: COLORS.textDim, borderBottom: `1px solid ${COLORS.cardBorder}20` }}>{r.loc}</td>
              <td style={{ padding: "5px 8px", color: r.bold ? COLORS.accent3 : COLORS.text, fontWeight: r.bold ? 700 : 400, borderBottom: `1px solid ${COLORS.cardBorder}20` }}>{r.atp}</td>
              <td style={{ padding: "5px 8px", color: COLORS.accent1, borderBottom: `1px solid ${COLORS.cardBorder}20` }}>{r.nadh}</td>
              <td style={{ padding: "5px 8px", color: COLORS.accent4, borderBottom: `1px solid ${COLORS.cardBorder}20` }}>{r.qh2}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ fontSize: 10, color: COLORS.textDim, marginTop: 6 }}>
        10 NADH × 2.5 + 2 QH₂ × 1.5 = 25 + 3 = 28 ATP fra oksfos. NADH fra glykolyse koster litt energi å shuttle inn → "~30-32".
      </div>
    </div>
  );
}

// ── INHIBITION SCENARIOS ──
function InhibitionPanel() {
  const [scenario, setScenario] = useState(0);
  const scenarios = [
    {
      title: "Kompleks IV hemmet (cyanid)",
      icon: "☠️",
      effects: [
        "Ingen e⁻-overføring til O₂ → hele kjeden stopper",
        "Ingen protonpumping → gradient kollapser",
        "Ingen oksfos → 0 ATP fra ETC",
        "O₂ forbrukes IKKE (V25 oppg 3c iii)",
        "Celle begrenset til glykolyse → 2 ATP/glukose",
      ],
    },
    {
      title: "Kompleks I hemmet (rotenon)",
      icon: "🧪",
      effects: [
        "NADH kan ikke donere e⁻ → NAD⁺ regenereres ikke",
        "Q/QH₂ får kun e⁻ fra kompleks II",
        "Redusert gradient → mindre ATP",
        "Sitronsyresyklus bremser (trenger NAD⁺)",
        "Hele metabolismen påvirkes (V23 oppg 3d)",
      ],
    },
    {
      title: "Anaerobe forhold (uten O₂)",
      icon: "🫁",
      effects: [
        "ETC stopper helt → ingen oksfos",
        "Celle bruker glykolyse + fermentering",
        "Laktat (dyr) eller etanol (gjær) produseres",
        "ATP: ~32 → bare 2 per glukose",
        "Fermentering regenererer NAD⁺ (V25 oppg 3c i)",
      ],
    },
  ];
  const s = scenarios[scenario];

  return (
    <div style={{ background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 16 }}>
      <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
        {scenarios.map((sc, i) => (
          <button key={i} onClick={() => setScenario(i)} style={{
            flex: 1, padding: "6px 8px", borderRadius: 6, fontSize: 10, fontWeight: 600,
            border: `1px solid ${i === scenario ? COLORS.accent2 : COLORS.cardBorder}`,
            background: i === scenario ? `${COLORS.accent2}20` : "transparent",
            color: i === scenario ? COLORS.accent2 : COLORS.textDim,
            cursor: "pointer",
          }}>
            {sc.icon} {sc.title.split("(")[0].trim()}
          </button>
        ))}
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.accent2, marginBottom: 8 }}>
        {s.icon} {s.title}
      </div>
      {s.effects.map((e, i) => (
        <div key={i} style={{
          fontSize: 11, color: COLORS.text, padding: "4px 0", paddingLeft: 12,
          borderLeft: `2px solid ${COLORS.accent2}30`,
          marginBottom: 2,
        }}>
          → {e}
        </div>
      ))}
    </div>
  );
}

// ── EXAM TRAPS ──
function ExamTraps() {
  const traps = [
    { stmt: "Kompleks V består av en rotor og en stator", correct: true, src: "V22" },
    { stmt: "F₀ i ATP syntase inneholder protonkanal", correct: true, src: "V22" },
    { stmt: "O₂ blir redusert til H₂O", correct: true, src: "V22" },
    { stmt: "NADH oksideres til NAD⁺, Q reduseres til QH₂", correct: true, src: "V22" },
    { stmt: "Protonkonsentrasjonsgradient over yttermembranen", correct: false, src: "V22", why: "INDRE membran!" },
    { stmt: "NADH blir redusert til NAD⁺", correct: false, src: "V22", why: "NADH OKSIDERES" },
    { stmt: "Cyt C fra kompleks I og II til III", correct: false, src: "V22", why: "Cyt c: III → IV" },
    { stmt: "FAD mottar elektroner fra NADH", correct: false, src: "V22", why: "FMN i kompleks I. FAD er i kompleks II" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {traps.map((t, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "flex-start", gap: 8, padding: "6px 10px",
          background: t.correct ? `${COLORS.correct}08` : `${COLORS.wrong}08`,
          borderRadius: 6, borderLeft: `3px solid ${t.correct ? COLORS.correct : COLORS.wrong}`,
        }}>
          <span style={{ fontSize: 14, flexShrink: 0 }}>{t.correct ? "✅" : "❌"}</span>
          <div style={{ flex: 1 }}>
            <span style={{ fontSize: 11, color: COLORS.text }}>{t.stmt}</span>
            {t.why && <span style={{ fontSize: 10, color: COLORS.wrong, marginLeft: 6 }}>— {t.why}</span>}
            <span style={{ fontSize: 9, color: COLORS.textDim, marginLeft: 6 }}>({t.src})</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── 3 TYPES OF PHOSPHORYLATION ──
function PhosphorylationComparison() {
  const types = [
    { name: "Substratnivåfosforylering", color: "#ffa726", mech: "Direkte fosfatoverføring fra energirik forbindelse → ADP", where: "Cytosol / matrix", needs: "Ingen membran", ex: "Glykolyse, sitronsyresyklus" },
    { name: "Oksidativ fosforylering", color: "#4fc3f7", mech: "ETC → protongradient → ATP-syntase", where: "Indre mito.membran", needs: "O₂", ex: "Mitokondriene" },
    { name: "Fotofosforylering", color: "#66bb6a", mech: "Lys → ETC → protongradient → ATP-syntase", where: "Tylakoidmembran", needs: "Lys", ex: "Kloroplaster. Lager NADPH, ikke NADH" },
  ];

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {types.map((t, i) => (
        <div key={i} style={{
          flex: "1 1 150px", minWidth: 150,
          background: `${t.color}08`, border: `1px solid ${t.color}25`, borderRadius: 8, padding: 10,
        }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: t.color, marginBottom: 6 }}>{t.name}</div>
          <div style={{ fontSize: 10, color: COLORS.text, marginBottom: 4 }}><b>Mekanisme:</b> {t.mech}</div>
          <div style={{ fontSize: 10, color: COLORS.text, marginBottom: 4 }}><b>Hvor:</b> {t.where}</div>
          <div style={{ fontSize: 10, color: COLORS.text, marginBottom: 4 }}><b>Krever:</b> {t.needs}</div>
          <div style={{ fontSize: 10, color: COLORS.textDim }}>{t.ex}</div>
        </div>
      ))}
    </div>
  );
}

// ── MAIN APP ──
const SECTIONS = [
  { id: "etc", label: "ETC Oversikt" },
  { id: "synthase", label: "ATP-syntase" },
  { id: "binding", label: "Binding Change" },
  { id: "inhibition", label: "Hemming" },
  { id: "atp", label: "ATP-regnskap" },
  { id: "phos", label: "3 Fosforyleringer" },
  { id: "traps", label: "Eksamensfeller" },
  { id: "quiz", label: "Quiz" },
];

export default function App() {
  const [active, setActive] = useState("etc");

  return (
    <div style={{
      background: COLORS.bg, color: COLORS.text, minHeight: "100vh",
      fontFamily: "'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif",
      padding: "12px 10px",
    }}>
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 16 }}>
          <h1 style={{
            fontSize: 20, fontWeight: 800, margin: 0,
            background: `linear-gradient(135deg, ${COLORS.accent1}, ${COLORS.accent3})`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Oksidativ Fosforylering
          </h1>
          <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>
            Kap. 14 · Elektrontransport & ATP-syntese · Testet V21–V25
          </div>
        </div>

        {/* Nav */}
        <div style={{
          display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 16,
          padding: 4, background: COLORS.cardBg, borderRadius: 8,
        }}>
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setActive(s.id)} style={{
              padding: "5px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600,
              border: "none", cursor: "pointer",
              background: active === s.id ? `${COLORS.accent1}25` : "transparent",
              color: active === s.id ? COLORS.accent1 : COLORS.textDim,
            }}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {active === "etc" && (
          <div>
            <div style={{ fontSize: 11, color: COLORS.textDim, marginBottom: 10 }}>
              Her "innkasseres" NADH og QH₂ fra glykolyse og sitronsyresyklus → elektronene driver ATP-produksjon.
            </div>
            <ETCDiagram />
            <div style={{
              marginTop: 12, padding: 10, background: "#0d1520", borderRadius: 8, fontSize: 11,
              border: `1px solid ${COLORS.cardBorder}`,
            }}>
              <b style={{ color: COLORS.accent5 }}>Mobile bærere:</b>{" "}
              <span style={{ color: COLORS.text }}>
                Q/QH₂ (fettløselig, i membranen): I/II → III · Cyt c (vannløselig, i IMS): III → IV
              </span>
            </div>
          </div>
        )}

        {active === "synthase" && (
          <div>
            <ATPSynthaseDiagram />
            <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 8 }}>
              V22, V23, V24, V25 — ATP-syntase spurt om hvert eneste år. Lær F₀/F₁ struktur og rotor/stator.
            </div>
          </div>
        )}

        {active === "binding" && <BindingChangeDiagram />}
        {active === "inhibition" && <InhibitionPanel />}

        {active === "atp" && (
          <div style={{ background: COLORS.cardBg, border: `1px solid ${COLORS.cardBorder}`, borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.accent3, marginBottom: 10 }}>
              Total ATP per glukose (aerob metabolisme)
            </div>
            <ATPTable />
          </div>
        )}

        {active === "phos" && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.accent5, marginBottom: 8 }}>
              3 typer fosforylering — V22 oppg 3g (6 poeng!)
            </div>
            <PhosphorylationComparison />
          </div>
        )}

        {active === "traps" && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.wrong, marginBottom: 8 }}>
              Flervalg-feller fra tidligere eksamener
            </div>
            <ExamTraps />
          </div>
        )}

        {active === "quiz" && <Quiz />}
      </div>
    </div>
  );
}
