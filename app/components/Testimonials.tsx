"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

type VideoTestimonial = {
  name: string;
  // Put files in public/assets/img/testimonials/ and set the paths here.
  poster?: string; // thumbnail image shown before play
  video?: string; // e.g. "/assets/video/client-1.mp4"
};

type Review = {
  name: string;
  role: string;
  text: string;
  avatar?: string;
};

// These thumbnails were exported from Figma with the play button already drawn on them,
// so the card shows no extra play icon on top of a poster.
const videos: VideoTestimonial[] = [
  { name: "Client 1", poster: "/assets/img/testimonials/client-1.webp" },
  { name: "Client 2", poster: "/assets/img/testimonials/client-2.webp" },
  { name: "Client 3", poster: "/assets/img/testimonials/client-3.webp" },
];

const reviewText =
  "Tribicx was brilliant! Their exceptional communication and flexibility made the entire experience seamless .....";

const reviews: Review[] = [
  { name: "Joseph Todd", role: "Founder Nounce.ai", text: reviewText },
  { name: "Joseph Todd", role: "Founder Nounce.ai", text: reviewText },
  { name: "Joseph Todd", role: "Founder Nounce.ai", text: reviewText },
  { name: "Joseph Todd", role: "Founder Nounce.ai", text: reviewText },
];

function VideoCard({ item }: { item: VideoTestimonial }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-[412/380] overflow-hidden rounded-2xl bg-gradient-to-br from-[#d9dde1] to-[#b9c0c6]">
      {playing && item.video ? (
        <video src={item.video} poster={item.poster} controls autoPlay className="h-full w-full object-cover" />
      ) : (
        <>
          {item.poster && (
            <Image
              src={item.poster}
              alt={`${item.name} testimonial`}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          )}
          <button
            type="button"
            onClick={() => setPlaying(true)}
            disabled={!item.video}
            aria-label={`Play ${item.name} testimonial`}
            className={
              item.poster
                ? // Poster already shows a play button: cover the card with an invisible click area
                  "absolute inset-0 cursor-pointer disabled:cursor-default"
                : "absolute left-1/2 top-1/2 flex h-[70px] w-[70px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/60 backdrop-blur-sm transition-transform hover:scale-110 disabled:cursor-default disabled:hover:scale-100"
            }
          >
            {!item.poster && (
              <Play size={28} className="ml-1 fill-black text-black" aria-hidden="true" />
            )}
          </button>
        </>
      )}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const initials = review.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <li className="w-[340px] shrink-0 rounded-2xl border border-black/10 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:w-[435px]">
      <div className="flex items-center gap-3">
        {review.avatar ? (
          <Image src={review.avatar} alt={review.name} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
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
      <p className="mt-6 text-base leading-relaxed text-black/80">{review.text}</p>
    </li>
  );
}

export default function Testimonials() {
  return (
    <section id="about" className="overflow-hidden bg-white text-black">
      <div className="container-x pt-16 lg:pt-20">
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
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {videos.map((item, i) => (
            <VideoCard key={i} item={item} />
          ))}
        </div>
      </div>

      {/* Written reviews: full-width row that scrolls on its own */}
      <div className="marquee-pause mt-10 pb-16 lg:pb-20">
        <ul className="marquee-track marquee-left flex w-max gap-7 py-2">
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </ul>
      </div>
    </section>
  );
}
