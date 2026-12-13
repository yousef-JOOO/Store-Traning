import { ShoppingBag, CreditCard, Truck } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    title: "Browse Products",
    description: "Explore our wide range of premium products",
  },
  {
    icon: CreditCard,
    title: "Add to Cart",
    description: "Select your favorites and add them to your cart",
  },
  {
    icon: Truck,
    title: "Order & Receive",
    description: "Place your order and get it delivered to your doorstep",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#f5f7f9] px-4 py-16 sm:py-20 lg:py-24 dark:bg-[#1c2333]">
      <h2 className="mb-16 text-center text-3xl font-bold text-[#1e293b] md:text-4xl lg:mb-20 dark:text-[#e2e8f0]">
        How It Works
      </h2>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
        {steps.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-[20px] bg-indigo-100 text-[#4f46e5] dark:bg-indigo-500/15">
              <Icon size={36} strokeWidth={2} />
            </div>

            <h3 className="mb-3 text-xl font-semibold text-[#1e293b] md:text-2xl dark:text-[#e2e8f0]">
              {title}
            </h3>

            <p className="max-w-sm text-base leading-relaxed text-[#64748b] md:text-lg dark:text-[#94a3b8]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}