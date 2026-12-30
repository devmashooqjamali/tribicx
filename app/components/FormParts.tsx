import { TRAP_FIELD, type FormErrors, type FormKind } from "../lib/formRules";
import type { FormStatus } from "../lib/useFormSubmit";

/** Shared look of the contact and meeting forms: a white card on the dark hero */
export const formClass = "rounded-[24px] bg-white p-6 text-black sm:p-8 lg:p-10";

/** Shared look of the inputs */
export const fieldClass =
  "h-14 w-full rounded-lg border border-black/50 bg-white px-4 text-base text-black outline-none transition-colors hover:border-black/70 focus:border-[#0d7a76] focus:ring-2 focus:ring-[#0d7a76]/30 aria-invalid:border-red-700 aria-invalid:focus:ring-red-700/25";

/** Name of an input, and its link to the error message shown under it */
export function inputProps(name: string, errors: FormErrors) {
  const wrong = Boolean(errors[name]);
  return { name, "aria-invalid": wrong || undefined, "aria-describedby": wrong ? `${name}-error` : undefined };
}

/** Which form this is, and the trap for bots. Goes inside each form. */
export function HiddenFields({ kind }: { kind: FormKind }) {
  return (
    <>
      <input type="hidden" name="form" value={kind} />
      <div hidden>
        <label>
          Leave this field empty
          <input name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}

type FieldProps = {
  label: string;
  /** Name of the input inside, used to find its error */
  name: string;
  errors: FormErrors;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** A visible label above its input, and the error message under it */
export function Field({ label, name, errors, optional, className = "", children }: FieldProps) {
  return (
    <div className={className}>
      <label className="block">
        <span className="mb-2 block text-[15px] font-medium">
          {label}
          {optional && <span className="font-normal text-black/65"> (optional)</span>}
        </span>
        {children}
      </label>
      {errors[name] && (
        <p id={`${name}-error`} className="mt-2 text-[15px] leading-snug text-red-700">
          {errors[name]}
        </p>
      )}
    </div>
  );
}

type Props = {
  status: FormStatus;
  label: string;
  /** Why the form could not be sent */
  message: string;
  /** Leave out when the form shows its success some other way */
  success?: string;
};

/** Submit button with the result message under it */
export function FormFooter({ status, label, message, success }: Props) {
  return (
    <>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-gradient mt-6 h-14 w-full rounded-lg text-base font-medium text-white disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : label}
      </button>
      <p aria-live="polite" className={`text-base ${(status === "sent" && success) || status === "error" ? "mt-4" : ""}`}>
        {status === "sent" && success && <span className="text-[#0d7a76]">{success}</span>}
        {status === "error" && <span className="text-red-700">{message}</span>}
      </p>
    </>
  );
}
