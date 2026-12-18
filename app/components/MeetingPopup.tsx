"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";

/** Opens as soon as it is rendered. Closes with the X, the Esc key or a click outside the box. */
export default function MeetingPopup({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="meeting-popup-title"
      onCancel={onClose}
      onClick={(event) => {
        // The dialog itself is only hit when the click lands on the dark area around the box
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-40px)] max-w-[442px] rounded-2xl bg-white p-0 text-black backdrop:bg-black/60"
    >
      <div className="relative px-5 pb-[52px] pt-[52px] text-center sm:px-[53px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-5 p-1 text-black/70 transition-colors hover:text-black"
        >
          <X size={22} aria-hidden="true" />
        </button>

        {/* 12-point badge with a check mark */}
        <svg viewBox="0 0 80 80" className="mx-auto size-[78px]" aria-hidden="true">
          <g fill="#0d7a76">
            <rect x="12" y="12" width="56" height="56" rx="3" />
            <rect x="12" y="12" width="56" height="56" rx="3" transform="rotate(30 40 40)" />
            <rect x="12" y="12" width="56" height="56" rx="3" transform="rotate(60 40 40)" />
          </g>
          <path d="M25 41l10 10 20-22" fill="none" stroke="#fff" strokeWidth="6" />
        </svg>

        <h2 id="meeting-popup-title" className="mt-7 text-xl font-semibold">
          Meeting Done Successfully
        </h2>
        <p className="mt-2 text-base text-black/70">Thank you for scheduling with us</p>
        <Link
          href="/"
          className="btn-gradient mt-8 flex h-[60px] items-center justify-center rounded-lg text-base font-medium text-white"
        >
          Back to home
        </Link>
      </div>
    </dialog>
  );
}
