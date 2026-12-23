import type { Metadata } from "next";
import BlogCard from "../components/BlogCard";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import ScrollReveal from "../components/ScrollReveal";
import { posts } from "../lib/posts";

export const metadata: Metadata = {
  title: "Blog | Tribicx",
  description: "Insights on AI, web and app development, design and digital marketing from the Tribicx team.",
};

export default function BlogPage() {
  return (
    <>
      <main>
        <PageHero
          image="/assets/img/about/office.webp"
          tagline="Our Blog"
          title="Insights From Our Team"
          text="Practical articles on AI, web and app development, design and digital growth."
          wide
          shade
        />
        <ScrollReveal auto>
          <section className="bg-white text-black">
            <div className="container-x grid gap-x-6 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:py-20">
              {posts.map((post) => (
                <BlogCard key={post.slug} post={post} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              ))}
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
