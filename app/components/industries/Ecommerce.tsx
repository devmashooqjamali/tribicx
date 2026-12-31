import { h2 } from "../service/styles";
import { Backdrop, backdropPad, h3, wrap } from "./parts";

/* Ecommerce: four kinds of business, each with a drawn screen of its system, then the platform for it. */

const ink = "#071918";
const soft = "#546866";
const teal = "#0d7a76";
const tint = "#d3ebe8";
const line = "#dbe6e4";

/** A bag, drawn inside 60 x 60 */
const Bag = ({ x, y, color }: { x: number; y: number; color: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M18 24 C18 0 42 0 42 24" fill="none" stroke={color} strokeWidth="5" />
    <rect y="18" width="60" height="42" rx="8" fill={color} />
  </g>
);

/** The shop as a customer sees it */
const Storefront = () => (
  <>
    <text x="24" y="42" fontSize="20" fontWeight="600" fill={ink}>New bags</text>
    <rect x="268" y="20" width="88" height="32" rx="16" fill={teal} />
    <text x="312" y="42" fontSize="15" fontWeight="600" fill="#fff" textAnchor="middle">2 in bag</text>
    {([["Leather tote", "$96", "#c98b5e"], ["City bag", "$120", "#4a5f8c"]] as const).map(([name, price, color], i) => (
      <g key={name} transform={`translate(${24 + i * 172} 70)`}>
        <rect width="160" height="126" rx="14" fill="#eef3f3" />
        <Bag x={50} y={34} color={color} />
        <text y="156" fontSize="16" fontWeight="600" fill={ink}>{name}</text>
        <text y="180" fontSize="16" fill={soft}>{price}</text>
      </g>
    ))}
  </>
);

/** A quote for a company account */
const Quote = () => (
  <>
    <text x="24" y="42" fontSize="20" fontWeight="600" fill={ink}>Quote 118</text>
    <text x="356" y="42" fontSize="15" fontWeight="600" fill="#b4530a" textAnchor="end">Needs approval</text>
    {[["Canvas bag, 200 pcs", "$2,400"], ["Gift box, 200 pcs", "$300"], ["Company price", "- $270"]].map(([name, price], i) => (
      <g key={name} transform={`translate(24 ${64 + i * 46})`}>
        <path d="M0 0 H332" stroke={line} strokeWidth="2" />
        <text y="29" fontSize="16" fill={ink}>{name}</text>
        <text x="332" y="29" fontSize="16" fontWeight="600" fill={ink} textAnchor="end">{price}</text>
      </g>
    ))}
    <path d="M24 202 H356" stroke={line} strokeWidth="2" />
    <text x="24" y="246" fontSize="24" fontWeight="600" fill={ink}>$2,430</text>
    <rect x="226" y="220" width="130" height="40" rx="12" fill={teal} />
    <text x="291" y="246" fontSize="16" fontWeight="600" fill="#fff" textAnchor="middle">Approve</text>
  </>
);

/** Sellers with their payouts */
const Sellers = () => (
  <>
    <text x="24" y="42" fontSize="20" fontWeight="600" fill={ink}>Sellers</text>
    <text x="356" y="42" fontSize="15" fill={soft} textAnchor="end">Next payout: Friday</text>
    {([["Seller A", "128 products", "$1,840", "#c98b5e"], ["Seller B", "46 products", "$920", "#4a5f8c"], ["Seller C", "73 products", "$1,310", "#8fd6d1"]] as const).map(([name, note, sum, color], i) => (
      <g key={name} transform={`translate(24 ${64 + i * 70})`}>
        <path d="M0 0 H332" stroke={line} strokeWidth="2" />
        <circle cx="20" cy="36" r="20" fill={color} />
        <text x="54" y="31" fontSize="17" fontWeight="600" fill={ink}>{name}</text>
        <text x="54" y="53" fontSize="15" fill={soft}>{note}</text>
        <text x="332" y="42" fontSize="17" fontWeight="600" fill={teal} textAnchor="end">{sum}</text>
      </g>
    ))}
  </>
);

/** Stock in every place where it is sold */
const Stock = () => (
  <>
    <text x="24" y="42" fontSize="20" fontWeight="600" fill={ink}>Stock</text>
    <text x="356" y="42" fontSize="15" fontWeight="600" fill={teal} textAnchor="end">All channels agree</text>
    {([["Website", 42, 0.7], ["Shop floor", 42, 0.7], ["Marketplace", 42, 0.7], ["Silk scarf", 3, 0.06]] as const).map(([name, count, part], i) => (
      <g key={name} transform={`translate(24 ${66 + i * 51})`}>
        <text y="18" fontSize="16" fontWeight="600" fill={ink}>{name}</text>
        <text x="332" y="18" fontSize="16" fill={i === 3 ? "#b4530a" : soft} textAnchor="end">{i === 3 ? "3 left, reorder" : `${count} pcs`}</text>
        <rect y="28" width="332" height="9" rx="4.5" fill={tint} />
        <rect y="28" width={332 * part} height="9" rx="4.5" fill={i === 3 ? "#b4530a" : teal} />
      </g>
    ))}
  </>
);

const models = [
  { title: "Selling to shoppers", text: "A branded store with quick search, honest stock and a short checkout.", label: "Example store with two bags and a shopping bag button", Screen: Storefront },
  { title: "Selling to companies", text: "Company accounts, agreed prices, bulk orders and approvals before payment.", label: "Example quote for a bulk order that needs approval", Screen: Quote },
  { title: "Running a marketplace", text: "Sellers manage their own products. You keep control of commissions and payouts.", label: "Example list of sellers with payouts", Screen: Sellers },
  { title: "Selling in many places", text: "Website, shop floor and marketplaces share one stock count and one order list.", label: "Example stock levels for each sales channel", Screen: Stock },
];

const platforms = [
  { name: "Shopify", text: "Our choice when you want to launch quickly and run the shop without a technical team." },
  { name: "WooCommerce", text: "Our choice when content and shop belong together and you want more control." },
  { name: "Custom store", text: "Our choice for large catalogs, marketplaces and products that do not fit a template." },
];

export default function Ecommerce() {
  return (
    <>
      <section className="relative isolate bg-[#061a1a] text-white">
        <Backdrop name="industries/ecommerce-retail/workflow" />
        <div className={`${wrap} ${backdropPad}`}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className={h2}>Software that fits the way you sell</h2>
            <p className="max-w-[52ch] text-lg leading-relaxed text-white/80">
              A fashion shop and a wholesaler do not need the same system. We start with who buys from you and how they order.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-5">
            {models.map(({ title, text, label, Screen }) => (
              <li key={title} className="flex flex-col overflow-hidden rounded-[24px] bg-[#0d3331] xl:flex-row">
                <div className="p-7 lg:p-9 xl:flex-1">
                  <h3 className={h3}>{title}</h3>
                  <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-white/80">{text}</p>
                </div>
                <div className="mt-auto px-7 lg:px-9 xl:w-[56%] xl:pl-0 xl:pt-9">
                  <svg viewBox="0 0 380 300" role="img" aria-label={label} className="block w-full rounded-t-[16px] bg-white" fontFamily="inherit"><Screen /></svg>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate bg-[#0b5f5c] text-white">
        <Backdrop name="industries/ecommerce-retail/platforms" shade="bg-[#0b5f5c]/45" />
        <div className={`${wrap} ${backdropPad}`}>
          <h2 className={`max-w-[20ch] ${h2}`}>The right platform for your store</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-16 lg:gap-16">
            {platforms.map((p) => (
              <li key={p.name}>
                <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] lg:text-[36px]">{p.name}</h3>
                <p className="mt-3 max-w-[34ch] text-lg leading-relaxed text-white/95">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
