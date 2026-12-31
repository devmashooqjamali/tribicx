"use client";

import { useEffect, useRef, useState } from "react";
import { FileCheck, Upload } from "lucide-react";
import { FILE_ACCEPT, type FormErrors } from "../lib/formRules";
import { inputProps } from "./FormParts";

const size = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/** A box to choose a PDF or Word file. The real input lies over it, so clicking, the keyboard and dropping a file all work. */
export default function FileInput({ name, errors, required }: { name: string; errors: FormErrors; required?: boolean }) {
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const Icon = file ? FileCheck : Upload;

  // The form is emptied after it was sent
  useEffect(() => {
    const form = input.current?.form;
    const clear = () => setFile(null);
    form?.addEventListener("reset", clear);
    return () => form?.removeEventListener("reset", clear);
  }, []);

  return (
        <span
      className={`relative flex min-h-[112px] items-center gap-4 rounded-lg border border-dashed px-5 py-4 transition-colors focus-within:ring-2 focus-within:ring-[#0d7a76]/40 hover:border-[#0d7a76] hover:bg-[#eef6f5] ${
        errors[name] ? "border-red-700" : file ? "border-[#0d7a76] bg-[#eef6f5]" : "border-black/50"
      }`}
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#d6ebe8] text-[#0d7a76]">
        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-base font-medium">{file ? file.name : "Choose a file or drop it here"}</span>
        <span className="mt-0.5 block text-[15px] text-black/65">{file ? `${size(file.size)}. Click to change it.` : "PDF or Word, up to 4 MB"}</span>
      </span>
      <input
        {...inputProps(name, errors)}
        type="file"
        accept={FILE_ACCEPT}
        ref={input}
        required={required}
        onChange={(e) => {
          const chosen = e.target.files?.[0];
          setFile(chosen ? { name: chosen.name, size: chosen.size } : null);
        }}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </span>
  );
}
