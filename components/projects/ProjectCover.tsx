import type { ReactNode } from "react";
import type { CoverScene } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/**
 * Illustrated covers for featured work. Each scene is a small SVG mock of the
 * real product drawn on a 480×300 canvas, so it scales cleanly from a phone
 * card to a case-study banner and follows the theme through Tailwind's
 * fill/stroke tokens. Purely decorative: titles and copy carry the content.
 */

const W = 480;
const H = 300;

const SCENES: Record<CoverScene, () => ReactNode> = {
  chat: ChatScene,
  dag: DagScene,
  review: ReviewScene,
  selfcheck: SelfCheckScene,
  budget: BudgetScene,
  lowlight: LowLightScene,
};

export function ProjectCover({
  scene,
  variant = "card",
  className,
}: {
  scene: CoverScene;
  /** `banner` widens the frame for case-study headers; the scene stays centred. */
  variant?: "card" | "banner";
  className?: string;
}) {
  const Scene = SCENES[scene];
  return (
    <div
      aria-hidden
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-lg bg-surface2",
        variant === "banner" && "sm:aspect-[2/1] lg:aspect-[5/2]",
        className
      )}
    >
      <div className="cover-wash absolute inset-0" />
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="absolute inset-0 h-full w-full drop-shadow-lg transition-transform duration-500 ease-out group-hover:scale-[1.025]"
      >
        <Scene />
      </svg>
    </div>
  );
}

function Window({
  x,
  y,
  w,
  h,
  title,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} className="fill-surface stroke-line2" />
      <line x1={x} x2={x + w} y1={y + 28} y2={y + 28} className="stroke-line" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 16 + i * 12} cy={y + 14} r={3.5} className="fill-fg/15" />
      ))}
      <text x={x + 58} y={y + 17.5} fontSize={10} className="fill-subtle font-mono">
        {title}
      </text>
    </g>
  );
}

/* RAGForge: a cited answer from the chat playground. --------------------- */
function ChatScene() {
  return (
    <>
      <Window x={44} y={30} w={392} h={222} title="ragforge · playground" />

      <rect x={212} y={74} width={204} height={30} rx={12} className="fill-fg/[0.08]" />
      <text x={226} y={93} fontSize={11.5} className="fill-fg">
        Late fee for library books?
      </text>

      <rect x={64} y={116} width={300} height={54} rx={12} className="fill-surface2 stroke-line" />
      <text x={78} y={138} fontSize={11.5} className="fill-body">
        A late return costs 5 rupees per day
      </text>
      <text x={78} y={157} fontSize={11.5} className="fill-body">
        for each book.{" "}
        <tspan fontSize={10.5} className="fill-accent font-mono">
          [1]
        </tspan>
      </text>

      <text x={64} y={192} fontSize={8.5} letterSpacing={1.5} className="fill-subtle font-mono">
        SOURCES
      </text>
      <rect x={64} y={199} width={140} height={22} rx={6} className="fill-surface2 stroke-line" />
      <text x={74} y={214} fontSize={10} className="fill-muted font-mono">
        [1] library-guide.md
      </text>
      <rect x={212} y={199} width={108} height={22} rx={6} className="fill-surface2 stroke-line" />
      <text x={222} y={214} fontSize={10} className="fill-muted font-mono">
        hybrid + rerank
      </text>

      <rect x={298} y={236} width={152} height={30} rx={15} className="fill-surface stroke-line2" />
      <circle cx={316} cy={251} r={4} className="fill-positive" />
      <text x={328} y={255} fontSize={10.5} className="fill-body font-mono">
        cache hit · 18 ms
      </text>
    </>
  );
}

/* FlowForge: a live DAG run plus the throughput benchmark. --------------- */
type NodeState = "done" | "running" | "queued";

const DAG_NODES: { id: string; x: number; y: number; state: NodeState }[] = [
  { id: "fetch", x: 56, y: 94, state: "done" },
  { id: "parse", x: 155, y: 94, state: "done" },
  { id: "embed", x: 253, y: 70, state: "running" },
  { id: "classify", x: 253, y: 118, state: "done" },
  { id: "publish", x: 352, y: 94, state: "queued" },
];

const DAG_EDGES = [
  "M128 107 L155 107",
  "M227 107 C240 107 240 83 253 83",
  "M227 107 C240 107 240 131 253 131",
  "M325 83 C338 83 338 107 352 107",
  "M325 131 C338 131 338 107 352 107",
];

const THROUGHPUT = [143, 256, 365, 438];

function DagScene() {
  return (
    <>
      <Window x={40} y={28} w={400} h={240} title="flowforge · workflow run · live" />

      {DAG_EDGES.map((d) => (
        <path key={d} d={d} fill="none" strokeWidth={1.25} className="stroke-line2" />
      ))}

      {DAG_NODES.map((node) => (
        <g key={node.id}>
          <rect
            x={node.x}
            y={node.y}
            width={72}
            height={26}
            rx={8}
            strokeDasharray={node.state === "queued" ? "3 3" : undefined}
            className={cn(
              "fill-surface2",
              node.state === "running" ? "stroke-accent" : "stroke-line2"
            )}
          />
          {node.state === "running" && (
            <circle
              cx={node.x + 11}
              cy={node.y + 13}
              r={7}
              className="fill-accent/25 motion-safe:animate-pulse-soft"
            />
          )}
          <circle
            cx={node.x + 11}
            cy={node.y + 13}
            r={3.5}
            className={cn(
              node.state === "done" && "fill-positive",
              node.state === "running" && "fill-accent",
              node.state === "queued" && "fill-subtle/60"
            )}
          />
          <text x={node.x + 21} y={node.y + 16.5} fontSize={9.5} className="fill-body font-mono">
            {node.id}
          </text>
        </g>
      ))}

      <line x1={40} x2={440} y1={164} y2={164} className="stroke-line" />

      <text x={56} y={186} fontSize={8.5} letterSpacing={1.5} className="fill-subtle font-mono">
        TASKS / S BY WORKERS
      </text>
      {THROUGHPUT.map((value, i) => {
        const h = (value / 438) * 48;
        return (
          <g key={value}>
            <rect
              x={58 + i * 26}
              y={244 - h}
              width={16}
              height={h}
              rx={3}
              className="fill-accent"
              fillOpacity={0.35 + i * 0.21}
            />
            <text
              x={66 + i * 26}
              y={258}
              fontSize={8}
              textAnchor="middle"
              className="fill-subtle font-mono"
            >
              {[1, 2, 4, 8][i]}
            </text>
          </g>
        );
      })}

      <text x={262} y={216} fontSize={30} fontWeight={700} className="fill-fg">
        438
      </text>
      <text x={262} y={234} fontSize={10} className="fill-muted font-mono">
        tasks / s on 8 workers
      </text>
      <circle cx={266} cy={250} r={3.5} className="fill-positive" />
      <text x={276} y={253.5} fontSize={9.5} className="fill-muted font-mono">
        0 lost · 0 run twice
      </text>
    </>
  );
}

/* Multi-agent code review: a diff with three agents' findings. ----------- */
type DiffLine = { n: number; sign: " " | "-" | "+"; code: string; indent: number };

const DIFF: DiffLine[] = [
  { n: 1, sign: " ", indent: 0, code: "def get_user(uid):" },
  { n: 2, sign: "-", indent: 1, code: 'q = f"SELECT * FROM users WHERE id={uid}"' },
  { n: 2, sign: "+", indent: 1, code: 'q = "SELECT * FROM users WHERE id = %s"' },
  { n: 3, sign: " ", indent: 1, code: "row = db.execute(q, (uid,)).fetchone()" },
  { n: 4, sign: "-", indent: 1, code: 'return row["name"]' },
  { n: 4, sign: "+", indent: 1, code: 'return row["name"] if row else None' },
];

const FINDINGS = [
  { tag: "SECURITY", text: "SQL injection through an f-string · L2", tone: "danger" },
  { tag: "BUG", text: "None row raises TypeError · L4", tone: "accent" },
  { tag: "STYLE", text: "Add type hints to get_user()", tone: "muted" },
] as const;

function ReviewScene() {
  return (
    <>
      <Window x={36} y={24} w={408} h={254} title="PR #128 · reviewed by 3 agents" />

      {DIFF.map((line, i) => {
        const y = 68 + i * 17;
        return (
          <g key={`${line.sign}${line.code}`}>
            {line.sign !== " " && (
              <rect
                x={37}
                y={y - 11.5}
                width={406}
                height={16}
                className={line.sign === "-" ? "fill-danger/[0.12]" : "fill-positive/[0.12]"}
              />
            )}
            <text x={50} y={y} fontSize={9} className="fill-subtle/70 font-mono">
              {line.n}
            </text>
            <text
              x={64}
              y={y}
              fontSize={10}
              className={cn(
                "font-mono",
                line.sign === "-" && "fill-danger",
                line.sign === "+" && "fill-positive",
                line.sign === " " && "fill-subtle"
              )}
            >
              {line.sign}
            </text>
            <text x={78 + line.indent * 24} y={y} fontSize={10} className="fill-body font-mono">
              {line.code}
            </text>
          </g>
        );
      })}

      {FINDINGS.map((finding, i) => {
        const y = 186 + i * 24;
        return (
          <g key={finding.tag}>
            <rect
              x={50}
              y={y - 13}
              width={66}
              height={18}
              rx={5}
              className={cn(
                finding.tone === "danger" && "fill-danger/15",
                finding.tone === "accent" && "fill-accent/15",
                finding.tone === "muted" && "fill-fg/[0.07]"
              )}
            />
            <text
              x={83}
              y={y}
              fontSize={8.5}
              fontWeight={600}
              letterSpacing={0.8}
              textAnchor="middle"
              className={cn(
                "font-mono",
                finding.tone === "danger" && "fill-danger",
                finding.tone === "accent" && "fill-accent",
                finding.tone === "muted" && "fill-muted"
              )}
            >
              {finding.tag}
            </text>
            <text x={126} y={y} fontSize={10.5} className="fill-body">
              {finding.text}
            </text>
          </g>
        );
      })}

      <text x={50} y={264} fontSize={9.5} className="fill-subtle font-mono">
        coordinator · 3 findings · 1 duplicate merged
      </text>
    </>
  );
}

/* SelfCheck-Gemini: per-sentence hallucination scores. ------------------- */
const SENTENCES = [
  { text: "The Eiffel Tower is in Paris.", score: "0.04", tone: "positive" },
  { text: "It was completed in 1889.", score: "0.09", tone: "positive" },
  { text: "It stands 512 metres tall.", score: "0.87", tone: "danger" },
  { text: "Gustave Eiffel's company built it.", score: "0.31", tone: "accent" },
] as const;

const LEGEND = [
  { label: "supported", tone: "positive", x: 56 },
  { label: "uncertain", tone: "accent", x: 142 },
  { label: "likely hallucinated", tone: "danger", x: 228 },
] as const;

const TONE_FILL = {
  positive: "fill-positive",
  accent: "fill-accent",
  danger: "fill-danger",
} as const;

const TONE_WASH = {
  positive: "fill-positive/10",
  accent: "fill-accent/15",
  danger: "fill-danger/15",
} as const;

function SelfCheckScene() {
  return (
    <>
      <Window x={40} y={26} w={400} h={248} title="selfcheck · 1 answer vs 5 samples" />

      <text x={56} y={74} fontSize={8.5} letterSpacing={1.5} className="fill-subtle font-mono">
        SENTENCE
      </text>
      <text
        x={424}
        y={74}
        fontSize={8.5}
        letterSpacing={1.5}
        textAnchor="end"
        className="fill-subtle font-mono"
      >
        SCORE
      </text>

      {SENTENCES.map((sentence, i) => {
        const y = 84 + i * 34;
        return (
          <g key={sentence.text}>
            <rect x={52} y={y} width={376} height={28} rx={7} className={TONE_WASH[sentence.tone]} />
            <text x={64} y={y + 18} fontSize={11.5} className="fill-body">
              {sentence.text}
            </text>
            <text
              x={416}
              y={y + 18}
              fontSize={11}
              fontWeight={600}
              textAnchor="end"
              className={cn("font-mono", TONE_FILL[sentence.tone])}
            >
              {sentence.score}
            </text>
          </g>
        );
      })}

      {LEGEND.map((item) => (
        <g key={item.label}>
          <circle cx={item.x + 4} cy={234} r={3.5} className={TONE_FILL[item.tone]} />
          <text x={item.x + 13} y={237.5} fontSize={9.5} className="fill-muted font-mono">
            {item.label}
          </text>
        </g>
      ))}

      <text x={56} y={259} fontSize={9} className="fill-subtle font-mono">
        fused: prompt judge · embeddings · semantic entropy
      </text>
    </>
  );
}

/* AB-RAG re-examined: confidence stopping inside the random-stopping band. */
const STATIC_K = [
  { k: 5, x: 80, y: 133 },
  { k: 10, x: 185, y: 143 },
  { k: 15, x: 290, y: 129 },
];

function BudgetScene() {
  return (
    <>
      <Window x={40} y={26} w={400} h={248} title="ab-rag · stopping rule vs random · 500 q" />

      <text x={64} y={70} fontSize={8.5} letterSpacing={1.5} className="fill-subtle font-mono">
        EXACT MATCH
      </text>
      <line x1={64} x2={306} y1={186} y2={186} className="stroke-line2" />

      <path
        d="M80 128 C140 106 220 104 290 114 L290 150 C220 156 140 154 80 138 Z"
        className="fill-accent/15"
      />
      <path
        d="M80 133 C140 127 220 125 290 131"
        fill="none"
        strokeWidth={2}
        className="stroke-accent"
      />
      <circle cx={112} cy={130} r={4.5} strokeWidth={1.5} className="fill-surface stroke-accent" />

      {STATIC_K.map((point) => (
        <g key={point.k}>
          <rect
            x={point.x - 4}
            y={point.y - 4}
            width={8}
            height={8}
            rx={1.5}
            className="fill-surface stroke-fg/50"
          />
          <text
            x={point.x}
            y={200}
            fontSize={8.5}
            textAnchor="middle"
            className="fill-subtle font-mono"
          >
            {point.k}
          </text>
        </g>
      ))}
      <text x={306} y={214} fontSize={8.5} textAnchor="end" className="fill-subtle font-mono">
        passages read
      </text>

      <line x1={322} x2={322} y1={60} y2={226} className="stroke-line" />
      <text x={338} y={100} fontSize={26} fontWeight={700} className="fill-fg">
        38.0
      </text>
      <text x={338} y={116} fontSize={9.5} className="fill-accent font-mono">
        AB-RAG
      </text>
      <text x={338} y={158} fontSize={26} fontWeight={700} className="fill-muted">
        37.9
      </text>
      <text x={338} y={174} fontSize={9.5} className="fill-muted font-mono">
        random stopping
      </text>
      <text x={338} y={200} fontSize={9.5} className="fill-subtle font-mono">
        P = 0.50
      </text>

      <rect x={64} y={232} width={14} height={8} rx={2} className="fill-accent/25" />
      <text x={84} y={239.5} fontSize={9} className="fill-muted font-mono">
        same budget, random
      </text>
      <rect x={202} y={232} width={8} height={8} rx={1.5} className="fill-surface stroke-fg/50" />
      <text x={216} y={239.5} fontSize={9} className="fill-muted font-mono">
        static K
      </text>
      <text x={56} y={262} fontSize={9} className="fill-subtle font-mono">
        85–91% of questions stop after round 1
      </text>
    </>
  );
}

/* Multinex-GA: a dark input and its enhanced output. --------------------- */
function Photo({ x, y, enhanced }: { x: number; y: number; enhanced?: boolean }) {
  const id = enhanced ? "ll-sky-bright" : "ll-sky-dark";
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={enhanced ? "#7FA9D6" : "#141922"} />
          <stop offset="1" stopColor={enhanced ? "#E9C99A" : "#1E1C22"} />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect x={x} y={y} width={164} height={112} rx={10} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={x} y={y} width={164} height={112} fill={`url(#${id})`} />
        <circle cx={x + 120} cy={y + 34} r={13} fill={enhanced ? "#F6D27A" : "#33303A"} />
        <path
          d={`M${x} ${y + 84} L${x + 42} ${y + 50} L${x + 74} ${y + 76} L${x + 112} ${y + 44} L${x + 164} ${y + 86} L${x + 164} ${y + 112} L${x} ${y + 112} Z`}
          fill={enhanced ? "#5E8A6C" : "#181C22"}
        />
        <rect x={x + 26} y={y + 74} width={34} height={26} fill={enhanced ? "#C77E5B" : "#232027"} />
        <path
          d={`M${x + 22} ${y + 76} L${x + 43} ${y + 60} L${x + 64} ${y + 76} Z`}
          fill={enhanced ? "#8C4A3A" : "#1C1A20"}
        />
        <rect x={x + 38} y={y + 84} width={9} height={9} fill={enhanced ? "#F6E3A8" : "#2A2730"} />
      </g>
      <rect
        x={x}
        y={y}
        width={164}
        height={112}
        rx={10}
        fill="none"
        className="stroke-line2"
      />
      <rect x={x + 8} y={y + 8} width={enhanced ? 58 : 40} height={16} rx={5} className="fill-surface/85" />
      <text x={x + 14} y={y + 19.5} fontSize={8.5} className="fill-body font-mono">
        {enhanced ? "Nano-GA" : "input"}
      </text>
    </g>
  );
}

const LL_STATS = [
  { label: "PSNR", from: "19.42", to: "20.41 dB" },
  { label: "SSIM", from: "0.742", to: "0.802" },
];

function LowLightScene() {
  return (
    <>
      <Window x={36} y={24} w={408} h={254} title="multinex-ga · 934 params · LOL-v1" />

      <Photo x={56} y={66} />
      <Photo x={260} y={66} enhanced />
      <path d="M228 122 L252 122 M245 116 L252 122 L245 128" fill="none" strokeWidth={1.5} className="stroke-accent" />

      {LL_STATS.map((stat, i) => (
        <g key={stat.label}>
          <text x={56 + i * 132} y={204} fontSize={8.5} letterSpacing={1.5} className="fill-subtle font-mono">
            {stat.label}
          </text>
          <text x={56 + i * 132} y={222} fontSize={11.5} className="fill-muted font-mono">
            {stat.from}
            <tspan className="fill-subtle"> → </tspan>
            <tspan fontWeight={600} className="fill-fg">
              {stat.to}
            </tspan>
          </text>
        </g>
      ))}
      <text x={320} y={204} fontSize={8.5} letterSpacing={1.5} className="fill-subtle font-mono">
        ADDED
      </text>
      <text x={320} y={222} fontSize={11.5} fontWeight={600} className="fill-accent font-mono">
        +238 params
      </text>

      <text x={56} y={258} fontSize={9} className="fill-subtle font-mono">
        GIC · global exposure FiLM  ·  ARMG · Retinex texture guidance
      </text>
    </>
  );
}
