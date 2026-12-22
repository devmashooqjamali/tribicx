"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  Calendar,
  Check,
  Database,
  FileText,
  Globe,
  Heart,
  Inbox,
  LayoutGrid,
  Lock,
  Mail,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Mic,
  Package,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";

/* Every scene is drawn at a fixed size and scaled to its container, so the
   compositions keep their proportions from phone widths up to wide desktops. */
const STAGE_W = 720;
const STAGE_H = 460;

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const panel = "rounded-[6px] border border-white/[0.06] bg-white/[0.035]";

/* ---------- Shared bits ---------- */

/* One element of a scene: rises in a beat after the one before it, leaves at once */
function Piece({
  on,
  delay = 0,
  className = "",
  style,
  children,
}: {
  on: boolean;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute transition-[opacity,translate,filter] duration-700 ${ease} motion-reduce:transition-none ${
        on ? "translate-y-0 opacity-100 blur-0" : "pointer-events-none translate-y-[14px] opacity-0 blur-[6px]"
      } ${className}`}
      style={{ transitionDelay: on ? `${delay}ms` : "0ms", ...style }}
    >
      {children}
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-[10px] pt-[7px] text-[6.5px] font-semibold text-white/80">
      <span className="tabular-nums">9:41</span>
      <span className="flex items-center gap-[2px]">
        <span className="h-[4px] w-[1.5px] rounded-full bg-current" />
        <span className="h-[5px] w-[1.5px] rounded-full bg-current" />
        <span className="h-[6px] w-[1.5px] rounded-full bg-current" />
        <span className="ml-[2px] h-[5px] w-[10px] rounded-[2px] border border-current p-[0.5px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  );
}

function AreaChart({ points, className = "" }: { points: number[]; className?: string }) {
  const w = 300;
  const h = 80;
  const step = w / (points.length - 1);
  const max = Math.max(...points);
  const coords = points.map((p, i) => [i * step, h - (p / max) * (h - 8)] as const);
  const line = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;
  const id = `area-${points.join("-")}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#3dfafc" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#3dfafc" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke="#3dfafc" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* A product photo stand-in: a soft lit object on a seamless backdrop */
function Product({ tone, className = "" }: { tone: string; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#1a4446_0%,#0a1c1d_72%)] ${className}`}>
      <span
        className="h-[62%] w-[36%] rounded-[40%_40%_18%_18%] shadow-[0_10px_14px_-6px_rgba(0,0,0,0.55)]"
        style={{ background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.55) 0%, ${tone} 38%, rgba(0,0,0,0.35) 100%)` }}
      />
      <span className="absolute bottom-[12%] h-[5%] w-[46%] rounded-full bg-black/40 blur-[3px]" />
    </div>
  );
}

function Glare() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0)_38%)]"
    />
  );
}

function FloorShadow() {
  return <span className="absolute bottom-[6px] left-[40px] h-[34px] w-[640px] rounded-[50%] bg-black/55 blur-[18px]" />;
}

/* =====================================================================
   Scene 1: AI agents and chatbots, on a laptop, tablet and phone
   ===================================================================== */

function AgentConsole() {
  const agents = [
    ["Support agent", true],
    ["Sales agent", true],
    ["Invoice bot", false],
  ] as const;
  const flow = [
    { icon: MessageSquare, label: "Customer asks a question" },
    { icon: Brain, label: "Understands the intent" },
    { icon: BookOpen, label: "Searches your help docs" },
    { icon: Send, label: "Replies or hands off" },
  ];
  const tools = [
    { icon: Users, name: "CRM" },
    { icon: Inbox, name: "Help desk" },
    { icon: Calendar, name: "Calendar" },
    { icon: Package, name: "Orders" },
    { icon: Mail, name: "Email" },
  ];
  return (
    <div className="flex h-full bg-[#061315] text-white">
      <aside className="w-[92px] shrink-0 border-r border-white/[0.06] bg-[#081b1d] p-[10px]">
        <div className="flex items-center gap-[5px]">
          <span className="flex h-[13px] w-[13px] items-center justify-center rounded-[4px] bg-[#3dfafc] text-[#062022]">
            <Sparkles size={8} strokeWidth={2.4} />
          </span>
          <span className="text-[8.5px] font-semibold tracking-tight">Agent Studio</span>
        </div>
        <p className="mt-[14px] text-[6px] font-medium uppercase tracking-[0.12em] text-white/35">Agents</p>
        <ul className="mt-[5px] space-y-[3px]">
          {agents.map(([name, live], i) => (
            <li
              key={name}
              className={`flex items-center gap-[5px] rounded-[5px] px-[6px] py-[4px] text-[7.5px] ${i === 0 ? "bg-[#3dfafc]/12 text-[#3dfafc]" : "text-white/60"}`}
            >
              <span className={`h-[4px] w-[4px] rounded-full ${live ? "bg-[#4ade80]" : "bg-white/25"}`} />
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-[12px] text-[6px] font-medium uppercase tracking-[0.12em] text-white/35">Knowledge</p>
        <ul className="mt-[5px] space-y-[3px] text-[7px] text-white/55">
          <li className="flex items-center gap-[5px] px-[6px] py-[3px]">
            <FileText size={7} /> Help center
          </li>
          <li className="flex items-center gap-[5px] px-[6px] py-[3px]">
            <Database size={7} /> Order data
          </li>
        </ul>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col p-[11px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[6px]">
            <p className="text-[11px] font-semibold tracking-tight">Support agent</p>
            <span className="flex items-center gap-[3px] rounded-full bg-[#4ade80]/12 px-[5px] py-[2px] text-[6px] font-medium text-[#4ade80]">
              <span className="h-[4px] w-[4px] rounded-full bg-[#4ade80]" /> Live
            </span>
          </div>
          <div className="flex gap-[4px] text-[6.5px]">
            <span className="rounded-[4px] border border-white/[0.1] px-[6px] py-[3px] text-white/70">Edit prompt</span>
            <span className="rounded-[4px] bg-[#3dfafc] px-[6px] py-[3px] font-semibold text-[#062022]">Test agent</span>
          </div>
        </div>
        <div className="mt-[9px] grid grid-cols-3 gap-[6px]">
          {[
            ["Conversations today", "1,284"],
            ["Solved without a human", "87%"],
            ["Average first reply", "1.2s"],
          ].map(([label, value]) => (
            <div key={label} className={`${panel} p-[7px]`}>
              <p className="text-[6.5px] text-white/50">{label}</p>
              <p className="mt-[2px] text-[12px] font-semibold tabular-nums tracking-tight">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-[6px] grid min-h-0 flex-1 grid-cols-[1.25fr_1fr] gap-[6px]">
          <div className={`${panel} p-[8px]`}>
            <p className="text-[7.5px] font-medium text-white/80">Workflow</p>
            <ol className="mt-[7px]">
              {flow.map(({ icon: Icon, label }, i) => (
                <li key={label} className="relative flex items-center gap-[6px] pb-[9px] last:pb-0">
                  {i < flow.length - 1 && <span className="absolute left-[7px] top-[15px] h-[10px] w-px bg-[#3dfafc]/35" />}
                  <span className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-[4px] bg-[#3dfafc]/15 text-[#3dfafc]">
                    <Icon size={8} />
                  </span>
                  <span className="text-[7px] text-white/80">{label}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className={`${panel} p-[8px]`}>
            <p className="text-[7.5px] font-medium text-white/80">Connected tools</p>
            <div className="mt-[6px] flex flex-wrap gap-[4px]">
              {tools.map(({ icon: Icon, name }) => (
                <span key={name} className="flex items-center gap-[4px] rounded-[5px] border border-white/[0.08] px-[6px] py-[3px] text-[6.5px] text-white/70">
                  <Icon size={7} className="text-[#62d7d1]" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ChatbotTablet() {
  const bubble = "max-w-[78%] rounded-[9px] px-[7px] py-[5px] text-[7px] leading-snug";
  return (
    <div className="flex h-full flex-col bg-[#061315] text-white">
      <StatusBar />
      <div className="flex items-center gap-[6px] border-b border-white/[0.06] px-[10px] pb-[7px] pt-[8px]">
        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#3dfafc] text-[#062022]">
          <Bot size={10} />
        </span>
        <span>
          <span className="block text-[8.5px] font-semibold">Oro Assistant</span>
          <span className="block text-[6px] text-[#4ade80]">Online · replies instantly</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-[6px] px-[9px] pt-[9px]">
        <p className={`${bubble} self-start rounded-bl-[3px] bg-white/[0.07] text-white/85`}>
          Hi! I can track orders, change delivery details or help you find the right size.
        </p>
        <p className={`${bubble} self-end rounded-br-[3px] bg-[#3dfafc] font-medium text-[#062022]`}>Can I change my delivery address?</p>
        <p className={`${bubble} self-start rounded-bl-[3px] bg-white/[0.07] text-white/85`}>
          Sure. Order #4821 ships tomorrow. What&apos;s the new address?
        </p>
        <p className={`${bubble} self-end rounded-br-[3px] bg-[#3dfafc] font-medium text-[#062022]`}>22 Baker Street, London</p>
        <p className={`${bubble} flex items-start gap-[4px] self-start rounded-bl-[3px] bg-white/[0.07] text-white/85`}>
          <Check size={8} className="mt-[1px] shrink-0 text-[#4ade80]" />
          Updated. A confirmation email is on its way.
        </p>
        <span className="flex w-fit items-center gap-[3px] rounded-[9px] bg-white/[0.07] px-[7px] py-[6px]">
          <span className="h-[3px] w-[3px] rounded-full bg-white/60" />
          <span className="h-[3px] w-[3px] rounded-full bg-white/40" />
          <span className="h-[3px] w-[3px] rounded-full bg-white/25" />
        </span>
      </div>
      <div className="m-[9px] flex items-center justify-between rounded-[8px] border border-white/[0.08] bg-white/[0.03] py-[5px] pl-[8px] pr-[4px] text-[6.5px] text-white/40">
        Type a message
        <span className="flex h-[14px] w-[14px] items-center justify-center rounded-[5px] bg-[#3dfafc] text-[#062022]">
          <Send size={7} />
        </span>
      </div>
    </div>
  );
}

function VoiceAssistantPhone() {
  const wave = [3, 6, 10, 7, 13, 9, 15, 11, 7, 12, 8, 5, 9, 4];
  return (
    <div className="flex h-full flex-col bg-[#061315] text-white">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-[9px] pt-[16px]">
        <p className="text-[6px] font-medium uppercase tracking-[0.14em] text-white/40">AI assistant</p>
        <span className="relative mt-[10px] flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#b9fdfe_0%,#3dfafc_35%,#0d7a76_100%)] shadow-[0_8px_22px_-6px_rgba(61,250,252,0.45)]">
          <Sparkles size={16} className="text-[#062022]" />
        </span>
        <div className="mt-[10px] flex h-[16px] items-center gap-[2px]">
          {wave.map((h, i) => (
            <span key={i} className="w-[2px] rounded-full bg-[#62d7d1]" style={{ height: h }} />
          ))}
        </div>
        <p className="mt-[8px] text-center text-[7.5px] font-medium leading-snug text-white/90">
          &ldquo;Summarize today&apos;s sales and email it to the team&rdquo;
        </p>
        <div className="mt-[9px] w-full rounded-[7px] border border-white/[0.07] bg-white/[0.04] p-[6px]">
          <p className="flex items-center gap-[3px] text-[6px] font-medium text-[#3dfafc]">
            <Sparkles size={6} /> Done
          </p>
          <p className="mt-[2px] text-[6.5px] leading-snug text-white/75">Sales were $12.4k, up 18%. Summary sent to 6 people.</p>
        </div>
      </div>
      <div className="flex justify-center pb-[12px] pt-[6px]">
        <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#3dfafc] text-[#062022]">
          <Mic size={11} />
        </span>
      </div>
    </div>
  );
}

function AiScene({ on }: { on: boolean }) {
  return (
    <>
      <Piece on={on} className="inset-0">
        <FloorShadow />
      </Piece>

      {/* Laptop */}
      <Piece on={on} delay={0} className="left-[18px] top-[34px] w-[486px]">
        <div className="relative rounded-t-[16px] border border-white/[0.12] bg-[linear-gradient(180deg,#1d2a2c_0%,#0d1517_100%)] p-[9px] pt-[12px] shadow-[0_30px_50px_-24px_rgba(0,0,0,0.8)]">
          <span className="absolute left-1/2 top-[4px] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-[#2c3a3c]" />
          <div className="relative h-[290px] overflow-hidden rounded-[5px] bg-[#061315]">
            <AgentConsole />
            <Glare />
          </div>
        </div>
        <div className="relative -mx-[34px] h-[14px] rounded-b-[12px] rounded-t-[2px] bg-[linear-gradient(180deg,#3a4a4c_0%,#1a2426_45%,#0c1214_100%)] shadow-[0_18px_30px_-10px_rgba(0,0,0,0.75)]">
          <span className="absolute left-1/2 top-0 h-[5px] w-[86px] -translate-x-1/2 rounded-b-[6px] bg-[#0f1719]" />
        </div>
      </Piece>

      {/* Tablet */}
      <Piece
        on={on}
        delay={90}
        className="left-[492px] top-[18px] h-[322px] w-[222px] rounded-[22px] border border-white/[0.12] bg-[linear-gradient(160deg,#1f2c2e_0%,#0c1416_100%)] p-[9px] shadow-[0_34px_60px_-22px_rgba(0,0,0,0.85)]"
      >
        <div className="relative h-full overflow-hidden rounded-[14px] bg-[#061315]">
          <ChatbotTablet />
          <Glare />
        </div>
      </Piece>

      {/* Phone */}
      <Piece
        on={on}
        delay={180}
        className="left-[366px] top-[178px] h-[268px] w-[132px] rounded-[26px] border border-white/[0.16] bg-[linear-gradient(160deg,#26393b_0%,#0b1214_100%)] p-[5px] shadow-[0_30px_44px_-14px_rgba(0,0,0,0.9)]"
      >
        <div className="relative h-full overflow-hidden rounded-[21px] bg-[#061315]">
          <VoiceAssistantPhone />
          <span className="absolute left-1/2 top-[5px] z-20 h-[9px] w-[34px] -translate-x-1/2 rounded-full bg-black" />
          <Glare />
        </div>
      </Piece>
    </>
  );
}

/* =====================================================================
   Scene 2: custom software, an inventory system behind a billing app
   ===================================================================== */

function BrowserWindow({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[12px] border border-white/[0.12] bg-[#061315] shadow-[0_34px_60px_-22px_rgba(0,0,0,0.9)]">
      <div className="flex shrink-0 items-center gap-[8px] border-b border-white/[0.06] bg-[#0e1b1d] px-[10px] py-[7px]">
        <span className="flex gap-[4px]">
          <span className="h-[6px] w-[6px] rounded-full bg-[#ff6b6b]/70" />
          <span className="h-[6px] w-[6px] rounded-full bg-[#f2c879]/70" />
          <span className="h-[6px] w-[6px] rounded-full bg-[#4ade80]/70" />
        </span>
        <span className="mx-auto flex w-[46%] items-center justify-center gap-[4px] rounded-[5px] bg-white/[0.05] py-[3px] text-[7px] text-white/55">
          <Lock size={6} />
          {url}
        </span>
        <span className="w-[26px]" />
      </div>
      <div className="relative min-h-0 flex-1">
        {children}
        <Glare />
      </div>
    </div>
  );
}

function InventoryApp() {
  const status = {
    "In stock": "bg-[#3dfafc]/12 text-[#3dfafc]",
    "Low stock": "bg-[#f2c879]/14 text-[#f2c879]",
    Reorder: "bg-[#ff6b6b]/14 text-[#ff8a8a]",
  } as const;
  const rows: [string, string, number, number, keyof typeof status][] = [
    ["Steel bolts M8", "SKU-1042", 4820, 92, "In stock"],
    ["Copper wire 2mm", "SKU-1187", 640, 54, "In stock"],
    ["Safety gloves", "SKU-0931", 86, 18, "Low stock"],
    ["Drill bits set", "SKU-1550", 4, 4, "Reorder"],
  ];
  return (
    <div className="flex h-full text-white">
      <aside className="w-[84px] shrink-0 border-r border-white/[0.06] bg-[#081b1d] p-[9px]">
        <div className="flex items-center gap-[5px]">
          <span className="flex h-[13px] w-[13px] items-center justify-center rounded-[4px] bg-[#3dfafc] text-[#062022]">
            <LayoutGrid size={8} />
          </span>
          <span className="text-[8.5px] font-semibold tracking-tight">StockFlow</span>
        </div>
        <ul className="mt-[12px] space-y-[3px] text-[7px]">
          {[
            [LayoutGrid, "Dashboard", false],
            [Package, "Inventory", true],
            [Truck, "Purchases", false],
            [Users, "Suppliers", false],
            [FileText, "Reports", false],
          ].map(([Icon, label, on]) => {
            const I = Icon as typeof Package;
            return (
              <li
                key={label as string}
                className={`flex items-center gap-[5px] rounded-[5px] px-[6px] py-[4px] ${on ? "bg-[#3dfafc]/12 text-[#3dfafc]" : "text-white/55"}`}
              >
                <I size={8} />
                {label as string}
              </li>
            );
          })}
        </ul>
      </aside>
      <div className="min-w-0 flex-1 p-[11px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-tight">Inventory</p>
            <p className="text-[6.5px] text-white/45">Main warehouse · Karachi</p>
          </div>
          <div className="flex gap-[4px] text-[6.5px]">
            <span className="rounded-[4px] border border-white/[0.08] px-[6px] py-[3px] text-white/60">Import CSV</span>
            <span className="rounded-[4px] bg-[#3dfafc] px-[6px] py-[3px] font-semibold text-[#062022]">+ Add item</span>
          </div>
        </div>
        <div className="mt-[8px] grid grid-cols-3 gap-[6px]">
          {[
            ["Total items", "1,248"],
            ["Stock value", "$84.2k"],
            ["Need reorder", "12"],
          ].map(([l, v]) => (
            <div key={l} className={`${panel} p-[7px]`}>
              <p className="text-[6.5px] text-white/50">{l}</p>
              <p className={`mt-[1px] text-[11px] font-semibold tabular-nums ${l === "Need reorder" ? "text-[#f2c879]" : ""}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className={`${panel} mt-[6px]`}>
          <div className="grid grid-cols-[1.5fr_1.3fr_0.9fr] border-b border-white/[0.06] px-[8px] py-[5px] text-[6px] uppercase tracking-[0.08em] text-white/35">
            <span>Item</span>
            <span>Stock level</span>
            <span className="text-right">Status</span>
          </div>
          {rows.map(([name, sku, qty, pct, s]) => (
            <div key={sku} className="grid grid-cols-[1.5fr_1.3fr_0.9fr] items-center border-b border-white/[0.04] px-[8px] py-[4px] last:border-0">
              <span>
                <span className="block text-[7px] text-white/85">{name}</span>
                <span className="block text-[5.5px] tabular-nums text-white/40">{sku}</span>
              </span>
              <span className="flex items-center gap-[5px] pr-[8px]">
                <span className="h-[3px] flex-1 rounded-full bg-white/[0.06]">
                  <span
                    className={`block h-full rounded-full ${s === "In stock" ? "bg-[#3dfafc]" : s === "Low stock" ? "bg-[#f2c879]" : "bg-[#ff8a8a]"}`}
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="w-[22px] text-right text-[6.5px] tabular-nums text-white/60">{qty.toLocaleString("en-US")}</span>
              </span>
              <span className="text-right">
                <span className={`rounded-full px-[5px] py-[1.5px] text-[6px] font-medium ${status[s]}`}>{s}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BillingApp() {
  const status = {
    Paid: "bg-[#4ade80]/12 text-[#4ade80]",
    Due: "bg-[#3dfafc]/12 text-[#3dfafc]",
    Overdue: "bg-[#ff6b6b]/14 text-[#ff8a8a]",
  } as const;
  const invoices: [string, string, string, keyof typeof status][] = [
    ["INV-2041", "Acme Studio", "$1,240.00", "Paid"],
    ["INV-2042", "Lumen Health", "$860.00", "Due"],
    ["INV-2043", "Fieldnote Ltd", "$2,100.00", "Overdue"],
    ["INV-2044", "Brightway Co", "$620.00", "Due"],
  ];
  return (
    <div className="h-full p-[12px] text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-semibold tracking-tight">Billing</p>
          <p className="text-[6.5px] text-white/45">December 2026</p>
        </div>
        <div className="flex gap-[4px] text-[6.5px] font-semibold">
          <span className="rounded-[4px] border border-white/[0.12] px-[7px] py-[3px] text-white/75">Send reminders</span>
          <span className="rounded-[4px] bg-[#3dfafc] px-[7px] py-[3px] text-[#062022]">+ New invoice</span>
        </div>
      </div>
      <div className="mt-[9px] grid grid-cols-3 gap-[6px]">
        {[
          ["Collected", "$18,240", "text-white"],
          ["Outstanding", "$4,820", "text-white"],
          ["Overdue", "$2,100", "text-[#ff8a8a]"],
        ].map(([l, v, c]) => (
          <div key={l} className={`${panel} p-[7px]`}>
            <p className="text-[6.5px] text-white/50">{l}</p>
            <p className={`mt-[1px] text-[11px] font-semibold tabular-nums ${c}`}>{v}</p>
          </div>
        ))}
      </div>
      <div className={`${panel} mt-[7px]`}>
        <div className="grid grid-cols-[0.9fr_1.3fr_1fr_0.8fr] border-b border-white/[0.06] px-[8px] py-[5px] text-[6px] uppercase tracking-[0.08em] text-white/35">
          <span>Invoice</span>
          <span>Client</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Status</span>
        </div>
        {invoices.map(([id, client, amount, s]) => (
          <div key={id} className="grid grid-cols-[0.9fr_1.3fr_1fr_0.8fr] items-center border-b border-white/[0.04] px-[8px] py-[5px] text-[7px] last:border-0">
            <span className="tabular-nums text-white/55">{id}</span>
            <span className="text-white/85">{client}</span>
            <span className="text-right font-medium tabular-nums">{amount}</span>
            <span className="text-right">
              <span className={`rounded-full px-[5px] py-[1.5px] text-[6px] font-medium ${status[s]}`}>{s}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Tag({ icon: Icon, children }: { icon: typeof Lock; children: ReactNode }) {
  return (
    <span className="flex items-center gap-[5px] rounded-full border border-white/[0.12] bg-[#0b1f21] px-[9px] py-[4px] text-[8px] font-medium text-white/85 shadow-[0_8px_18px_-8px_rgba(0,0,0,0.7)]">
      <Icon size={8} className="text-[#3dfafc]" />
      {children}
    </span>
  );
}

function SoftwareScene({ on }: { on: boolean }) {
  return (
    <>
      <Piece on={on} className="inset-0">
        <FloorShadow />
      </Piece>

      <Piece on={on} delay={0} className="left-[14px] top-[30px] h-[300px] w-[470px]">
        <BrowserWindow url="stockflow.northwind.app">
          <InventoryApp />
        </BrowserWindow>
      </Piece>
      <Piece on={on} delay={60} className="left-[24px] top-[4px]">
        <Tag icon={Lock}>Inventory management · Internal</Tag>
      </Piece>

      <Piece on={on} delay={140} className="left-[300px] top-[172px] h-[266px] w-[404px]">
        <BrowserWindow url="billing.northwind.app">
          <BillingApp />
        </BrowserWindow>
      </Piece>
      <Piece on={on} delay={200} className="left-[536px] top-[146px]">
        <Tag icon={Globe}>Billing & invoicing · Client-facing</Tag>
      </Piece>

      {/* Both apps share one live data layer */}
      <Piece
        on={on}
        delay={260}
        className="left-[514px] top-[30px] w-[190px] rounded-[12px] border border-white/[0.1] bg-[linear-gradient(160deg,#0f2729_0%,#081719_100%)] p-[11px] shadow-[0_24px_40px_-18px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-center gap-[7px]">
          <span className="flex h-[22px] w-[22px] items-center justify-center rounded-[7px] bg-[#3dfafc]/15 text-[#3dfafc]">
            <RefreshCw size={11} />
          </span>
          <div>
            <p className="text-[9px] font-semibold text-white">Live sync</p>
            <p className="text-[7px] text-white/50">Stock and invoices stay in step</p>
          </div>
        </div>
        <div className="mt-[9px] flex items-center justify-between text-[7px]">
          <span className="text-white/55">Last update</span>
          <span className="flex items-center gap-[3px] font-medium text-[#4ade80]">
            <span className="h-[4px] w-[4px] rounded-full bg-[#4ade80]" /> 2 seconds ago
          </span>
        </div>
      </Piece>
    </>
  );
}

/* =====================================================================
   Scene 3: digital marketing, a social ad surrounded by campaign results
   ===================================================================== */

const card =
  "rounded-[14px] border border-white/[0.1] bg-[linear-gradient(160deg,#0f2729_0%,#081719_100%)] p-[12px] text-white shadow-[0_24px_40px_-18px_rgba(0,0,0,0.85)]";

function CardTitle({ icon: Icon, title, meta }: { icon: typeof Mail; title: string; meta?: string }) {
  return (
    <div className="flex items-center justify-between">
      <p className="flex items-center gap-[6px] text-[9px] font-semibold">
        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[6px] bg-[#3dfafc]/15 text-[#3dfafc]">
          <Icon size={9} />
        </span>
        {title}
      </p>
      {meta && <span className="text-[7px] text-white/45">{meta}</span>}
    </div>
  );
}

function SocialAdPhone() {
  return (
    <div className="flex h-full flex-col bg-[#061315] text-white">
      <StatusBar />
      <div className="flex items-center gap-[5px] px-[9px] pb-[6px] pt-[10px]">
        <span className="h-[16px] w-[16px] rounded-full bg-[conic-gradient(from_180deg,#3dfafc,#f2c879,#62d7d1,#3dfafc)] p-[1.5px]">
          <span className="block h-full w-full rounded-full bg-[#0c2426]" />
        </span>
        <span>
          <span className="block text-[7.5px] font-semibold leading-tight">oro.studio</span>
          <span className="block text-[6px] text-white/45">Sponsored</span>
        </span>
      </div>
      <Product tone="#d9c6a8" className="h-[150px]" />
      <div className="flex items-center justify-between bg-[#3dfafc] px-[9px] py-[5px] text-[7px] font-semibold text-[#062022]">
        Shop the summer edit <ArrowRight size={8} />
      </div>
      <div className="flex gap-[8px] px-[9px] pt-[7px] text-white/85">
        <Heart size={10} className="fill-[#ff6b6b] text-[#ff6b6b]" />
        <MessageCircle size={10} />
        <Send size={10} />
      </div>
      <p className="px-[9px] pt-[4px] text-[7px] font-semibold tabular-nums">2,481 likes</p>
      <p className="px-[9px] pt-[2px] text-[6.5px] leading-snug text-white/70">
        <span className="font-semibold text-white">oro.studio</span> Linen pieces made to be lived in. Free shipping over $80.
      </p>
    </div>
  );
}

function MarketingScene({ on }: { on: boolean }) {
  return (
    <>
      <Piece on={on} className="inset-0">
        <FloorShadow />
      </Piece>

      {/* Paid campaigns */}
      <Piece on={on} delay={60} className={`${card} left-[16px] top-[30px] w-[252px] -rotate-[2deg]`}>
        <CardTitle icon={Megaphone} title="Paid campaigns" meta="Last 30 days" />
        <p className="mt-[10px] flex items-baseline gap-[6px]">
          <span className="text-[24px] font-semibold leading-none tracking-tight tabular-nums">4.6x</span>
          <span className="text-[7.5px] text-white/55">return on ad spend</span>
        </p>
        <AreaChart points={[12, 15, 14, 19, 18, 24, 23, 29, 31, 30, 37, 42]} className="mt-[8px] h-[52px] w-full" />
        <div className="mt-[8px] grid grid-cols-3 gap-[6px] border-t border-white/[0.06] pt-[7px] text-[7px]">
          {[
            ["Spend", "$3.2k"],
            ["Revenue", "$14.7k"],
            ["Leads", "386"],
          ].map(([l, v]) => (
            <span key={l}>
              <span className="block text-white/45">{l}</span>
              <span className="block text-[9px] font-semibold tabular-nums">{v}</span>
            </span>
          ))}
        </div>
      </Piece>

      {/* Search ranking */}
      <Piece on={on} delay={160} className={`${card} left-[34px] top-[262px] w-[236px] rotate-[1.5deg]`}>
        <CardTitle icon={Search} title="Google ranking" meta="SEO" />
        <div className="mt-[9px] space-y-[6px]">
          {(
            [
              ["linen shirts online", 2, 14],
              ["summer outfits men", 4, 19],
              ["sustainable clothing", 7, 31],
            ] as const
          ).map(([kw, now, before]) => (
            <div key={kw} className="flex items-center justify-between rounded-[7px] bg-white/[0.04] px-[7px] py-[5px] text-[7.5px]">
              <span className="text-white/80">{kw}</span>
              <span className="flex items-center gap-[5px]">
                <span className="text-[6.5px] tabular-nums text-white/35">was {before}</span>
                <span className="flex items-center gap-[2px] rounded-[4px] bg-[#3dfafc]/14 px-[5px] py-[1px] font-semibold tabular-nums text-[#3dfafc]">
                  <TrendingUp size={7} /> #{now}
                </span>
              </span>
            </div>
          ))}
        </div>
      </Piece>

      {/* The ad itself, on a phone */}
      <Piece
        on={on}
        delay={0}
        className="left-[284px] top-[34px] z-10 h-[340px] w-[160px] rounded-[28px] border border-white/[0.16] bg-[linear-gradient(160deg,#26393b_0%,#0b1214_100%)] p-[5px] shadow-[0_36px_60px_-18px_rgba(0,0,0,0.95)]"
      >
        <div className="relative h-full overflow-hidden rounded-[23px] bg-[#061315]">
          <SocialAdPhone />
          <span className="absolute left-1/2 top-[5px] z-20 h-[10px] w-[40px] -translate-x-1/2 rounded-full bg-black" />
          <Glare />
        </div>
      </Piece>

      {/* A lead arriving from the ad */}
      <Piece
        on={on}
        delay={420}
        className="left-[392px] top-[330px] z-20 flex items-center gap-[7px] rounded-[10px] border border-white/[0.12] bg-[#0c2224] px-[9px] py-[7px] text-white shadow-[0_16px_30px_-10px_rgba(0,0,0,0.85)]"
      >
        <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#4ade80]/15 text-[#4ade80]">
          <Users size={10} />
        </span>
        <span>
          <span className="block text-[8px] font-semibold">New lead</span>
          <span className="block text-[6.5px] text-white/50">From your Instagram ad · just now</span>
        </span>
      </Piece>

      {/* Email campaign */}
      <Piece on={on} delay={120} className={`${card} left-[468px] top-[30px] w-[236px] rotate-[2deg]`}>
        <CardTitle icon={Mail} title="Email campaign" meta="Sent today" />
        <p className="mt-[9px] text-[9.5px] font-semibold leading-snug">&ldquo;The summer edit is live&rdquo;</p>
        <p className="text-[7px] text-white/45">Sent to 12,400 subscribers</p>
        <div className="mt-[9px] space-y-[7px]">
          {(
            [
              ["Open rate", 48],
              ["Click rate", 12],
            ] as const
          ).map(([l, v]) => (
            <div key={l}>
              <div className="flex justify-between text-[7px]">
                <span className="text-white/60">{l}</span>
                <span className="font-semibold tabular-nums">{v}%</span>
              </div>
              <div className="mt-[3px] h-[4px] rounded-full bg-white/[0.06]">
                <div className="h-full rounded-full bg-[#3dfafc]" style={{ width: `${v * 1.6}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Piece>

      {/* Traffic mix */}
      <Piece on={on} delay={220} className={`${card} left-[476px] top-[222px] w-[226px] -rotate-[1.5deg]`}>
        <CardTitle icon={TrendingUp} title="Website traffic" meta="+38% this month" />
        <div className="mt-[10px] space-y-[6px]">
          {(
            [
              ["Social", 42],
              ["Search", 31],
              ["Email", 17],
              ["Direct", 10],
            ] as const
          ).map(([l, v]) => (
            <div key={l} className="grid grid-cols-[44px_1fr_24px] items-center gap-[6px] text-[7px]">
              <span className="text-white/60">{l}</span>
              <span className="h-[6px] rounded-full bg-white/[0.06]">
                <span className="block h-full rounded-full bg-[linear-gradient(90deg,#0d7a76,#3dfafc)]" style={{ width: `${v * 2.2}%` }} />
              </span>
              <span className="text-right font-semibold tabular-nums">{v}%</span>
            </div>
          ))}
        </div>
      </Piece>
    </>
  );
}

/* ---------- Stage ---------- */

const scenes = [AiScene, SoftwareScene, MarketingScene];

export default function HeroDevices({ active }: { active: number }) {
  return (
    <div
      className="relative w-full"
      style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}`, containerType: "inline-size" }}
      aria-hidden="true"
    >
      {/* Pure CSS scaling: tan(atan2(a, b)) turns the container width into a plain
          ratio, so the scene is sized correctly on first paint, before any JavaScript. */}
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(tan(atan2(100cqw, ${STAGE_W}px)))` }}
      >
        {scenes.map((Scene, i) => (
          <Scene key={i} on={i === active} />
        ))}
      </div>
    </div>
  );
}
