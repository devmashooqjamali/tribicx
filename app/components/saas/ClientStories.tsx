import Image from "next/image";

// Placeholder quotes and names: replace them with what your clients really said.
const quote =
  "Tribicx was brilliant! Their exceptional communication and flexibility made the entire experience seamless .....";

const stories = [
  { image: "/assets/img/saas/client-1.webp", title: "Trusted Growth Partner", text: quote, name: "Client Name", role: "Company" },
  { image: "/assets/img/saas/client-2.webp", title: "Trusted Growth Partner", text: quote, name: "Client Name", role: "Company" },
];

export default function ClientStories() {
  return (
    <section className="overflow-hidden bg-white text-black">
      <div className="container-x pt-16 lg:pt-20">
        <h2 className="max-w-[560px] text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
          Hear from our clients about their experience!
        </h2>
      </div>

      {/* The row runs to the right edge of the screen and scrolls sideways */}
      <ul
        tabIndex={0}
        aria-label="Client stories"
        className="container-x mt-9 flex snap-x scroll-px-5 gap-5 overflow-x-auto pb-16 [scrollbar-width:none] md:scroll-px-10 lg:scroll-px-20 lg:pb-20"
      >
        {stories.map((story, i) => (
          <li
            key={i}
            className="flex w-[300px] shrink-0 snap-start flex-col gap-5 rounded-lg bg-[#141414] p-5 text-white md:w-[720px] md:flex-row"
          >
            <div className="relative aspect-[285/347] shrink-0 overflow-hidden rounded-lg md:w-[285px]">
              <Image src={story.image} alt="" fill sizes="285px" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col">
              <p className="text-base text-white/80">Client story</p>
              <h3 className="mt-3 text-2xl font-medium">{story.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-white/80">{story.text}</p>
              <p className="mt-6 text-base font-medium md:mt-auto">
                {story.name}, {story.role}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
