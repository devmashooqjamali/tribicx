import { h2 } from "../service/styles";
import { Backdrop, backdropPad, wrap } from "./parts";

/* Real estate: the CRM as a board of leads. */

const board = [
  { stage: "New enquiry", auto: "The lead is saved and given to an agent", card: "Asks about a two-bedroom flat" },
  { stage: "Viewing booked", auto: "Calendar invite and reminder are sent", card: "Saturday, 11:00" },
  { stage: "Offer made", auto: "The seller and the manager are notified", card: "Waiting for an answer" },
  { stage: "Completed", auto: "Documents are filed and a review is requested", card: "Keys handed over" },
];

export default function RealEstate() {
  return (
    <section className="relative isolate bg-[#061a1a] text-white">
      <Backdrop name="industries/real-estate/leads" imageClass="object-[50%_60%]" />
      <div className={`${wrap} ${backdropPad}`}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className={h2}>No lead gets lost along the way</h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-white/80">
            We build the CRM around the way your agency sells. It moves each enquiry forward and takes care of the small jobs in between.
          </p>
        </div>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {board.map((b, i) => (
            <li key={b.stage} className="flex flex-col rounded-[22px] bg-[#d9e3df] text-black p-4">
              <h3 className="px-3 pb-5 pt-3 text-xl font-semibold leading-tight">{b.stage}</h3>
              <div aria-hidden="true" className="rounded-2xl bg-white p-5 shadow-[0_14px_30px_-22px_rgba(6,26,26,0.6)]">
                <span className="block h-1.5 rounded-full bg-black/10"><span className="block h-full rounded-full bg-[#0d7a76]" style={{ width: `${(i + 1) * 25}%` }} /></span>
                <span className="mt-4 block text-base font-medium leading-snug">{b.card}</span>
              </div>
              <p className="px-3 pb-3 pt-5 text-base leading-relaxed text-black/75"><span className="font-semibold text-[#0b5f5c]">Automatic: </span>{b.auto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
