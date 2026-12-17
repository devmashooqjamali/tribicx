import Image from "next/image";
import Link from "next/link";

type Post = {
  category: string;
  title: string;
  image: string;
  href: string;
};

const posts: Post[] = [
  {
    category: "Artificial Intelligence",
    title: "Which AI Development Company Should You Choose in 2026?",
    image: "/assets/img/blog/blog-1.png",
    href: "#",
  },
  {
    category: "Artificial Intelligence",
    title: "Building for Scale: The Tech Behind Top Grossing Mobile Games",
    image: "/assets/img/blog/blog-2.png",
    href: "#",
  },
  {
    category: "Artificial Intelligence",
    title: "Which Custom App Development Company is Best for Startups in 2026?",
    image: "/assets/img/blog/blog-3.png",
    href: "#",
  },
];

export default function Blogs() {
  return (
    <section id="blogs" className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
        <h2 className="text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">Our Blogs</h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.title} href={post.href} className="group block">
              <div
                className="relative overflow-hidden rounded-lg"
                style={{ aspectRatio: "1656 / 1068" }}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-lg md:text-xl">{post.category}</p>
              <h3 className="mt-3 text-base leading-snug text-black/80 transition-colors group-hover:text-[#0d7a76]">
                {post.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
