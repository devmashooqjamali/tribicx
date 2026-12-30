import { ChevronLeft } from "lucide-react";
import type { IndustrySystem } from "../../lib/industrySystems";
import { BookingTablet, RouteTablet } from "./Tablets";

/*
  Drawn software for the industry pages: a dashboard and a phone.
  They are example screens of what we build, not a client's product.
*/

type Colors = { bg: string; side: string; panel: string; line: string; text: string; soft: string; teal: string; tint: string; onTeal: string; warn: string };

const light: Colors = { bg: "#f1f6f5", side: "#ffffff", panel: "#ffffff", line: "#dbe6e4", text: "#071918", soft: "#546866", teal: "#0d7a76", tint: "#d3ebe8", onTeal: "#ffffff", warn: "#b4530a" };
const dark: Colors = { bg: "#071716", side: "#041111", panel: "#0e2625", line: "#1e3f3d", text: "#ffffff", soft: "#9db8b5", teal: "#3dc9c4", tint: "#124542", onTeal: "#041111", warn: "#ffb86b" };

type Screen = {
  name: string;
  label: string;
  nav: string[];
  title: string;
  action: string;
  stats: [string, string][];
  mainTitle: string;
  side: { title: string; rows: [string, string, string][] };
  /** Drawn inside a box of 600 x 400 */
  Main: (p: { c: Colors }) => React.ReactNode;
};

const t = { small: 17, body: 19, bold: 600 } as const;

/** Clinic calendar: a column per doctor, a block per visit */
function Calendar({ c }: { c: Colors }) {
  const visits: [number, number, number, string, string, boolean][] = [
    [0, 0, 1, "Check-up", "Room 2", true], [0, 2, 1, "Blood test", "Lab", false],
    [1, 0.5, 1.5, "Video visit", "Online", false], [1, 2.5, 1.2, "First visit", "Room 1", true],
    [2, 0, 1.4, "Vaccination", "Room 3", false], [2, 2, 1, "Follow-up", "Online", true],
  ];
  return (
    <>
      {["Dr. Reed", "Dr. Khan", "Dr. Silva"].map((d, i) => <text key={d} x={82 + i * 174} y="22" fontSize={t.body} fontWeight={t.bold} fill={c.text}>{d}</text>)}
      {["9:00", "10:00", "11:00", "12:00"].map((h, i) => (
        <g key={h}>
          <path d={`M70 ${44 + i * 90} H600`} stroke={c.line} strokeWidth="2" />
          <text x="0" y={62 + i * 90} fontSize={t.small} fill={c.soft}>{h}</text>
        </g>
      ))}
      {visits.map(([col, from, length, title, place, strong]) => (
        <g key={title} transform={`translate(${78 + col * 174} ${50 + from * 90})`}>
          <rect width="164" height={length * 90 - 10} rx="12" fill={strong ? c.teal : c.tint} />
          <text x="14" y="32" fontSize={t.body} fontWeight={t.bold} fill={strong ? c.onTeal : c.text}>{title}</text>
          <text x="14" y="58" fontSize={t.small} fill={strong ? c.onTeal : c.text}>{place}</text>
        </g>
      ))}
    </>
  );
}

/** Sales per day, and the products that need attention */
function Sales({ c }: { c: Colors }) {
  const days = [92, 128, 108, 160, 142, 204, 178];
  return (
    <>
      <path d="M0 80 H600 M0 150 H600 M0 220 H600" stroke={c.line} strokeWidth="2" />
      {days.map((h, i) => (
        <g key={i}>
          <rect x={14 + i * 86} y={220 - h} width="54" height={h} rx="8" fill={i === 5 ? c.teal : c.tint} />
          <text x={41 + i * 86} y="246" fontSize={t.small} fill={c.soft} textAnchor="middle">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</text>
        </g>
      ))}
      {([["Leather tote", "42 in stock", "#c98b5e"], ["Silk scarf", "3 left", "#8fd6d1"], ["City bag", "18 in stock", "#4a5f8c"]] as const).map(([name, stock, color], i) => (
        <g key={name} transform={`translate(${i * 204} 274)`}>
          <rect width="192" height="126" rx="14" fill={c.bg} />
          <rect x="16" y="34" width="50" height="46" rx="9" fill={color} />
          <path d="M28 36 C28 14 54 14 54 36" fill="none" stroke={color} strokeWidth="6" />
          <text x="16" y="110" fontSize={t.small} fontWeight={t.bold} fill={c.text}>{name}</text>
          <text x="80" y="64" fontSize="16" fill={i === 1 ? c.warn : c.soft}>{stock}</text>
        </g>
      ))}
    </>
  );
}

/** Money in and out over time, with the limits in use */
function Money({ c }: { c: Colors }) {
  const line = "M0 190 C50 180 70 120 120 138 S200 200 250 150 320 70 380 96 470 120 600 30";
  return (
    <>
      <path d="M0 60 H600 M0 130 H600 M0 200 H600 M0 250 H600" stroke={c.line} strokeWidth="2" />
      <path d={`${line} V250 H0Z`} fill={c.teal} fillOpacity="0.14" />
      <path d={line} fill="none" stroke={c.teal} strokeWidth="5" />
      <circle cx="380" cy="96" r="9" fill={c.panel} stroke={c.teal} strokeWidth="5" />
      {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => <text key={m} x={10 + i * 108} y="278" fontSize={t.small} fill={c.soft}>{m}</text>)}
      {([["Daily limit", "64%", 0.64], ["Card limit", "38%", 0.38]] as const).map(([name, value, part], i) => (
        <g key={name} transform={`translate(${i * 310} 316)`}>
          <text y="16" fontSize={t.body} fontWeight={t.bold} fill={c.text}>{name}</text>
          <text x="290" y="16" fontSize={t.body} fill={c.soft} textAnchor="end">{value} used</text>
          <rect y="36" width="290" height="14" rx="7" fill={c.tint} />
          <rect y="36" width={290 * part} height="14" rx="7" fill={c.teal} />
        </g>
      ))}
    </>
  );
}

/** Courses with the progress of the class */
function Courses({ c }: { c: Colors }) {
  return (
    <>
      {([["Mathematics 7", "Lesson 7 of 12", 0.58], ["English writing", "Lesson 10 of 14", 0.71], ["Biology", "Lesson 4 of 16", 0.25], ["World history", "Lesson 9 of 10", 0.9]] as const).map(([name, lesson, part], i) => (
        <g key={name} transform={`translate(0 ${i * 100})`}>
          {i > 0 && <path d="M0 -8 H600" stroke={c.line} strokeWidth="2" />}
          <rect y="10" width="68" height="68" rx="16" fill={[c.teal, c.tint, c.tint, c.teal][i]} />
          <path d="M22 32 h24 v24 h-24z M34 32 v24" fill="none" stroke={i % 3 ? c.text : c.onTeal} strokeWidth="4" strokeLinejoin="round" />
          <text x="90" y="32" fontSize="21" fontWeight={t.bold} fill={c.text}>{name}</text>
          <text x="600" y="32" fontSize={t.small} fill={c.soft} textAnchor="end">{lesson}</text>
          <rect x="90" y="52" width="510" height="14" rx="7" fill={c.tint} />
          <rect x="90" y="52" width={510 * part} height="14" rx="7" fill={c.teal} />
        </g>
      ))}
    </>
  );
}

/** Homes on a map, with the one that is open */
function Homes({ c }: { c: Colors }) {
  return (
    <>
      <rect width="600" height="400" rx="16" fill={c.bg} />
      <g stroke={c.line} strokeWidth="12" fill="none">
        <path d="M0 110 L600 60 M0 250 L600 200 M0 360 L600 330 M110 0 L140 400 M300 0 L320 400 M470 0 L500 400" />
      </g>
      <path d="M340 400 C360 330 470 300 600 300 V384 Q600 400 584 400Z" fill="#8fd6d1" fillOpacity="0.55" />
      {([[60, 40, "$310k"], [196, 150, "$365k"], [500, 116, "$540k"], [40, 296, "$280k"]] as const).map(([x, y, price]) => (
        <g key={price} transform={`translate(${x} ${y})`}>
          <rect width="88" height="40" rx="20" fill={c.panel} stroke={c.line} strokeWidth="2" />
          <text x="44" y="27" fontSize={t.body} fontWeight={t.bold} fill={c.text} textAnchor="middle">{price}</text>
        </g>
      ))}
      <g transform="translate(330 150)">
        <rect width="246" height="226" rx="18" fill={c.panel} stroke={c.teal} strokeWidth="3" />
        <rect x="14" y="14" width="218" height="112" rx="10" fill="#bfe3e6" />
        <path d="M14 126 V104 H232 V116 Q232 126 222 126Z" fill="#6fa58f" />
        <path d="M62 112 V66 L122 34 L182 66 V112Z" fill="#fff" />
        <path d="M52 72 L122 32 L192 72" fill="none" stroke="#071918" strokeWidth="8" strokeLinejoin="round" />
        <path d="M108 112 V84 H136 V112Z M76 78 h18 v16 h-18z M150 78 h18 v16 h-18z" fill="#0d7a76" />
        <text x="16" y="160" fontSize="24" fontWeight={t.bold} fill={c.text}>$420,000</text>
        <text x="16" y="186" fontSize={t.small} fill={c.soft}>Garden Avenue 31</text>
        <text x="16" y="210" fontSize={t.small} fill={c.teal}>3 viewings booked</text>
      </g>
    </>
  );
}

/** A client's week: planned and finished minutes, and heart rate */
function Training({ c }: { c: Colors }) {
  const week: [number, number][] = [[120, 120], [150, 110], [90, 90], [160, 150], [60, 20], [170, 170], [80, 0]];
  return (
    <>
      <path d="M0 40 H600 M0 110 H600 M0 190 H600" stroke={c.line} strokeWidth="2" />
      {week.map(([planned, done], i) => (
        <g key={i}>
          <rect x={18 + i * 86} y={190 - planned} width="46" height={planned} rx="10" fill={c.tint} />
          <rect x={18 + i * 86} y={190 - done} width="46" height={done} rx="10" fill={c.teal} />
          <text x={41 + i * 86} y="218" fontSize={t.small} fill={c.soft} textAnchor="middle">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</text>
        </g>
      ))}
      <rect y="246" width="600" height="154" rx="16" fill={c.bg} />
      <text x="22" y="282" fontSize={t.body} fontWeight={t.bold} fill={c.text}>Heart rate, last run</text>
      <text x="578" y="282" fontSize={t.body} fill={c.soft} textAnchor="end">Average 142</text>
      <path d="M22 370 L70 356 L110 362 L160 330 L210 338 L260 312 L310 324 L360 304 L410 318 L460 308 L510 340 L578 362" fill="none" stroke={c.teal} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    </>
  );
}

/** From visitor to paying customer, and the releases behind it */
function Product({ c }: { c: Colors }) {
  return (
    <>
      {([["Visited", 600, "1,240"], ["Signed up", 400, "186"], ["Used it twice", 290, "94"], ["Paying", 190, "31"]] as const).map(([name, width, value], i) => (
        <g key={name} transform={`translate(0 ${i * 58})`}>
          <rect width={width} height="48" rx="12" fill={i === 3 ? c.teal : c.tint} />
          <text x="18" y="31" fontSize={t.body} fontWeight={t.bold} fill={i === 3 ? c.onTeal : c.text}>{name}</text>
          <text x={width - 18} y="31" fontSize={t.body} fill={i === 3 ? c.onTeal : c.text} textAnchor="end">{value}</text>
        </g>
      ))}
      <text y="276" fontSize={t.body} fontWeight={t.bold} fill={c.text}>Releases</text>
      <path d="M12 316 H588" stroke={c.line} strokeWidth="4" />
      {["Prototype", "Beta", "Launch", "Billing", "Teams"].map((r, i) => (
        <g key={r} transform={`translate(${12 + i * 134} 316)`}>
          <circle r="11" cx={i === 4 ? 26 : 0} fill={i < 3 ? c.teal : c.panel} stroke={c.teal} strokeWidth="4" />
          <text x={i === 0 ? -12 : i === 4 ? 26 : 0} y="46" fontSize={t.small} fill={c.soft} textAnchor={i === 0 ? "start" : "middle"}>{r}</text>
        </g>
      ))}
    </>
  );
}

const screens: Record<string, Screen> = {
  healthcare: {
    name: "Clinic", label: "Example clinic dashboard with a calendar for three doctors and a waiting list", nav: ["Calendar", "Patients", "Records", "Video visits", "Billing", "Reports"],
    title: "Today at the clinic", action: "New visit", stats: [["Visits today", "24"], ["Checked in", "9"], ["Video visits", "6"]], mainTitle: "Calendar", Main: Calendar,
    side: { title: "Waiting now", rows: [["Patient 1042", "Dr. Reed", "Ready"], ["Patient 1038", "Dr. Silva", "Form open"], ["Patient 1051", "Dr. Khan", "Ready"], ["Patient 1047", "Lab", "Ready"]] },
  },
  "ecommerce-retail": {
    name: "Store", label: "Example store dashboard with weekly sales, stock and new orders", nav: ["Overview", "Orders", "Products", "Customers", "Offers", "Reports"],
    title: "Store overview", action: "Add product", stats: [["Sales today", "$3,480"], ["Orders", "52"], ["Returns", "2"]], mainTitle: "Sales this week", Main: Sales,
    side: { title: "New orders", rows: [["Order 2318", "2 items", "Paid"], ["Order 2317", "1 item", "Packed"], ["Order 2316", "4 items", "Sent"], ["Order 2315", "1 item", "Sent"]] },
  },
  fintech: {
    name: "Ledger", label: "Example finance dashboard with a balance chart, limits and payments to approve", nav: ["Overview", "Accounts", "Payments", "Approvals", "Risk", "Reports"],
    title: "Accounts", action: "New payment", stats: [["Balance", "$84,260"], ["Settled today", "$12,900"], ["To review", "3"]], mainTitle: "Balance", Main: Money,
    side: { title: "Approvals", rows: [["Payout 881", "$1,250.00", "Approved"], ["Payout 882", "$9,400.00", "Review"], ["Refund 120", "$36.50", "Approved"], ["Payout 883", "$620.00", "Approved"]] },
  },
  education: {
    name: "School", label: "Example teacher dashboard with course progress and students who need help", nav: ["Courses", "Students", "Lessons", "Live classes", "Messages", "Reports"],
    title: "My courses", action: "New lesson", stats: [["Students", "118"], ["Active today", "74"], ["To grade", "12"]], mainTitle: "Class progress", Main: Courses,
    side: { title: "Need help", rows: [["Student A", "Stuck on lesson 5", "Message"], ["Student B", "Missed 2 quizzes", "Message"], ["Student C", "Away for 6 days", "Message"], ["Student D", "Asked a question", "Reply"]] },
  },
  "real-estate": {
    name: "Agency", label: "Example agency dashboard with homes on a map and new enquiries", nav: ["Listings", "Leads", "Viewings", "Offers", "Owners", "Reports"],
    title: "Listings", action: "Add listing", stats: [["Active listings", "46"], ["New leads", "13"], ["Viewings", "8"]], mainTitle: "Homes on the map", Main: Homes,
    side: { title: "New enquiries", rows: [["Two rooms", "City centre", "Assigned"], ["Family house", "North side", "Viewing"], ["Studio", "Harbour", "New"], ["Garden flat", "Old town", "Assigned"]] },
  },
  "fitness-wellness": {
    name: "Coach", label: "Example coaching dashboard with a training week, heart rate and client check-ins", nav: ["Clients", "Plans", "Classes", "Nutrition", "Messages", "Payments"],
    title: "Client progress", action: "New plan", stats: [["Active clients", "38"], ["Workouts today", "21"], ["Check-ins", "7"]], mainTitle: "Minutes, planned and done", Main: Training,
    side: { title: "Check-ins", rows: [["Client 12", "Completed week 4", "On track"], ["Client 08", "Missed 2 workouts", "Message"], ["Client 21", "New goal", "Update"], ["Client 17", "12-day streak", "On track"]] },
  },
  "startups-saas": {
    name: "Product", label: "Example product dashboard with sign-ups, paying customers and releases", nav: ["Overview", "Customers", "Plans", "Features", "Feedback", "Settings"],
    title: "Product overview", action: "Invite team", stats: [["Trials", "42"], ["Paying teams", "31"], ["Open feedback", "7"]], mainTitle: "From visit to customer", Main: Product,
    side: { title: "Latest feedback", rows: [["Export to CSV", "5 requests", "Planned"], ["Dark mode", "2 requests", "Later"], ["Faster search", "4 requests", "In work"], ["Team roles", "6 requests", "In work"]] },
  },
};

const warnings = ["Review", "Form open", "Message", "New"];

/** The industry's main screen. `tone` is the colour of the screen itself. */
export function Dashboard({ slug, tone, className = "" }: { slug: string; tone: "light" | "dark"; className?: string }) {
  if (slug === "logistics") return <RouteTablet className={className} />;
  if (slug === "travel-hospitality") return <BookingTablet className={className} />;
  const s = screens[slug];
  if (!s) return null;
  const c = tone === "light" ? light : dark;
  return (
    <div className={`overflow-hidden rounded-[14px] border lg:rounded-[20px] ${tone === "light" ? "border-white/20" : "border-black/20"} ${className}`} style={{ background: c.side }}>
      <svg viewBox="0 0 1240 780" role="img" aria-label={s.label} className="block w-full" fontFamily="inherit">
        <rect width="1240" height="780" fill={c.bg} />
        {/* Menu */}
        <rect width="210" height="780" fill={c.side} />
        <rect x="26" y="30" width="34" height="34" rx="10" fill={c.teal} />
        <text x="74" y="55" fontSize="23" fontWeight="600" fill={c.text}>{s.name}</text>
        {s.nav.map((n, i) => (
          <g key={n} transform={`translate(16 ${104 + i * 56})`}>
            {i === 0 && <rect width="178" height="46" rx="12" fill={c.tint} />}
            <circle cx="22" cy="23" r="5" fill={i === 0 ? c.teal : c.soft} />
            <text x="40" y="30" fontSize={t.body} fontWeight={i === 0 ? 600 : 400} fill={i === 0 ? c.text : c.soft}>{n}</text>
          </g>
        ))}
        {/* Top */}
        <text x="240" y="66" fontSize="34" fontWeight="600" fill={c.text}>{s.title}</text>
        <rect x="1046" y="30" width="166" height="52" rx="14" fill={c.teal} />
        <text x="1129" y="63" fontSize={t.body} fontWeight="600" fill={c.onTeal} textAnchor="middle">{s.action}</text>
        {s.stats.map(([name, value], i) => (
          <g key={name} transform={`translate(${240 + i * 329} 108)`}>
            <rect width="314" height="112" rx="18" fill={c.panel} stroke={c.line} strokeWidth="2" />
            <text x="22" y="40" fontSize={t.body} fill={c.soft}>{name}</text>
            <text x="22" y="86" fontSize="36" fontWeight="600" fill={c.text}>{value}</text>
          </g>
        ))}
        {/* Main */}
        <rect x="240" y="238" width="644" height="514" rx="18" fill={c.panel} stroke={c.line} strokeWidth="2" />
        <text x="262" y="282" fontSize="23" fontWeight="600" fill={c.text}>{s.mainTitle}</text>
        <g transform="translate(262 316)"><s.Main c={c} /></g>
        {/* List */}
        <rect x="902" y="238" width="310" height="514" rx="18" fill={c.panel} stroke={c.line} strokeWidth="2" />
        <text x="924" y="282" fontSize="23" fontWeight="600" fill={c.text}>{s.side.title}</text>
        {s.side.rows.map(([name, note, state], i) => (
          <g key={name} transform={`translate(924 ${304 + i * 110})`}>
            {i > 0 && <path d="M0 0 H266" stroke={c.line} strokeWidth="2" />}
            <text y="36" fontSize="20" fontWeight="600" fill={c.text}>{name}</text>
            <text y="62" fontSize={t.small} fill={c.soft}>{note}</text>
            <text y="90" fontSize={t.small} fontWeight="600" fill={warnings.includes(state) ? c.warn : c.teal}>{state}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** The mobile app that belongs to the dashboard, 250px wide */
export function Phone({ phone, className = "" }: { phone: IndustrySystem["phone"]; className?: string }) {
  return (
    <div role="img" aria-label={`Example screen of a ${phone.app.toLowerCase()}: ${phone.label}, ${phone.value}`} className={`w-[230px] shrink-0 rounded-[38px] border border-white/25 bg-[#0b1413] p-[9px] lg:w-[250px] ${className}`}>
      <div className="overflow-hidden rounded-[30px] bg-white text-black">
        <div className="flex items-center gap-1.5 px-4 pb-3 pt-5 text-[15px] font-semibold"><ChevronLeft size={18} /> {phone.app}</div>
        <div className="mx-3 rounded-[20px] bg-[#0d7a76] p-4 text-white">
          <p className="text-[13px]">{phone.label}</p>
          <p className="mt-1 text-[24px] font-semibold leading-tight tracking-[-0.02em]">{phone.value}</p>
          <p className="mt-1.5 text-[13px]">{phone.note}</p>
        </div>
        <div className="px-4 pt-2">
          {phone.rows.map(([name, value]) => (
            <p key={name} className="flex justify-between gap-3 border-b border-black/10 py-3 text-[13px] last:border-b-0">
              <span>{name}</span><span className="font-semibold text-[#0b5f5c]">{value}</span>
            </p>
          ))}
        </div>
        <p className="mx-3 mb-3 mt-3 rounded-full bg-[#041111] py-3 text-center text-[14px] font-semibold text-white">{phone.button}</p>
      </div>
    </div>
  );
}
