/*
  Drawn tablets that show what we build for an industry: example screens, not a client's product.
  Each screen is one SVG, so it stays sharp and keeps its layout at every size.
*/

const jobs = [
  { id: "TX-2041", place: "Harbour Road 12", state: "On the way", tone: "#3dfafc" },
  { id: "TX-2042", place: "Mill Street 4", state: "Next stop", tone: "#8fd6d1" },
  { id: "TX-2043", place: "Station Square 9", state: "Planned", tone: "#6f8a88" },
  { id: "TX-2044", place: "Garden Avenue 31", state: "Planned", tone: "#6f8a88" },
];

const stops = [[520, 660], [700, 520], [820, 330], [1080, 180]];

/** Dispatch screen: today's jobs beside a map with the route of a van */
export function RouteTablet({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-[4.5%/6.5%] border border-white/15 bg-[#0b1413] p-[1.6%] ${className}`}>
      <svg viewBox="0 0 1200 800" role="img" aria-label="Example dispatch screen with a list of deliveries and a route on a map" className="block w-full rounded-[3%/4.5%]" fontFamily="inherit">
        <rect width="1200" height="800" fill="#0a1c1b" />
        {/* Map */}
        <g stroke="#17403d" strokeWidth="9" fill="none">
          {[90, 220, 330, 450, 580, 700].map((y) => <path key={y} d={`M400 ${y} L1200 ${y - 60}`} />)}
          {[470, 590, 720, 850, 980, 1110].map((x) => <path key={x} d={`M${x} 0 L${x + 50} 800`} />)}
        </g>
        <path d="M400 250 C620 330 760 90 1200 60 V0 H400Z" fill="#0f3a3c" />
        <path d="M900 800 C930 640 1060 560 1200 540 V800Z" fill="#10302a" />
        <g fill="#122b29">
          <rect x="612" y="360" width="90" height="62" rx="6" /><rect x="1010" y="330" width="80" height="70" rx="6" /><rect x="744" y="600" width="92" height="66" rx="6" /><rect x="498" y="480" width="70" height="60" rx="6" />
        </g>
        {/* Route */}
        <path d="M520 660 L612 652 L600 530 L700 520 L735 508 L722 340 L820 330 L978 312 L966 192 L1080 180" fill="none" stroke="#3dfafc" strokeWidth="26" strokeOpacity="0.18" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M520 660 L612 652 L600 530 L700 520 L735 508 L722 340 L820 330 L978 312 L966 192 L1080 180" fill="none" stroke="#3dfafc" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
        {stops.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i === 3 ? 17 : 13} fill={i === 3 ? "#3dfafc" : "#0a1c1b"} stroke="#3dfafc" strokeWidth="6" />)}
        <circle cx="722" cy="420" r="30" fill="#fff" />
        <path d="M722 404 l12 28 l-12 -7 l-12 7z" fill="#0d7a76" />
        <g>
          <rect x="768" y="392" width="230" height="84" rx="16" fill="#fff" />
          <text x="790" y="426" fontSize="20" fill="#4d5f5d">Arrives in</text>
          <text x="790" y="458" fontSize="28" fontWeight="600" fill="#041111">14 minutes</text>
        </g>
        {/* Jobs */}
        <rect width="400" height="800" fill="#071312" />
        <text x="36" y="66" fontSize="32" fontWeight="600" fill="#fff">Deliveries today</text>
        <rect x="36" y="94" width="328" height="50" rx="12" fill="#12302e" />
        <text x="58" y="127" fontSize="20" fill="#9fb8b6">Search a job or a driver</text>
        {jobs.map((j, i) => (
          <g key={j.id} transform={`translate(36 ${170 + i * 144})`}>
            <rect width="328" height="126" rx="18" fill={i === 0 ? "#0d4a47" : "#0e2423"} />
            <text x="22" y="40" fontSize="19" fill="#a9c4c2">{j.id}</text>
            <text x="22" y="70" fontSize="24" fontWeight="600" fill="#fff">{j.place}</text>
            <circle cx="29" cy="97" r="6" fill={j.tone} />
            <text x="46" y="104" fontSize="19" fill={j.tone}>{j.state}</text>
          </g>
        ))}
        <rect x="36" y="746" width="328" height="6" rx="3" fill="#12302e" /><rect x="36" y="746" width="150" height="6" rx="3" fill="#3dfafc" />
      </svg>
    </div>
  );
}

const rooms = ["Sea view 101", "Sea view 102", "Garden 201", "Garden 202", "Suite 301"];
/** Row, first day, nights, guest, colour */
const stays: [number, number, number, string, string, string][] = [
  [0, 0, 3, "Direct booking", "#0d7a76", "#fff"],
  [0, 4, 2, "Paid", "#8fd6d1", "#041111"],
  [1, 2, 4, "Travel agency", "#041111", "#fff"],
  [2, 1, 2, "Paid", "#8fd6d1", "#041111"],
  [2, 4, 3, "Direct booking", "#0d7a76", "#fff"],
  [3, 0, 4, "Tour group", "#041111", "#fff"],
  [4, 3, 3, "Direct booking", "#0d7a76", "#fff"],
];

/** Booking calendar: one row per room, one bar per stay */
export function BookingTablet({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-[4.5%/6.5%] border border-white/20 bg-[#0b1413] p-[1.6%] ${className}`}>
      <svg viewBox="0 0 1200 800" role="img" aria-label="Example booking calendar with rooms and stays" className="block w-full rounded-[3%/4.5%]" fontFamily="inherit">
        <rect width="1200" height="800" fill="#fff" />
        <text x="44" y="82" fontSize="38" fontWeight="600" fill="#041111">Bookings</text>
        <rect x="962" y="40" width="194" height="60" rx="14" fill="#0d7a76" />
        <text x="1059" y="79" fontSize="23" fontWeight="600" fill="#fff" textAnchor="middle">New booking</text>
        <rect y="130" width="1200" height="70" fill="#f4f8f8" />
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => <text key={d} x={308 + i * 128} y="174" fontSize="24" fill="#4d5f5d" textAnchor="middle">{d}</text>)}
        {rooms.map((r, i) => (
          <g key={r}>
            <path d={`M0 ${320 + i * 120} H1200`} stroke="#dfe8e7" strokeWidth="2" />
            <text x="44" y={269 + i * 120} fontSize="24" fontWeight="600" fill="#041111">{r}</text>
          </g>
        ))}
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${244 + i * 128} 130 V800`} stroke="#dfe8e7" strokeWidth="2" />)}
        {stays.map(([row, day, nights, name, bg, fg]) => (
          <g key={`${row}-${day}`}>
            <rect x={250 + day * 128} y={222 + row * 120} width={nights * 128 - 12} height="76" rx="16" fill={bg} />
            <text x={274 + day * 128} y={268 + row * 120} fontSize="23" fontWeight="600" fill={fg}>{name}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
