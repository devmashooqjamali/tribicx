import { categories, type Category } from "../lib/projects";

type Props = { active: Category; onChange: (category: Category) => void };

export default function CategoryTabs({ active, onChange }: Props) {
  return (
    <div className="mt-11 flex flex-wrap justify-center gap-3 md:gap-5" role="tablist">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            className={`rounded-lg px-5 py-3 text-base transition-colors md:text-xl ${
              isActive
                ? "btn-gradient font-semibold text-white"
                : "bg-[#eceef0] text-black hover:bg-[#e0e3e6]"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
