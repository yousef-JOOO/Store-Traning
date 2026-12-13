import CategoryCard from "./CategoryCard";

export default function CategoriesSection({
  categories,
  loading,
  error,
  onRetry,
  onCategoryClick,
}) {
  return (
    <section
      id="home-categories"
      className="scroll-mt-24 px-4 py-16 sm:py-20"
    >
      <div className="mb-12 text-center">
        <h2 className="mb-3 text-3xl font-bold text-[#1e293b] md:text-4xl dark:text-[#e2e8f0]">
          Shop by Category
        </h2>

        <p className="text-lg text-[#64748b] md:text-xl dark:text-[#94a3b8]">
          Browse our wide range of categories
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-48 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/30">
          <p className="mb-4 text-red-600 dark:text-red-400">
            {error}
          </p>

          <button
            type="button"
            onClick={onRetry}
            className="cursor-pointer rounded-lg bg-[#4f46e5] px-6 py-3 font-medium text-white hover:bg-indigo-700"
          >
            Try Again
          </button>
        </div>
      ) : categories.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No categories available at the moment.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              category={category}
              onClick={onCategoryClick}
            />
          ))}
        </div>
      )}
    </section>
  );
}