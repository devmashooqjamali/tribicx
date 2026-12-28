import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BlogCard from "../components/BlogCard";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import ServiceHero from "../components/ServiceHero";
import { posts, readingMinutes } from "../lib/posts";

export const metadata: Metadata = {
  title: "Blog | Tribicx",
  description: "Insights on AI, web and app development, design and digital marketing from the Tribicx team.",
};

export default function BlogPage() {
  const [first, ...rest] = posts;

  return (
    <>
      <main>
        <ServiceHero
          title="Insights From Our Team"
          intro="Practical articles on AI, web and app development, design and digital growth."
          design={{ tone: "light", links: "row" }}
          actions={[]}
        />
        <ScrollReveal auto>
          <section className="bg-white text-black">
            <div className="container-x py-14 lg:py-20">
              {/* The first post, large */}
              <article>
                <Link href={`/blog/${first.slug}`} className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                  <div className="relative aspect-[1656/1068] overflow-hidden rounded-[24px] bg-[#e9ecef] lg:col-span-7">
                    <Image
                      src={first.image}
                      alt=""
                      fill
                      preload
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-base text-black/65">
                      {first.category}, {readingMinutes(first)} min read
                    </p>
                    <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.025em] transition-colors group-hover:text-[#0d7a76] lg:text-[42px]">
                      {first.title}
                    </h2>
                    <p className="mt-5 text-lg leading-relaxed text-black/70">{first.summary}</p>
                    <span className="mt-7 inline-flex items-center gap-2 font-medium text-[#0d7a76]">
                      Read the article
                      <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </article>

              <div className="mt-16 grid gap-x-6 gap-y-12 border-t border-black/12 pt-16 sm:grid-cols-2 lg:mt-20 lg:pt-20">
                {rest.map((post) => (
                  <BlogCard key={post.slug} post={post} sizes="(min-width: 640px) 50vw, 100vw" />
                ))}
              </div>
            </div>
          </section>
          <div className="bg-white">
            <CallToAction />
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
