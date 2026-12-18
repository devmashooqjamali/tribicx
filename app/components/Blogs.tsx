import { posts } from "../lib/posts";
import BlogCard from "./BlogCard";

export default function Blogs() {
  return (
    <section id="blogs" className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
        <h2 className="text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">Our Blogs</h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <BlogCard key={post.slug} post={post} sizes="(min-width: 768px) 33vw, 100vw" />
          ))}
        </div>
      </div>
    </section>
  );
}
