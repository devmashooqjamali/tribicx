import type { FormStatus } from "../lib/useFormSubmit";

/** Shared look of the contact and meeting forms: a white card on the dark hero */
export const formClass = "rounded-[24px] bg-white p-6 text-black sm:p-8 lg:p-10";

/** Shared look of the inputs */
export const fieldClass =
  "h-14 w-full rounded-lg border border-black/50 bg-white px-4 text-base text-black outline-none transition-colors hover:border-black/70 focus:border-[#0d7a76] focus:ring-2 focus:ring-[#0d7a76]/30";

type FieldProps = { label: string; optional?: boolean; className?: string; children: React.ReactNode };

/** A visible label above its input */
export function Field({ label, optional, className = "", children }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-[15px] font-medium">
        {label}
        {optional && <span className="font-normal text-black/65"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

type Props = {
  status: FormStatus;
  label: string;
  /** Leave out when the form shows its success some other way */
  success?: string;
};

/** Submit button with the result message under it */
export function FormFooter({ status, label, success }: Props) {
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
        {status === "error" && (
          <span className="text-red-700">Sorry, your message could not be sent. Please try again later.</span>
        )}
      </p>
    </>
  );
}
