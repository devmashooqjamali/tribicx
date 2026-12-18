const guarantees = [
  {
    title: "High-Quality Practices",
    text: "High-quality practices in software development involve rigorous testing, adherence to standards, and continuous improvement, ensuring reliable, efficient, and robust solutions.",
  },
  {
    title: "Real-estate Software",
    text: "Real estate software streamlines property management, sales and client interactions, significantly enhancing efficiency, organization and overall profitability for real estate professionals.",
  },
  {
    title: "Strategic Partnerships",
    text: "Strategic partnerships in software development drive innovation and growth by combining expertise, resources, and technologies to deliver superior solutions.",
  },
];

export default function Guarantees() {
  return (
    <section className="bg-[#fafafa] text-black">
      <div className="container-x py-16 lg:py-20">
        <h2 className="text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
          Tribicx guarantees
        </h2>
        <p className="mt-5 max-w-[460px] text-base leading-relaxed text-black/80">
          Reliable quality, transparent communication, and results-driven
          solutions — delivered on time, every time.
        </p>

        <ul className="mt-9 grid gap-5 md:grid-cols-3">
          {guarantees.map((item) => (
            <li
              key={item.title}
              className="card-lift rounded-xl border border-black/5 bg-white p-5 shadow-[0_1px_6px_rgba(0,0,0,0.12)] lg:min-h-[293px] lg:py-8"
            >
              <h3 className="text-xl font-medium lg:text-2xl">{item.title}</h3>
              <p className="mt-5 text-base leading-[1.875] text-black/80">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
