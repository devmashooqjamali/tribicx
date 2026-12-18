import Image from "next/image";
import Link from "next/link";
import type { Post } from "../lib/posts";

export default function BlogCard({ post, sizes }: { post: Post; sizes: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: "1656 / 1068" }}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <p className="mt-5 text-lg md:text-xl">{post.category}</p>
      <h3 className="mt-3 text-base leading-snug text-black/80 transition-colors group-hover:text-[#0d7a76]">
        {post.title}
      </h3>
    </Link>
  );
}
