import Image from "next/image";
import {
  Bold, Boxes, Calendar, Check, Cloud, GitBranch, ListChecks, Server, ChartColumn, CreditCard, FileText, GripVertical, Heart, ImageIcon,
  Italic, LayoutTemplate, Link2, MessageCircle, Play, Receipt, Send, Settings, ShoppingBag, Truck,
  Type, Users, Wallet,
} from "lucide-react";

/*
  The lower half of a service's hero: a drawing, in code, of the kind of thing we
  build. It shows example content, not client data or results, so keep figures out.
  The mobile hero is the exception: it shows real screens from portfolio projects.
*/

const photo = (name: string) => `/assets/img/services/photos/${name}.webp`;
const bar = "block rounded-full bg-current opacity-15";
const lift = "shadow-[0_40px_80px_-40px_rgba(4,17,17,0.55)]";

/* ---------- Website: a studio's site on a desktop and a phone, cut off by the fold ---------- */
function Website() {
  return (
    <div className="container-x">
      <div className="relative mx-auto max-w-[1240px]">
        <div className={`overflow-hidden rounded-t-[20px] border border-b-0 border-black/10 bg-white ${lift}`}>
          <div className="flex h-11 items-center gap-2 border-b border-black/10 bg-[#eef4f4] px-5">
            {[0, 1, 2].map((i) => <i key={i} className="h-2.5 w-2.5 rounded-full bg-black/15" />)}
            <span className="mx-auto hidden h-6 w-2/5 rounded-md bg-white sm:block" />
          </div>
          <div className="flex items-center justify-between px-6 py-5 text-sm font-medium lg:px-12 lg:text-base">
            <b className="text-lg tracking-tight">Drawn House</b>
            <span className="hidden gap-8 sm:flex"><span>Projects</span><span>Studio</span><span>Journal</span></span>
            <span className="rounded-md bg-[#061a1a] px-4 py-2 text-white">Start a project</span>
          </div>
          <div className="grid h-[380px] grid-rows-[auto_1fr] gap-y-7 sm:grid-rows-1 sm:grid-cols-[1fr_1.15fr] lg:h-[460px]">
            <div className="px-6 pt-8 lg:px-12 lg:pt-20">
              <p className="text-[34px] font-semibold leading-none tracking-[-0.035em] lg:text-[62px]">Homes drawn by hand, built to last</p>
              <i className={`mt-6 h-2.5 w-4/5 sm:mt-8 ${bar}`} />
              <i className={`mt-3 h-2.5 w-3/5 ${bar}`} />
            </div>
            <div className="relative">
              <Image src={photo("graphic-design-detail")} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className={`absolute -bottom-1 right-6 hidden w-[220px] overflow-hidden rounded-t-[32px] border-[8px] border-b-0 border-[#061a1a] bg-white md:block lg:-right-8 lg:w-[250px] ${lift}`}>
          <div className="flex justify-between p-4 text-sm"><b>Drawn House</b><span>Menu</span></div>
          <div className="relative h-[170px]"><Image src={photo("graphic-design-detail")} alt="" fill sizes="250px" className="object-cover" /></div>
          <p className="p-4 text-2xl font-semibold leading-none tracking-tight">Homes drawn by hand, built to last</p>
          <span className="mx-4 mb-6 block rounded-md bg-[#0d7a76] py-3 text-center text-sm font-medium text-white">Start a project</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Mobile: real screens from apps in the portfolio, the middle one highest ---------- */
const appScreens = [
  { file: "tradedge", place: "mt-28 hidden lg:block" },
  { file: "pet-ai-coach", place: "mt-14 hidden sm:block" },
  { file: "kajnow", place: "" },
  { file: "gorun-fitness", place: "mt-14 hidden md:block" },
  { file: "kajnow-job", place: "mt-28 hidden xl:block" },
];

function Phones() {
  return (
    <div className="flex h-[440px] justify-center gap-5 overflow-hidden px-5 lg:h-[510px] lg:gap-7">
      {appScreens.map(({ file, place }) => (
        <div
          key={file}
          className={`h-[600px] w-[236px] shrink-0 overflow-hidden rounded-t-[40px] border-[8px] border-b-0 border-[#0a1414] bg-[#0a1414] ring-1 ring-white/25 lg:w-[256px] ${lift} ${place}`}
        >
          <Image
            src={`/assets/img/services/app-screens/${file}.webp`}
            alt=""
            width={520}
            height={1126}
            loading="eager"
            sizes="256px"
            className="h-auto w-full rounded-t-[32px]"
          />
        </div>
      ))}
    </div>
  );
}

/* ---------- SaaS: the admin side of a subscription product ---------- */
function Dashboard() {
  const rows = [
    ["Harbor Dental", "Team", "Active"],
    ["Fieldnote", "Starter", "In trial"],
    ["Oak & Co Legal", "Enterprise", "Active"],
    ["Brightside Yoga", "Team", "Card failed, retrying"],
  ];
  return (
    <div className={`mx-auto grid max-w-[1180px] overflow-hidden rounded-t-[20px] bg-white text-left text-black md:grid-cols-[230px_1fr] ${lift}`}>
      <div className="hidden bg-[#e9f2f1] p-6 md:block">
        <b className="text-lg">Your product</b>
        <div className="mt-8 grid gap-1 text-[15px]">
          {([["Accounts", Users], ["Plans", CreditCard], ["Usage", ChartColumn], ["Settings", Settings]] as const).map(([t, Icon], i) => (
            <span key={t} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${i === 0 ? "bg-white font-medium" : "text-black/70"}`}><Icon size={18} /> {t}</span>
          ))}
        </div>
      </div>
      <div className="p-6 lg:p-9">
        <div className="flex items-center justify-between">
          <b className="text-2xl tracking-tight">Accounts</b>
          <span className="rounded-lg bg-[#0d7a76] px-4 py-2.5 text-sm font-medium text-white">Invite customer</span>
        </div>
        <div className="mt-7 text-[15px]">
          <div className="grid grid-cols-[1.4fr_1fr] gap-4 pb-3 text-black/60 sm:grid-cols-[1.4fr_0.8fr_1.2fr]"><span>Workspace</span><span className="hidden sm:block">Plan</span><span>Status</span></div>
          {rows.map(([name, plan, status], i) => (
            <div key={name} className="grid grid-cols-[1.4fr_1fr] items-center gap-4 border-t border-black/10 py-4 sm:grid-cols-[1.4fr_0.8fr_1.2fr] lg:py-5">
              <span className="flex items-center gap-3 font-medium"><i className={`h-8 w-8 shrink-0 rounded-lg ${["bg-[#0d7a76]", "bg-[#8fd6d3]", "bg-[#061a1a]", "bg-[#4fa9a5]"][i]}`} />{name}</span>
              <span className="hidden sm:block">{plan}</span>
              <span className={`w-fit rounded-full px-3 py-1 text-sm ${i === 3 ? "bg-[#fdeccd] text-[#6b4300]" : "bg-[#dff0ee] text-[#0b5f5c]"}`}>{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- CRM: the pipeline runs off both sides of the screen ---------- */
function Pipeline() {
  const stages: [string, [string, string][]][] = [
    ["New lead", [["Website enquiry", "Assign to sales"], ["Referral", "Send intro email"]]],
    ["Contacted", [["Clinic group", "Call booked"], ["Import company", "Waiting for reply"]]],
    ["Proposal", [["Hotel chain", "Quote sent"]]],
    ["Negotiation", [["Retail brand", "Contract in review"], ["Law office", "Final questions"]]],
    ["Won", [["Training center", "Onboarding started"]]],
  ];
  return (
    <div className="bg-[linear-gradient(180deg,#fff_0%,#fff_90px,#061a1a_90px)] pb-14 lg:pb-20">
      <div className="flex gap-4 overflow-hidden px-5 text-left text-black md:px-10 lg:gap-5 lg:px-20 min-[1700px]:justify-center">
        {stages.map(([name, deals], i) => (
          <div key={name} className="w-[250px] shrink-0 rounded-[20px] border border-black/[0.06] bg-[#e9f2f1] p-4 lg:w-[290px]">
            <b className="flex items-center justify-between px-1.5 pb-4 pt-1 text-lg">{name}<i className={`h-3 w-3 rounded-full ${["bg-[#a9d8d5]", "bg-[#72bdb9]", "bg-[#3aa09b]", "bg-[#0d7a76]", "bg-[#063f3d]"][i]}`} /></b>
            <div className="grid gap-3">
              {deals.map(([deal, next]) => (
                <div key={deal} className="rounded-xl bg-white p-5 shadow-[0_14px_30px_-22px_rgba(6,26,26,0.7)]">
                  <b className="text-[17px] font-semibold">{deal}</b>
                  <span className="mt-5 flex items-center gap-2 text-sm text-black/70"><Calendar size={16} className="text-[#0d7a76]" /> {next}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- ERP: one order, and every department it reaches ---------- */
function OrderMap() {
  const departments = [
    ["Purchasing", "Supplier confirmed", FileText],
    ["Warehouse", "Goods counted in", Boxes],
    ["Dispatch", "Delivery planned", Truck],
    ["Finance", "Invoice matched", Receipt],
    ["Payroll", "Shift hours added", Wallet],
  ] as const;
  return (
    <div className="container-x pb-16 lg:pb-24">
      <div className="mx-auto w-fit rounded-xl bg-accent px-8 py-5 text-center text-lg font-semibold text-[#041111]">New purchase order</div>
      <i className="mx-auto block h-10 w-px bg-accent lg:h-14" />
      <i className="mx-[calc(10%-6.4px)] hidden h-px bg-accent lg:block" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {departments.map(([name, text, Icon]) => (
          <div key={name} className="last:hidden sm:last:hidden lg:last:block">
            <i className="mx-auto hidden h-14 w-px bg-accent lg:block" />
            <div className="rounded-2xl border border-white/20 bg-[#0a2423] p-6 text-left lg:p-7">
              <Icon size={30} strokeWidth={1.4} className="text-accent" />
              <b className="mt-6 block text-xl font-semibold lg:mt-12">{name}</b>
              <span className="mt-2 flex items-center gap-2 text-[15px] text-white/75"><Check size={16} className="text-accent" /> {text}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- AI: an assistant beside the documents it reads ---------- */
function Assistant() {
  const sources = ["Returns policy", "Shipping guide", "Warranty terms", "Support tickets"];
  return (
    <div className="container-x pb-16 lg:pb-24">
      <div className="mx-auto grid max-w-[1120px] overflow-hidden rounded-[26px] border border-white/15 bg-[#0a2423] text-left lg:grid-cols-[290px_1fr]">
        <div className="hidden border-r border-white/12 p-8 lg:block">
          <b className="text-lg">Your documents</b>
          <div className="mt-6 grid gap-2">
            {sources.map((s, i) => (
              <span key={s} className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] ${i === 0 ? "bg-accent font-medium text-[#041111]" : "text-white/75"}`}><FileText size={18} /> {s}</span>
            ))}
          </div>
        </div>
        <div className="grid gap-4 p-5 text-base sm:p-9 lg:text-lg">
          <span className="max-w-[82%] justify-self-end rounded-2xl rounded-br-sm bg-white px-5 py-3.5 text-[#041111]">Can this customer still return a gift?</span>
          <div className="max-w-[88%]">
            <p className="leading-relaxed">Yes. Gifts can be returned for store credit while they are inside the return window, even without a receipt.</p>
            <span className="mt-3 inline-flex items-center gap-2 text-[15px] text-accent"><FileText size={16} /> Returns policy, gifts section</span>
          </div>
          <span className="max-w-[82%] justify-self-end rounded-2xl rounded-br-sm bg-white px-5 py-3.5 text-[#041111]">Great, open a ticket for them.</span>
          <span className="flex items-center gap-2.5"><Check size={20} className="text-accent" /> Ticket created and assigned to support.</span>
          <span className="mt-4 flex items-center justify-between rounded-2xl border border-white/25 px-5 py-4 text-white/70">Ask about any document <i className="grid h-9 w-9 place-items-center rounded-full bg-accent text-[#041111]"><Send size={17} /></i></span>
        </div>
      </div>
    </div>
  );
}

/* ---------- CMS: the page editor ---------- */
function Editor() {
  const blocks = [["Heading", Type], ["Image", ImageIcon], ["Products", ShoppingBag], ["Section", LayoutTemplate], ["Button", Link2]] as const;
  return (
    <div className="container-x">
      <div className={`mx-auto grid max-w-[1240px] overflow-hidden rounded-t-[20px] border border-b-0 border-black/10 bg-white text-left md:grid-cols-[210px_1fr] lg:grid-cols-[210px_1fr_250px] ${lift}`}>
        <div className="hidden border-r border-black/10 p-5 md:block">
          <b>Add a block</b>
          <div className="mt-5 grid gap-2">
            {blocks.map(([t, Icon]) => <span key={t} className="flex items-center gap-3 rounded-lg border border-black/12 px-3 py-3 text-[15px]"><Icon size={18} className="text-[#0d7a76]" /> {t}</span>)}
          </div>
        </div>
        <div className="bg-[#f4f8f8] p-5 lg:p-9">
          <div className="relative rounded-md bg-white p-3 outline outline-2 outline-[#0d7a76]">
            <span className="absolute -top-3.5 left-4 flex items-center gap-1.5 rounded bg-[#0d7a76] px-2.5 py-1 text-xs font-medium text-white"><GripVertical size={13} /> Image</span>
            <div className="relative h-[210px] sm:h-[260px]"><Image src={photo("cms-development-detail")} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="rounded object-cover" /></div>
          </div>
          <div className="mt-4 rounded-md bg-white p-6">
            <p className="text-2xl font-semibold tracking-tight lg:text-3xl">A quieter way to work together</p>
            <i className={`mt-4 h-2 w-full ${bar}`} /><i className={`mt-2.5 h-2 w-2/3 ${bar}`} />
          </div>
        </div>
        <div className="hidden border-l border-black/10 p-6 text-[15px] lg:block">
          <span className="block rounded-lg bg-[#0d7a76] py-3 text-center font-medium text-white">Publish</span>
          {[["Status", "Draft"], ["Author", "Marketing"], ["Language", "English"], ["Visible to", "Everyone"]].map(([k, v]) => (
            <p key={k} className="flex justify-between border-b border-black/10 py-4"><span className="text-black/65">{k}</span><b className="font-medium">{v}</b></p>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Graphic design: a brand sheet from edge to edge ---------- */
function BrandSheet() {
  return (
    <div className="grid grid-cols-2 text-left lg:h-[520px] lg:grid-cols-4 lg:grid-rows-2">
      <div className="flex min-h-[220px] flex-col justify-between bg-[#0b5f5c] p-6 sm:p-8 text-white lg:row-span-2 lg:p-12">
        <span className="text-[110px] font-semibold leading-[0.8] sm:text-[150px] tracking-[-0.06em] lg:text-[210px]">Aa</span>
        <span className="text-lg">Rethink Sans</span>
      </div>
      <div className="relative min-h-[230px]"><Image src={photo("graphic-design-hero")} alt="" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" /></div>
      <div className="flex min-h-[180px] items-end bg-accent p-8 text-lg font-medium text-[#041111]">Light</div>
      <div className="grid min-h-[230px] place-items-center bg-[#041111] lg:row-span-2">
        <svg viewBox="0 0 200 200" className="w-[62%] max-w-[230px]" fill="none">
          <g stroke="#3dfafc" strokeOpacity="0.4"><circle cx="100" cy="100" r="98" /><circle cx="100" cy="100" r="60" /><path d="M100 0v200M0 100h200M30 30l140 140M170 30 30 170" /></g>
          <path d="M40 100a60 60 0 0 1 60-60v60h60a60 60 0 0 1-120 0Z" fill="#fff" /><circle cx="140" cy="60" r="20" fill="#3dfafc" />
        </svg>
      </div>
      <div className="flex min-h-[180px] items-end bg-[#e6f1f0] p-8 text-lg font-medium text-black">Mist</div>
      <div className="flex min-h-[180px] items-end bg-[#0d7a76] p-8 text-lg font-medium text-white">Teal</div>
    </div>
  );
}

/* ---------- Social: a feed that keeps moving ---------- */
function Feed() {
  const posts: { text?: string; image?: string; Icon: typeof Play; label: string; wide?: boolean; color?: string }[] = [
    { image: "social-media-marketing-hero", Icon: Play, label: "Reel" },
    { text: "Three questions to ask before you redesign anything", Icon: ImageIcon, label: "Carousel", wide: true, color: "bg-[#e6f1f0] text-black" },
    { image: "ecommerce-development-hero", Icon: ShoppingBag, label: "Product post", wide: true },
    { text: "Ask us anything, today until five", Icon: MessageCircle, label: "Story", color: "bg-white text-black" },
    { image: "social-media-marketing-detail", Icon: Heart, label: "Behind the scenes", wide: true },
    { image: "graphic-design-detail", Icon: Play, label: "Reel" },
    { text: "Save this checklist for your next launch", Icon: ImageIcon, label: "Carousel", wide: true, color: "bg-[#0d7a76] text-white" },
  ];
  return (
    <div className="marquee-pause overflow-hidden pb-16 lg:pb-20">
      <div className="marquee-track marquee-left flex w-max text-left" style={{ animationDuration: "70s" }}>
        {[...posts, ...posts].map(({ text, image, Icon, label, wide, color }, i) => (
          <div key={i} className={`relative mr-4 flex h-[340px] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] p-6 lg:mr-5 lg:h-[400px] ${wide ? "w-[310px] lg:w-[380px]" : "w-[210px] lg:w-[240px]"} ${color ?? "text-white"}`}>
            {image && (
              <>
                <Image src={photo(image)} alt="" fill sizes="380px" className="object-cover" />
                <i className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,17,0.55)_0%,transparent_40%)]" />
              </>
            )}
            <span className="relative flex items-center gap-2.5 text-[15px] font-medium"><Icon size={20} /> {label}</span>
            {text && <b className="text-balance text-[28px] font-semibold leading-[1.08] tracking-[-0.025em] lg:text-[34px]">{text}</b>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- DevOps: one release going through its stages, with the log under it ---------- */
const stages = [
  { Icon: GitBranch, name: "Commit", note: "Merged to main" },
  { Icon: Boxes, name: "Build", note: "Image created" },
  { Icon: ListChecks, name: "Test", note: "All checks passed" },
  { Icon: Server, name: "Staging", note: "Approved by the team" },
  { Icon: Cloud, name: "Production", note: "Rolling out" },
];
const log = ["pull image from registry", "run database migrations", "start new containers", "health check passed", "shift traffic to new version"];

function Release() {
  return (
    <div className="container-x">
      <div className={`mx-auto max-w-[1240px] overflow-hidden rounded-t-[24px] border border-b-0 border-white/15 bg-[#071f1f] text-left text-white ${lift}`}>
        <div className="flex items-center justify-between gap-4 border-b border-white/12 px-6 py-5 lg:px-10">
          <b className="text-lg font-semibold">Release to production</b>
          <span className="flex items-center gap-2 text-sm text-accent"><i className="h-2 w-2 rounded-full bg-accent" /> Live</span>
        </div>
        <div className="grid gap-5 px-6 py-8 sm:grid-cols-5 sm:gap-0 lg:px-10 lg:py-11">
          {stages.map(({ Icon, name, note }, i) => {
            const last = i === stages.length - 1;
            return (
              <div key={name} className="relative flex items-center gap-4 sm:block">
                {!last && <i className="absolute left-14 right-3 top-[22px] hidden h-0.5 bg-[#0d7a76] sm:block" />}
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${last ? "bg-accent text-[#041111]" : "bg-[#0d7a76]"}`}><Icon size={20} /></span>
                <span>
                  <b className="block font-semibold sm:mt-5 lg:text-xl">{name}</b>
                  <span className="mt-1 block pr-2 text-sm text-white/70">{note}</span>
                </span>
              </div>
            );
          })}
        </div>
        <div className="hidden border-t border-white/12 bg-[#041111] px-6 pb-8 pt-7 font-mono text-[15px] leading-[2.1] text-white/75 sm:block lg:px-10">
          {log.map((l) => (
            <span key={l} className="flex items-center gap-3"><Check size={16} className="text-accent" /> {l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const art: Record<string, { label: string; Art: () => React.ReactNode }> = {
  "web-development": { label: "Example website shown on a desktop and a phone", Art: Website },
  "mobile-app-development": { label: "Screens from apps we built: TradEdge, Pet AI Coach, KajNow and GoRun Fitness", Art: Phones },
  "saas-development": { label: "Example admin page listing customer accounts, plans and status", Art: Dashboard },
  "crm-solutions": { label: "Example sales pipeline with deals in five stages", Art: Pipeline },
  "erp-systems": { label: "Example of one purchase order updating every department", Art: OrderMap },
  "ai-machine-learning": { label: "Example conversation with an assistant that answers from company documents", Art: Assistant },
  "cms-development": { label: "Example page editor with blocks, preview and publish settings", Art: Editor },
  "graphic-design": { label: "Example brand sheet with typeface, colors, photo style and logo grid", Art: BrandSheet },
  "devops-consulting": { label: "Example release passing through commit, build, test, staging and production", Art: Release },
  "social-media-marketing": { label: "Example social posts: reels, carousels and stories", Art: Feed },
};

export const hasHeroArt = (slug: string) => slug in art;

export default function HeroArt({ slug }: { slug: string }) {
  const { label, Art } = art[slug];
  return (
    <div role="img" aria-label={label} className="rise rise-4 mt-14 lg:mt-20">
      <Art />
    </div>
  );
}

/** Drawn around the title: a selected block in an editor, or the corners of an artboard */
export function TitleFrame({ kind, children }: { kind: "selection" | "artboard"; children: React.ReactNode }) {
  const corners = ["-left-1.5 -top-1.5", "-right-1.5 -top-1.5", "-bottom-1.5 -left-1.5", "-bottom-1.5 -right-1.5"];
  if (kind === "selection") {
    return (
      <div className="relative mx-auto w-fit border-2 border-[#0d7a76] px-5 py-5 sm:px-9 lg:py-7">
        <span aria-hidden="true" className="absolute -top-[52px] left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-lg bg-[#061a1a] px-4 py-2.5 text-white">
          <Type size={17} /> <Bold size={17} className="text-accent" /> <Italic size={17} /> <Link2 size={17} />
        </span>
        {corners.map((c) => <i key={c} aria-hidden="true" className={`absolute h-3 w-3 border-2 border-[#0d7a76] bg-white ${c}`} />)}
        {children}
      </div>
    );
  }
  const line = "absolute bg-[#0d7a76]/30";
  return (
    <div className="relative mx-auto w-fit px-4 py-6 sm:px-10 lg:py-8">
      <span aria-hidden="true" className="pointer-events-none">
        <i className={`${line} -inset-x-[100vw] top-0 h-px`} /><i className={`${line} -inset-x-[100vw] bottom-0 h-px`} />
        <i className={`${line} hidden sm:block -top-24 bottom-[-28rem] left-0 w-px`} /><i className={`${line} hidden sm:block -top-24 bottom-[-28rem] right-0 w-px`} />
      </span>
      {children}
    </div>
  );
}
