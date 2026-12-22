import { cx } from '../lib/cx'

// Each project gets a line-art cover that shows the kind of system it is:
// detection boxes, stitched tiles, an agent loop, threat graph, test output,
// eval runs, document retrieval, a full-stack topology and a guided vehicle.
// Motion (pulses, flowing links, scanlines) runs in CSS and speeds up on hover.

const MONO = "'Geist Mono Variable', ui-monospace, monospace"

function Bracket({ x, y, w, h, color, len = 16 }: { x: number; y: number; w: number; h: number; color: string; len?: number }) {
  const d = [
    `M${x} ${y + len}V${y}H${x + len}`,
    `M${x + w - len} ${y}H${x + w}V${y + len}`,
    `M${x + w} ${y + h - len}V${y + h}H${x + w - len}`,
    `M${x + len} ${y + h}H${x}V${y + h - len}`,
  ].join(' ')
  return <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="square" />
}

function Label({ x, y, children, color = '#7f93a8', anchor = 'start', size = 11 }: { x: number; y: number; children: string; color?: string; anchor?: 'start' | 'end' | 'middle'; size?: number }) {
  return (
    <text x={x} y={y} fill={color} fontFamily={MONO} fontSize={size} letterSpacing="0.08em" textAnchor={anchor}>
      {children}
    </text>
  )
}

function Inspection({ accent, id }: { accent: string; id: string }) {
  return (
    <g>
      <defs>
        <clipPath id={`row-${id}`}>
          <rect x="90" y="168" width="620" height="118" />
        </clipPath>
      </defs>
      <Label x={90} y={96}>batch_042 / visual inspection · cnn</Label>
      {[0, 1, 2, 3].map((i) => {
        const x = 90 + i * 160
        return (
          <g key={i}>
            <rect x={x} y={168} width={118} height={118} rx={10} fill="#16222f" stroke="#2a3b4f" />
            <circle cx={x + 59} cy={222} r={16} fill="none" stroke="#33475e" strokeWidth="1.5" />
            {i === 2 && (
              <>
                <circle cx={x + 73} cy={240} r={4.5} fill={accent} />
                <circle cx={x + 73} cy={240} r={12} fill="none" stroke={accent} strokeWidth="1.5" className="cover-pulse" />
              </>
            )}
            <rect x={x} y={316} width={118} height={4} rx={2} fill="#1b2836" />
            <rect x={x} y={316} width={i === 2 ? 92 : 96 - i * 7} height={4} rx={2} fill={accent} opacity={0.75} />
            <Label x={x} y={340} color="#5c6e84">{`P-0${i + 1}`}</Label>
          </g>
        )
      })}
      <g clipPath={`url(#row-${id})`}>
        <rect x="90" y="168" width="2" height="118" fill={accent} opacity="0.6" className="cover-scanline" />
      </g>
      <line x1={90} y1={152} x2={710} y2={152} stroke="#223143" strokeDasharray="4 6" />
      <rect x={410} y={168} width={118} height={118} fill={accent} opacity="0.05" />
      <Bracket x={404} y={152} w={150} h={150} color={accent} />
      <Label x={404} y={404} color={accent}>DEFECT 0.97</Label>
      <Label x={710} y={404} anchor="end" color="#5c6e84">threshold 0.90</Label>
    </g>
  )
}

function Imaging({ accent, id }: { accent: string; id: string }) {
  return (
    <g>
      <defs>
        <clipPath id={`clip-${id}`}>
          <rect x="90" y="140" width="620" height="200" rx="6" />
        </clipPath>
      </defs>
      <Label x={90} y={112}>panorama.stitch · homography · ocr · zoom x8</Label>
      <g clipPath={`url(#clip-${id})`}>
        <rect x="90" y="140" width="620" height="200" fill="#0d1620" />
        {[0, 1, 2, 3].map((row) => (
          <path
            key={row}
            d={`M80 ${236 + row * 34} C 170 ${196 + row * 34}, 240 ${262 + row * 34}, 330 ${222 + row * 34} S 470 ${186 + row * 34}, 560 ${236 + row * 34} S 680 ${270 + row * 34}, 730 ${214 + row * 34}`}
            fill="none"
            stroke={row === 1 ? accent : '#2a3b4f'}
            strokeOpacity={row === 1 ? 0.85 : 1}
            strokeWidth="1.5"
          />
        ))}
        <rect x="220" y="140" width="90" height="200" fill="#0b121a" opacity="0.5" />
        <rect x="400" y="140" width="80" height="200" fill="#0b121a" opacity="0.4" />
        <line x1="310" y1="140" x2="310" y2="340" stroke="#3b5069" strokeDasharray="5 5" />
        <line x1="470" y1="140" x2="470" y2="340" stroke="#3b5069" strokeDasharray="5 5" />
        <rect x="356" y="238" width="52" height="44" fill="none" stroke={accent} strokeWidth="1.5" className="cover-pulse" />
        <rect x="90" y="140" width="2" height="200" fill={accent} opacity="0.5" className="cover-scanline" />
      </g>
      <rect x="90" y="140" width="620" height="200" rx="6" fill="none" stroke="#2a3b4f" />
      <rect x="606" y="360" width="104" height="82" rx="6" fill="#0d1620" stroke={accent} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M618 ${376 + i * 17} h 44 q 18 -10 36 0`} fill="none" stroke={i === 1 ? accent : '#2a3b4f'} strokeWidth="1.5" />
      ))}
      <path d="M408 282 L 606 360 M 382 238 L 662 360" stroke={accent} strokeDasharray="3 5" opacity="0.6" className="cover-dash" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="90" y={376 + i * 20} width={[320, 250, 280, 190][i]} height="7" rx="3.5" fill={i === 2 ? accent : '#223143'} opacity={i === 2 ? 0.85 : 1} />
      ))}
      <Label x={606} y={478}>ocr 96.2 / tiles 14</Label>
    </g>
  )
}

const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

function Ayavat({ accent }: { accent: string }) {
  const nodes: Array<[number, number, boolean]> = [
    [150, 128, true],
    [140, 372, false],
    [655, 118, false],
    [670, 366, true],
    [400, 74, false],
    [400, 432, true],
    [232, 250, false],
    [578, 246, false],
  ]
  return (
    <g>
      <Label x={90} y={96}>AYAVAT / offline threat analysis · rag · lora</Label>
      {nodes.map(([x, y, hot], i) => (
        <g key={i}>
          <line x1="400" y1="250" x2={x} y2={y} stroke={accent} strokeOpacity={hot ? 0.55 : 0.25} strokeWidth="1" strokeDasharray="4 6" className="cover-dash" />
          {hot && <circle cx={x} cy={y} r={14} fill="none" stroke={accent} opacity="0.5" className="cover-pulse" />}
          <circle cx={x} cy={y} r={hot ? 7 : 5} fill={hot ? accent : '#101a25'} stroke={hot ? accent : '#3b5069'} strokeWidth="1.5" />
        </g>
      ))}
      <polygon points={hex(400, 250, 92)} fill="#0f1a26" stroke={accent} strokeWidth="2" />
      <polygon points={hex(400, 250, 60)} fill={accent} fillOpacity="0.1" stroke={accent} strokeOpacity="0.5" strokeWidth="1" className="cover-blink" />
      <path d="M372 250 L 392 270 L 430 228" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="square" />
      <Label x={90} y={462}>rag · lora / qlora · offline embeddings</Label>
    </g>
  )
}

function UnitTest({ accent }: { accent: string }) {
  const code: Array<[number, boolean]> = [[44, false], [150, true], [110, false], [176, true], [90, false], [132, false], [200, true], [118, false], [84, false], [160, true], [104, false]]
  return (
    <g>
      <Label x={90} y={96}>generated tests / embedded c++ · retrieval grounded</Label>
      <rect x="90" y="116" width="300" height="276" rx="8" fill="#0d151f" stroke="#223143" />
      {code.map(([w, hot], i) => (
        <g key={i}>
          <rect x="108" y={140 + i * 21} width="16" height="6" rx="2" fill="#3b5069" />
          <rect x="134" y={140 + i * 21} width={w} height="6" rx="3" fill={hot ? accent : '#2f4258'} opacity={hot ? 0.85 : 1} />
        </g>
      ))}
      <rect x="310" y="302" width="8" height="12" fill={accent} className="cover-blink" />
      <rect x="420" y="116" width="290" height="276" rx="8" fill="#0d151f" stroke="#223143" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="442" y={142 + i * 44} width="22" height="22" rx="5" fill={accent} fillOpacity="0.14" stroke={accent} />
          <path d={`M447 ${153 + i * 44} l 4 4 l 8 -9`} fill="none" stroke={accent} strokeWidth="1.8" />
          <rect x="480" y={146 + i * 44} width={[150, 120, 170, 132, 110][i]} height="6" rx="3" fill="#2f4258" />
          <rect x="480" y={160 + i * 44} width={[90, 140, 70, 104, 128][i]} height="5" rx="2.5" fill="#1f2d3d" />
        </g>
      ))}
      <Bracket x={430} y={226} w={270} h={50} color={accent} len={10} />
      <rect x="90" y="424" width="620" height="6" rx="3" fill="#1b2836" />
      <rect x="90" y="424" width="484" height="6" rx="3" fill={accent} />
      <circle cx="574" cy="427" r="6" fill={accent} className="cover-pulse" />
      <Label x={90} y={454}>coverage 78% / reported +35%</Label>
      <Label x={710} y={454} anchor="end" color="#5c6e84">offline ci/cd</Label>
    </g>
  )
}

function Agentic({ accent }: { accent: string }) {
  const tools: Array<[string, string, boolean]> = [
    ['retrieve()', 'hybrid rag · rerank', true],
    ['call_tool()', 'scoped function call', false],
    ['query_db()', 'postgres · read-only', false],
    ['draft()', 'schema-validated output', true],
  ]
  return (
    <g>
      <Label x={90} y={92}>agent.loop / planner · executor · tools</Label>
      {/* request */}
      <rect x="90" y="158" width="140" height="84" rx="10" fill="#0d151f" stroke="#223143" />
      <Label x={106} y={182} color="#5c6e84">request</Label>
      <rect x="106" y="196" width="96" height="6" rx="3" fill="#2f4258" />
      <rect x="106" y="210" width="70" height="6" rx="3" fill="#223143" />
      <rect x="106" y="224" width="84" height="5" rx="2.5" fill="#1b2836" />
      {/* planner */}
      <polygon points={hex(362, 200, 74)} fill="#0f1a26" stroke={accent} strokeWidth="2" />
      <polygon points={hex(362, 200, 46)} fill={accent} fillOpacity="0.1" stroke={accent} strokeOpacity="0.45" strokeWidth="1" className="cover-blink" />
      <Label x={362} y={196} anchor="middle" color="#e6eef7" size={12}>PLANNER</Label>
      <Label x={362} y={214} anchor="middle" color={accent}>decompose</Label>
      {/* links */}
      <path d="M230 200 H 286" fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="5 6" className="cover-dash" />
      <circle cx="230" cy="200" r="4" fill={accent} />
      {tools.map(([name, sub, hot], i) => {
        const y = 118 + i * 62
        const mid = y + 24
        return (
          <g key={name}>
            <path d={`M420 200 C 470 200, 480 ${mid}, 536 ${mid}`} fill="none" stroke={accent} strokeOpacity={hot ? 0.7 : 0.35} strokeWidth="1.6" strokeDasharray="5 6" className="cover-dash" />
            <rect x="540" y={y} width="170" height="48" rx="8" fill="#0d151f" stroke={hot ? accent : '#223143'} />
            {hot && <circle cx="556" cy={y + 24} r="7" fill="none" stroke={accent} className="cover-pulse" />}
            <circle cx="556" cy={y + 24} r="3" fill={hot ? accent : '#3b5069'} />
            <Label x={572} y={y + 21} color="#e6eef7" size={12}>{name}</Label>
            <Label x={572} y={y + 36} color="#5c6e84" size={9}>{sub}</Label>
          </g>
        )
      })}
      {/* loop back */}
      <path d="M362 274 C 362 330, 320 330, 320 292" fill="none" stroke={accent} strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="4 6" className="cover-dash" />
      <Label x={372} y={322} color="#5c6e84">re-plan / max 6 steps</Label>
      {/* guardrail */}
      <rect x="90" y="396" width="620" height="46" rx="8" fill={accent} fillOpacity="0.06" stroke={accent} strokeOpacity="0.4" />
      <circle cx="112" cy="419" r="4" fill={accent} className="cover-blink" />
      <Label x={128} y={423} color="#b6c5d6">guardrail · permission scopes · loop limit · human checkpoint</Label>
      <Label x={90} y={470} color={accent}>trace 03 / tool call validated</Label>
      <Label x={710} y={470} anchor="end" color="#5c6e84">9 tools registered</Label>
    </g>
  )
}

function Evaluation({ accent }: { accent: string }) {
  const bars: Array<[string, number]> = [['accuracy', 0.91], ['coherence', 0.82], ['prompt stability', 0.74], ['calibration', 0.64]]
  const pts: Array<[number, number]> = [[100, 430], [190, 412], [280, 420], [370, 388], [460, 396], [550, 366], [640, 372], [710, 350]]
  return (
    <g>
      <Label x={90} y={96}>eval.run / dataset v3 · sft + preference tuning</Label>
      {bars.map(([name, value], i) => (
        <g key={name}>
          <Label x={90} y={136 + i * 38}>{name}</Label>
          <rect x="250" y={126 + i * 38} width="360" height="8" rx="4" fill="#1b2836" />
          <rect x="250" y={126 + i * 38} width={Math.round(360 * value)} height="8" rx="4" fill={accent} opacity={0.9 - i * 0.14} />
          <Label x={710} y={136 + i * 38} anchor="end" color="#b6c5d6">{`${Math.round(value * 100)}%`}</Label>
        </g>
      ))}
      <line x1="90" y1="300" x2="710" y2="300" stroke="#223143" />
      <polyline points={pts.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke={accent} strokeWidth="2" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          {i === pts.length - 1 && <circle cx={x} cy={y} r="10" fill="none" stroke={accent} className="cover-pulse" />}
          <circle cx={x} cy={y} r="3.5" fill="#0b1118" stroke={accent} strokeWidth="1.5" />
        </g>
      ))}
      <Label x={90} y={470}>hallucination rate / prompt sensitivity</Label>
      <Label x={710} y={470} anchor="end" color={accent}>eval harness · v3</Label>
    </g>
  )
}

function NlpDocs({ accent, id }: { accent: string; id: string }) {
  const steps: Array<[string, string, boolean]> = [
    ['chunk()', 'layout-aware parse', false],
    ['embed()', 'dense vectors', true],
    ['hybrid()', 'bm25 + dense', true],
    ['rerank()', 'cross-encoder', false],
  ]
  return (
    <g>
      <defs>
        <clipPath id={`doc-${id}`}>
          <rect x="90" y="128" width="176" height="232" rx="8" />
        </clipPath>
      </defs>
      <Label x={90} y={96}>nlp.pipeline / parse · ner · hybrid retrieval · cite</Label>
      {/* document stack */}
      <rect x="102" y="118" width="176" height="232" rx="8" fill="#0b1219" stroke="#1b2836" />
      <rect x="90" y="128" width="176" height="232" rx="8" fill="#0d1620" stroke="#2a3b4f" />
      <g clipPath={`url(#doc-${id})`}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x="106" y={150 + i * 24} width={[130, 108, 140, 92, 124, 100, 72][i]} height="6" rx="3" fill="#2a3b4f" />
        ))}
        <rect x="104" y="216" width="60" height="14" rx="3" fill={accent} fillOpacity="0.25" stroke={accent} />
        <rect x="172" y="192" width="52" height="14" rx="3" fill={accent} fillOpacity="0.15" stroke={accent} strokeOpacity="0.6" />
        <rect x="90" y="128" width="176" height="2" fill={accent} opacity="0.7" className="cover-scan-y" />
      </g>
      <Label x={106} y={346} color={accent}>entities 12 / relations 5</Label>
      {/* pipeline */}
      {steps.map(([name, sub, hot], i) => {
        const y = 128 + i * 62
        return (
          <g key={name}>
            {i > 0 && <path d={`M410 ${y - 28} V ${y - 4}`} fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="4 5" className="cover-dash" />}
            <rect x="320" y={y} width="180" height="48" rx="8" fill="#0d151f" stroke={hot ? accent : '#223143'} />
            <circle cx="338" cy={y + 24} r="3.5" fill={hot ? accent : '#3b5069'} />
            <Label x={354} y={y + 21} color="#e6eef7" size={12}>{name}</Label>
            <Label x={354} y={y + 36} color="#5c6e84" size={9}>{sub}</Label>
          </g>
        )
      })}
      {/* answer */}
      <path d="M500 314 C 540 314, 540 240, 572 240" fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="5 6" className="cover-dash" />
      <rect x="576" y="150" width="134" height="184" rx="10" fill="#0f1a26" stroke={accent} />
      <Label x={592} y={174} color={accent}>answer</Label>
      <rect x="592" y="188" width="102" height="6" rx="3" fill="#2f4258" />
      <rect x="592" y="202" width="82" height="6" rx="3" fill="#2f4258" />
      <rect x="592" y="216" width="94" height="6" rx="3" fill="#223143" />
      <rect x="592" y="230" width="64" height="6" rx="3" fill="#223143" />
      <rect x="592" y="254" width="58" height="18" rx="4" fill={accent} fillOpacity="0.16" stroke={accent} />
      <Label x={600} y={267} color={accent} size={9}>[1] p.14</Label>
      <circle cx="694" cy="263" r="4" fill={accent} className="cover-blink" />
      <Label x={592} y={300} color="#5c6e84" size={9}>recall 0.93</Label>
      <Label x={592} y={316} color="#5c6e84" size={9}>faithfulness 0.91</Label>
      <Label x={90} y={470}>hybrid retrieval / cited answers</Label>
      <Label x={710} y={470} anchor="end" color="#5c6e84">holdout eval set · 500 q</Label>
    </g>
  )
}

function FullStack({ accent, id }: { accent: string; id: string }) {
  const cols: Array<[string, string[], boolean]> = [
    ['client', ['react · ts', 'streaming ui', 'typed api'], false],
    ['api', ['fastapi', 'auth · queue', 'inference gw'], true],
    ['data', ['postgres', 'redis', 'faiss'], false],
    ['models', ['llm registry', 'evals', 'drift'], true],
  ]
  const pods = [0, 1, 2, 3]
  return (
    <g>
      <defs>
        <clipPath id={`pipe-${id}`}>
          <rect x="90" y="358" width="620" height="34" rx="6" />
        </clipPath>
      </defs>
      <Label x={90} y={92}>stack / react · fastapi · postgres · k8s · observability</Label>
      {cols.map(([title, rows, hot], i) => {
        const x = 90 + i * 163
        return (
          <g key={title}>
            {i > 0 && (
              <>
                <line x1={x - 15} y1="212" x2={x + 2} y2="212" stroke={accent} strokeWidth="1.8" strokeDasharray="4 5" className="cover-dash" />
                <circle cx={x - 6} cy="212" r="3" fill={accent} />
              </>
            )}
            <rect x={x} y="120" width="142" height="190" rx="10" fill="#0d1620" stroke={hot ? accent : '#223143'} />
            <circle cx={x + 16} cy="140" r="3.5" fill={hot ? accent : '#3b5069'} className={hot ? 'cover-blink' : undefined} />
            <Label x={x + 28} y={144} color={hot ? accent : '#b6c5d6'} size={11}>{title}</Label>
            {rows.map((r, j) => (
              <g key={r}>
                <rect x={x + 14} y={166 + j * 42} width="114" height="30" rx="6" fill="#121d29" stroke="#1f2d3d" />
                <Label x={x + 24} y={185 + j * 42} color="#7f93a8" size={10}>{r}</Label>
              </g>
            ))}
          </g>
        )
      })}
      {/* ci/cd pipeline */}
      <rect x="90" y="346" width="620" height="58" rx="8" fill="#0d151f" stroke="#223143" />
      <g clipPath={`url(#pipe-${id})`}>
        <rect x="90" y="370" width="30" height="10" rx="5" fill={accent} opacity="0.75" className="cover-scanline" />
      </g>
      <Label x={104} y={368} color={accent} size={10}>ci/cd</Label>
      <Label x={104} y={390} color="#b6c5d6">commit → build → test → eval gate → deploy</Label>
      {/* k8s pods */}
      <rect x="90" y="424" width="330" height="46" rx="8" fill="#0d1620" stroke={accent} strokeOpacity="0.5" />
      <Label x={104} y={444} color="#b6c5d6" size={10}>k8s / 4 pods healthy</Label>
      <rect x="104" y="452" width="302" height="4" rx="2" fill="#1b2836" />
      <rect x="104" y="452" width="286" height="4" rx="2" fill={accent} />
      {pods.map((p) => (
        <g key={p}>
          <rect x={466 + p * 28} y="438" width="18" height="18" rx="4" fill={accent} fillOpacity="0.16" stroke={accent} />
          <circle cx={475 + p * 28} cy="447" r="3" fill={accent} className="cover-pulse" />
        </g>
      ))}
      <Label x={710} y={490} anchor="end" color="#5c6e84" size={10}>prod · canary stable</Label>
    </g>
  )
}

function Agv({ accent }: { accent: string }) {
  const route = 'M 110 410 H 230 V 240 H 400 V 350 H 520'
  return (
    <g>
      <Label x={90} y={96}>agv / path planning + pid · sensor fusion</Label>
      {[[90, 140, 130, 50], [90, 360, 90, 56], [280, 140, 90, 56], [300, 384, 160, 48]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="#131d29" stroke="#243345" />
      ))}
      <path d={route} fill="none" stroke={accent} strokeWidth="2" strokeDasharray="8 6" className="cover-dash" />
      {[[110, 410], [230, 410], [230, 240], [400, 240], [400, 350]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill="#0b1118" stroke={accent} strokeWidth="1.8" />
      ))}
      <g transform="translate(520 350)">
        <circle r="24" fill="none" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" className="cover-pulse" />
        <rect x="-16" y="-11" width="32" height="22" rx="4" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="2" />
        <path d="M0 11 V 26 M -5 21 L 0 26 L 5 21" fill="none" stroke={accent} strokeWidth="2" />
      </g>
      <rect x="470" y="110" width="240" height="130" rx="8" fill="#0d151f" stroke="#223143" />
      <Label x={694} y={130} anchor="end" color="#5c6e84">pid step response</Label>
      <line x1="490" y1="222" x2="694" y2="222" stroke="#223143" />
      <line x1="508" y1="140" x2="508" y2="222" stroke="#223143" />
      <line x1="508" y1="158" x2="694" y2="158" stroke="#3b5069" strokeDasharray="3 4" />
      <path d="M508 222 C 530 160, 554 146, 584 162 S 650 170, 694 158" fill="none" stroke={accent} strokeWidth="2" />
      <circle cx="694" cy="158" r="4" fill={accent} className="cover-pulse" />
      <Label x={90} y={470}>waypoints 5 / pid tuned</Label>
    </g>
  )
}

export function ProjectCover({ slug, accent, title, className }: { slug: string; accent: string; title: string; className?: string }) {
  const id = slug.replace(/[^a-z0-9]/g, '')
  return (
    <svg viewBox="0 0 800 500" role="img" aria-label={title} className={cx('size-full', className)} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#101924" />
          <stop offset="1" stopColor="#0a1017" />
        </linearGradient>
        <radialGradient id={`glow-${id}`} cx="0.78" cy="0.18" r="0.7">
          <stop offset="0" stopColor={accent} stopOpacity="0.2" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <pattern id={`grid-${id}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#1b2836" strokeWidth="1" />
        </pattern>
        <linearGradient id={`beam-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0" />
          <stop offset="0.5" stopColor={accent} stopOpacity="0.18" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#bg-${id})`} />
      <rect width="800" height="500" fill={`url(#grid-${id})`} />
      <rect width="800" height="500" fill={`url(#glow-${id})`} />
      {slug === 'quality-inspection' && <Inspection accent={accent} id={id} />}
      {slug === 'drdo-imaging' && <Imaging accent={accent} id={id} />}
      {slug === 'agv' && <Agv accent={accent} />}
      {slug === 'ayavat' && <Ayavat accent={accent} />}
      {slug === 'unit-test-generation' && <UnitTest accent={accent} />}
      {slug === 'agentic-copilot' && <Agentic accent={accent} />}
      {slug === 'llm-evaluation' && <Evaluation accent={accent} />}
      {slug === 'nlp-docs' && <NlpDocs accent={accent} id={id} />}
      {slug === 'fullstack-platform' && <FullStack accent={accent} id={id} />}
      <rect x="0" y="-90" width="800" height="90" fill={`url(#beam-${id})`} className="cover-beam" />
    </svg>
  )
}
