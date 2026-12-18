import type { FormStatus } from "../lib/useFormSubmit";

/** Shared look of the inputs in the contact and meeting forms */
export const fieldClass =
  "w-full rounded-lg border-2 border-transparent bg-[#eef1f2] px-4 text-base text-black outline-none placeholder:text-black/60 focus:border-[#3aa9a6]";

type Props = {
  status: FormStatus;
  label: string;
  /** Leave out when the form shows its success some other way */
  success?: string;
  errorClass?: string;
  successClass?: string;
};

/** Submit button with the result message under it */
export function FormFooter({ status, label, success, successClass = "text-[#0d7a76]", errorClass = "text-red-700" }: Props) {
  return (
    <>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-gradient mt-[18px] h-16 w-full rounded-lg text-base font-medium text-white disabled:opacity-60 lg:h-[84px]"
      >
        {status === "sending" ? "Sending..." : label}
      </button>
      <p aria-live="polite" className={`text-base ${(status === "sent" && success) || status === "error" ? "mt-4" : ""}`}>
        {status === "sent" && success && <span className={successClass}>{success}</span>}
        {status === "error" && (
          <span className={errorClass}>Sorry, your message could not be sent. Please try again later.</span>
        )}
      </p>
    </>
  );
}
