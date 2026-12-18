import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import BlogCard from "../../components/BlogCard";
import CallToAction from "../../components/CallToAction";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ScrollReveal from "../../components/ScrollReveal";
import CheckList from "../../components/project/CheckList";
import { posts, readingMinutes } from "../../lib/posts";

// Nearly everything here depends on the post in the address, so there is no shared shell to show first.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const findPost = async (params: Props["params"]) => {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug);
};

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  return post ? { title: `${post.title} | Tribicx`, description: post.summary } : {};
}

const heading = "text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl";
const sectionId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default async function BlogPostPage({ params }: Props) {
  const post = await findPost(params);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const contents = [...post.sections.map((s) => s.heading), "Key Takeaways"];

  return (
    <>
      <Navbar theme="light" />
      <main className="bg-white text-black">
        {/* Intro */}
        <section className="container-x pb-12 pt-10 lg:pt-20">
          <Link
            href="/#blogs"
            className="rise rise-down inline-flex items-center gap-2 text-base font-medium text-[#0d7a76] hover:underline"
          >
            <ArrowLeft size={18} aria-hidden="true" /> Our Blogs
          </Link>
          <h1 className="rise rise-1 mt-4 max-w-[1080px] text-4xl font-medium leading-[1.15] sm:text-5xl lg:text-[64px]">
            {post.title}
          </h1>
          <p className="rise rise-2 mt-5 max-w-[700px] text-base leading-relaxed text-black/80">{post.summary}</p>
          <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-base">
            <span className="rounded-lg border border-[#0d7a76]/40 px-4 py-2 font-medium">{post.category}</span>
            <span className="inline-flex items-center gap-2 text-black/70">
              <Clock size={18} aria-hidden="true" /> {readingMinutes(post)} min read
            </span>
          </div>
        </section>
        <div className="rise rise-3 relative aspect-[4/3] bg-[#e9ecef] md:aspect-[1440/670]">
          <Image src={post.image} alt="" fill preload sizes="100vw" className="object-cover" />
        </div>

        <ScrollReveal auto>
          {/* Article */}
          <div className="container-x grid gap-12 py-16 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-20 lg:py-20">
            <nav aria-label="In this article" className="self-start lg:sticky lg:top-10">
              <p className="text-xl font-medium text-[#0d7a76]">In this article</p>
              <ul className="mt-5 border-l border-black/15">
                {contents.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${sectionId(item)}`}
                      className="-ml-px block border-l-2 border-transparent py-2 pl-5 text-base text-black/80 transition-colors hover:border-[#0d7a76] hover:text-[#0d7a76]"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <article className="max-w-[860px]">
              {post.sections.map((section) => (
                <section key={section.heading} id={sectionId(section.heading)} className="mb-16 scroll-mt-10">
                  <h2 className={heading}>{section.heading}</h2>
                  {section.paragraphs.map((text) => (
                    <p key={text} className="mt-5 text-base leading-relaxed text-black/80">
                      {text}
                    </p>
                  ))}
                  {section.points && <CheckList items={section.points} className="mt-8" />}
                  {section.quote && (
                    <p className="mt-10 rounded-2xl bg-black px-7 py-9 text-2xl font-medium leading-snug text-white md:px-12 md:py-12 md:text-3xl">
                      {section.quote}
                    </p>
                  )}
                </section>
              ))}

              <section id={sectionId("Key Takeaways")} className="scroll-mt-10 rounded-2xl bg-[#eef6f6] p-7 md:p-12">
                <h2 className={heading}>Key Takeaways</h2>
                <CheckList items={post.takeaways} className="mt-8" />
              </section>
            </article>
          </div>

          {/* More posts */}
          {more.length > 0 && (
            <section className="container-x pb-16 lg:pb-20">
              <h2 className={heading}>More Blogs</h2>
              <div className="mt-8 grid grid-cols-1 gap-5 gap-y-10 md:grid-cols-2">
                {more.map((p) => (
                  <BlogCard key={p.slug} post={p} sizes="(min-width: 768px) 50vw, 100vw" />
                ))}
              </div>
            </section>
          )}

          {/* CallToAction has no top padding of its own */}
          <div className="pt-16 lg:pt-20">
            <CallToAction />
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
