import { ShieldCheck } from "lucide-react";
import { h2 } from "../service/styles";
import { Backdrop, backdropPad, h3, wrap } from "./parts";

/* Fintech: one payment, step by step, and what protects it. */

const flow = [
  { step: "Request", happens: "The customer starts a payment", check: "Session, device and limits are checked" },
  { step: "Verify", happens: "The customer confirms who they are", check: "Two-factor sign-in or a biometric check" },
  { step: "Authorise", happens: "The payment provider approves it", check: "Card data never touches your servers" },
  { step: "Record", happens: "The balance updates once", check: "Every change is written to an audit log" },
  { step: "Reconcile", happens: "Your records match the provider's", check: "Differences are flagged for your team" },
];

export default function Fintech() {
  return (
    <section className="relative isolate bg-[#061a1a] text-white">
      <Backdrop name="industries/fintech/workflow" imageClass="object-[50%_45%]" />
      <div className={`${wrap} ${backdropPad}`}>
        <h2 className={`max-w-[20ch] ${h2}`}>How we protect a payment at every step</h2>
        <div className="mt-12 hidden grid-cols-[0.8fr_1.2fr_1.4fr] gap-10 pb-4 text-base text-white/60 md:grid lg:mt-16">
          <span>Step</span><span>What happens</span><span>What protects it</span>
        </div>
        <ol className="mt-10 border-b border-white/15 md:mt-0">
          {flow.map((f) => (
            <li key={f.step} className="grid gap-2 border-t border-white/15 py-6 md:grid-cols-[0.8fr_1.2fr_1.4fr] md:items-center md:gap-10">
              <h3 className={h3}>{f.step}</h3>
              <p className="text-lg text-white/75">{f.happens}</p>
              <p className="flex items-start gap-3 text-lg text-accent">
                <ShieldCheck size={22} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0" /> {f.check}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
