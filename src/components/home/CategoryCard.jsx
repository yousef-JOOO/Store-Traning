import {
  Cpu,
  Smartphone,
  Shirt,
  House,
  Sparkles,
  Dumbbell,
  ShoppingBag,
} from "lucide-react";
import { formatCategoryName } from "../../utils/homeUtils";

const categoryIcons = {
  electronics: Cpu,
  phones: Smartphone,
  fashion: Shirt,
  home: House,
  beauty: Sparkles,
  sports: Dumbbell,
};

export default function CategoryCard({ category, onClick }) {
  const Icon =
    categoryIcons[category.name.toLowerCase()] || ShoppingBag;

  return (
    <button
      type="button"
      onClick={() => onClick?.(category.name)}
      className="group flex w-full cursor-pointer flex-col items-center rounded-xl border border-[#dbe3ee] bg-white px-6 py-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-[#334155] dark:bg-[#222c3b]"
    >
      <div className="mb-4 flex h-15 w-15 items-center justify-center rounded-2xl bg-indigo-50 text-[#4f46e5] transition-colors group-hover:bg-indigo-100 dark:bg-indigo-500/10">
        <Icon size={28} strokeWidth={2.3} />
      </div>

      <h3 className="mb-1 text-lg font-medium text-[#1e293b] dark:text-[#e2e8f0]">
        {formatCategoryName(category.name)}
      </h3>

      <p className="text-sm text-[#94a3b8]">
        {category.count} products
      </p>
    </button>
  );
}