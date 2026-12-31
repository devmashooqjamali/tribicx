"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play, Quote } from "lucide-react";

type VideoTestimonial = {
  name: string;
  /** Portrait 9:16 MP4 in public/assets/video/ */
  video: string;
  /** Still from the video, shown until it loads */
  poster: string;
};

type Review = {
  name: string;
  role: string;
  text: string;
  avatar?: string;
};

// Videos are 9:16 portrait. The cards use the same shape, so they fill edge to edge.
// Their intros were trimmed so they open on the client speaking.
const videos: VideoTestimonial[] = [
  { name: "Client 1", video: "/assets/video/client-review-1.mp4?v=3", poster: "/assets/video/client-review-1.jpg?v=3" },
  { name: "Client 2", video: "/assets/video/client-review-2.mp4?v=3", poster: "/assets/video/client-review-2.jpg?v=3" },
];

// `avatar` is the flag of the client's country. Heiston (Turkey) is left out until its own review text arrives: the one received was the same as PawPal's.
const reviews: Review[] = [
  {
    name: "Sunraysia Supplements",
    role: "Australia",
    avatar: "/assets/img/flags/au.svg",
    text: "We’re extremely happy with Tribicx’s work on our website. The team delivered a modern, professional site with great attention to detail and excellent support throughout. We highly recommend Tribicx for quality web design and development. Thank you, Team Tribicx!",
  },
  {
    name: "Global Select",
    role: "Portugal",
    avatar: "/assets/img/flags/pt.svg",
    text: "A comprehensive digital solution designed to simplify business operations, enhance user experience and streamline everyday workflows. Built with secure, scalable and intuitive tools for better performance, helping businesses work smarter, faster and more efficiently.",
  },
  {
    name: "Pet AI Coach",
    role: "Saudi Arabia",
    avatar: "/assets/img/flags/sa.svg",
    text: "Working with Tribicx on our AI pet care app was an excellent experience. Their team transformed our vision into a stunning, high-performing mobile application featuring our AI assistant PewGen. With smooth communication, technical expertise and timely delivery, I highly recommend Tribicx for end-to-end software development.",
  },
  {
    name: "PawPal",
    role: "England",
    avatar: "/assets/img/flags/gb.svg",
    text: "The Tribicx team exceeded all our expectations by building a top-tier website tailored to our exact business needs. Their deep technical expertise and seamless communication resulted in a sleek, fast and easy-to-manage platform that our clients love using.",
  },
  {
    name: "Lunar Solar",
    role: "Paris, France",
    avatar: "/assets/img/flags/fr.svg",
    text: "Tribicx did an excellent job designing our Lunar Solar website. The final result looks professional and perfectly matches our vision. We’re extremely happy with the quality of work and overall experience. Highly recommended!",
  },
  {
    name: "I Have The Power",
    role: "Switzerland",
    avatar: "/assets/img/flags/ch.svg",
    text: "Always available to help, with excellent WordPress knowledge and great communication. Patient with our requests and highly professional throughout the project. Excellent service, and we hope to work with Tribicx again soon.",
  },
  {
    name: "GoRun Fitness",
    role: "Bahrain",
    avatar: "/assets/img/flags/bh.svg",
    text: "Working with Tribicx on our AI fitness app was an exceptional experience from start to finish. Their team took full ownership of both design and development, turning our vision into a visually stunning, reliable and high-performing mobile application. Communication was smooth, every feature was built with great technical expertise and all deadlines were met seamlessly. I highly appreciate their dedication and strongly recommend Tribicx for end-to-end software development services.",
  },
  {
    name: "Mapalu",
    role: "Qatar",
    avatar: "/assets/img/flags/qa.svg",
    text: "We’re extremely happy with the Mapalu Inventory platform. Tribicx did a fantastic job creating a clean, user-friendly and efficient system that has made managing our inventory much easier. Everything feels well organized, fast and reliable. Highly recommended!",
  },
  {
    name: "TradEdge",
    role: "United States",
    avatar: "/assets/img/flags/us.svg",
    text: "Working with Tribicx was a great experience from start to finish. Their team understood our vision and delivered a professional, high-quality solution. Communication was smooth and every detail was handled with care. They demonstrated excellent technical expertise and a strong commitment to quality. I truly appreciate their dedication and would highly recommend Tribicx to any business looking for reliable software development services.",
  },
];

const cardShape =
  "relative aspect-[9/16] w-[72vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-2xl md:w-auto md:max-w-none";

/**
 * Hovering plays a silent preview from the start; leaving stops it and shows
 * the poster again, as before any hover. Clicking plays the full review from
 * the start, with sound and player controls.
 */
const INTRO_MS = 1500;

function VideoCard({ item }: { item: VideoTestimonial }) {
  const [mode, setMode] = useState<"idle" | "preview" | "playing">("idle");
  const videoRef = useRef<HTMLVideoElement>(null);
  const introTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // The brand intro (white screen + logo) shown before the clip, like the original edit
  const [intro, setIntro] = useState(false);

  useEffect(() => () => clearTimeout(introTimer.current), []);

  /** Shows the logo intro, then plays the clip from the very beginning. */
  const start = (muted: boolean) => {
    const v = videoRef.current;
    if (!v) return;
    clearTimeout(introTimer.current);
    v.pause();
    v.currentTime = 0;
    v.muted = muted;
    setIntro(true);
    introTimer.current = setTimeout(() => {
      setIntro(false);
      v.currentTime = 0;
      v.play().catch(() => {});
    }, INTRO_MS);
  };

  const preview = () => {
    if (mode !== "idle") return;
    start(true);
    setMode("preview");
  };

  const stopPreview = () => {
    if (mode !== "preview") return;
    clearTimeout(introTimer.current);
    setIntro(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      // Reloading puts the poster back instead of the paused frame
      v.load();
    }
    setMode("idle");
  };

  const playFull = () => {
    start(false);
    setMode("playing");
  };

  return (
    <div className={`group bg-black ${cardShape}`} onPointerEnter={preview} onPointerLeave={stopPreview}>
      <video
        ref={videoRef}
        src={item.video}
        poster={item.poster}
        preload="metadata"
        playsInline
        loop={mode === "preview"}
        controls={mode === "playing"}
        aria-label={`${item.name} video testimonial`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 grid place-items-center bg-white transition-opacity duration-500 ${
          intro ? "opacity-100" : "opacity-0"
        }`}
      >
        <Image
          src="/assets/img/logo.png"
          alt=""
          width={177}
          height={42}
          className={`h-auto w-[55%] transition-transform duration-700 [filter:invert(1)_hue-rotate(180deg)_brightness(0.65)] ${
            intro ? "scale-100" : "scale-95"
          }`}
        />
      </div>
      {mode !== "playing" && (
        <button
          type="button"
          onClick={playFull}
          aria-label={`Play ${item.name} video testimonial with sound`}
          className="absolute inset-0 grid cursor-pointer place-items-center bg-gradient-to-t from-black/50 via-transparent to-transparent"
        >
          <span className="grid h-[70px] w-[70px] place-items-center rounded-full bg-white/75 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <Play size={28} className="ml-1 fill-black text-black" aria-hidden="true" />
          </span>
          <span className="absolute inset-x-0 bottom-5 text-center text-sm font-medium text-white">
            {mode === "preview" ? "Click to watch with sound" : "Client Review"}
          </span>
        </button>
      )}
    </div>
  );
}

/** Third slot until another client video is ready: an invitation instead of a stock photo. */
function StoryCard() {
  return (
    <div
      className={`flex flex-col justify-between border border-[#0d7a76]/20 p-7 text-white md:p-5 lg:p-7 ${cardShape}`}
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(61,250,252,0.22) 0%, rgba(61,250,252,0) 100%)," +
          "linear-gradient(160deg, #0b3a3a 0%, #061a1a 60%, #041010 100%)",
      }}
    >
      <Quote size={44} className="text-accent md:h-7 md:w-7 lg:h-11 lg:w-11" aria-hidden="true" />
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">More stories soon</p>
        <p className="mt-4 text-2xl font-medium leading-snug md:mt-3 md:text-lg lg:mt-4 lg:text-[28px]">
          Your success story could be the next one here.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-white/70 md:mt-3 md:text-sm lg:mt-4 lg:text-[15px]">
          We are collecting more video reviews from the brands we work with.
        </p>
        <Link
          href="/contact#contact-form"
          className="btn-gradient mt-7 inline-flex items-center gap-2.5 rounded-md px-5 md:mt-4 md:px-4 lg:mt-7 lg:px-5 py-3 text-sm font-medium text-white"
        >
          Start Your Project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

/** Shows four lines of the review. "See more" appears only when the text is longer than that. */
function ReviewCard({ review }: { review: Review }) {
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el || open) return;
    const observer = new ResizeObserver(() => setLong(el.scrollHeight > el.clientHeight + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  const initials = review.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <li className="w-[340px] shrink-0 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:w-[435px]">
      <div className="flex items-center gap-3">
        {review.avatar ? (
          <Image src={review.avatar} loading="eager" alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full border border-black/10 object-cover" />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0d7a76] text-lg font-semibold text-white">
            {initials}
          </span>
        )}
        <div>
          <p className="text-xl font-semibold">{review.name}</p>
          <p className="text-base text-black/70">{review.role}</p>
        </div>
      </div>
      <p ref={textRef} className={`mt-4 min-h-[4lh] text-base leading-relaxed text-black/80 ${open ? "" : "line-clamp-4"}`}>
        {review.text}
      </p>
      <div className="mt-2 h-6">
        {long && (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${open ? "See less" : "See more"} of the ${review.name} review`}
            onClick={() => setOpen(!open)}
            className="cursor-pointer text-base font-semibold leading-6 text-[#0d7a76] hover:underline"
          >
            {open ? "See less" : "See more"}
          </button>
        )}
      </div>
    </li>
  );
}

export default function Testimonials() {
  return (
    <section id="about" className="overflow-hidden bg-white text-black">
      <div className="container-x pt-12 lg:pt-16">
        {/* Heading */}
        <div className="mx-auto max-w-[780px] text-center">
          <p className="text-lg font-bold text-[#0d7a76] md:text-2xl">About Us</p>
          <h2 className="mt-5 text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            Client Video Testimonials
          </h2>
          <p className="mt-6 text-base leading-relaxed text-black/80">
            Hear directly from our satisfied clients as they share their
            experiences, success stories and the journey of working with
            Tribicx Discover how our innovative digital solutions helped them
            overcome challenges achieve their goals and grow their businesses
            with confidence.
          </p>
        </div>

        {/* Video cards */}
        {/* Swipe on phones, three portrait cards side by side from tablets up */}
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-auto md:grid md:max-w-[1040px] md:grid-cols-3 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {/* Video, story card in the middle, video */}
          <VideoCard item={videos[1]} />
          <StoryCard />
          <VideoCard item={videos[0]} />
        </div>
      </div>

      {/* Written reviews: full-width row that scrolls on its own and stops while a review is open */}
      <div className="marquee-pause mt-10 pb-12 lg:pb-16">
        <ul className="marquee-track marquee-left flex w-max items-start gap-7 py-2 [animation-duration:90s]! has-[[aria-expanded=true]]:[animation-play-state:paused]!">
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </ul>
      </div>
    </section>
  );
}
