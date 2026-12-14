
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Wallet, FileText } from "lucide-react";

import { getCart, clearCart } from "../api/cart.api";
import { placeOrder } from "../api/orders.api";

const egp = (n) =>
  `EGP ${Number(n || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const FIELDS = [
  { name: "fullName", label: "Full Name" },
  { name: "phone", label: "Phone" },
  { name: "country", label: "Country" },
  { name: "city", label: "City" },
  { name: "address", label: "Address", full: true },
  { name: "postalCode", label: "Postal Code" },
];

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    country: "Egypt",
    city: "",
    address: "",
    postalCode: "",
    customerNote: "",
  });

  // Get cart from API
  useEffect(() => {
    getCart()
      .then(({ data }) => setCart(data))
      .catch(() => setCart({ items: [] }))
      .finally(() => setLoading(false));
  }, []);

  const change = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: "", submit: "" }));
  };

  // Validate form and place order
  const handleSubmit = async (e) => {
    e.preventDefault();

    const next = {};

    if (!form.fullName.trim()) {
      next.fullName = "Full name is required";
    } else if (form.fullName.trim().length < 3) {
      next.fullName = "Full name is too short";
    }

    if (!form.phone.trim()) {
      next.phone = "Phone is required";
    } else if (!/^01[0-9]{9}$/.test(form.phone.trim())) {
      next.phone = "Phone must be 11 digits starting with 01";
    }

    if (!form.country.trim()) {
      next.country = "Country is required";
    }

    if (!form.city.trim()) {
      next.city = "City is required";
    }

    if (!form.address.trim()) {
      next.address = "Address is required";
    } else if (form.address.trim().length < 5) {
      next.address = "Address is too short";
    }

    if (
      form.postalCode.trim() &&
      !/^[0-9]{5}$/.test(form.postalCode.trim())
    ) {
      next.postalCode = "Postal code must be 5 digits";
    }

    setErrors(next);

    if (Object.keys(next).length) return;

    setSending(true);

    try {
      const { data } = await placeOrder({
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          country: form.country,
          city: form.city,
          address: form.address,
          postalCode: form.postalCode,
        },
        paymentMethod: "cash",
        customerNote: form.customerNote,
      });

      // Check different possible API response shapes
      const order = data?.data || data?.order || data;
      const id = order?._id || order?.id;

      if (!id) {
        throw new Error("Order response was invalid");
      }

      try {
        await clearCart();
      } catch (error) {
        console.error("Failed to clear cart:", error);
      }

      navigate(`/order-success/${id}`);
    } catch (err) {
      setErrors({
        submit:
          err.response?.data?.message || "Failed to place order",
      });
    } finally {
      setSending(false);
    }
  };

  const items = cart?.items || [];
  const subtotal = Number(cart?.subtotal ?? 0);
  const discount = Number(cart?.discountAmount ?? 0);
  const after = Math.max(0, subtotal - discount);
  const shipping = after >= 1000 || after === 0 ? 0 : 50;
  const tax = Math.round(after * 0.14);
  const total = after + shipping + tax;

  const input = (name) =>
    `w-full px-4 py-2.5 text-sm border rounded-lg bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
      errors[name]
        ? "border-red-400"
        : "border-slate-200 dark:border-gray-700"
    }`;

  if (loading) {
    return (
      <p className="py-20 text-center text-slate-500">
        Loading...
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-gray-100 mb-3">
          Your cart is empty
        </h1>

        <p className="text-slate-500 dark:text-gray-400 mb-6">
          Looks like you haven't added anything to your cart yet.
          Start shopping and find something you love!
        </p>

        <Link
          to="/shop"
          className="inline-block rounded-lg bg-indigo-600 px-6 py-2 font-medium text-white hover:bg-indigo-700"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-gray-100 mb-8">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-gray-800 p-6">
            <h3 className="font-semibold text-slate-800 dark:text-gray-100 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Shipping Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FIELDS.map((f) => (
                <div
                  key={f.name}
                  className={f.full ? "sm:col-span-2" : ""}
                >
                  <label className="text-xs font-medium text-slate-500 dark:text-gray-400 mb-1 block">
                    {f.label}
                  </label>

                  <input
                    name={f.name}
                    value={form[f.name]}
                    onChange={change}
                    className={input(f.name)}
                  />

                  {errors[f.name] && (
                    <p className="text-xs text-red-500 dark:text-red-400 mt-1">
                      {errors[f.name]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-gray-800 p-6">
            <h3 className="font-semibold text-slate-800 dark:text-gray-100 mb-4 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Payment Method
            </h3>

            <div className="p-4 border-2 border-indigo-500 rounded-lg bg-indigo-50 dark:bg-gray-800 flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <Wallet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>

              <div>
                <p className="font-medium text-slate-800 dark:text-gray-100">
                  Cash on Delivery
                </p>

                <p className="text-xs text-slate-500 dark:text-gray-400">
                  Pay when you receive your order
                </p>
              </div>
            </div>
          </div>

          {/* Order Notes */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-gray-800 p-6">
            <h3 className="font-semibold text-slate-800 dark:text-gray-100 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Order Notes (Optional)
            </h3>

            <textarea
              name="customerNote"
              value={form.customerNote}
              onChange={change}
              rows={3}
              placeholder="Any special instructions for your order..."
              className="w-full px-4 py-2.5 text-sm border border-slate-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-100 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-gray-800 p-6 h-fit lg:sticky lg:top-20">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-gray-100 mb-4">
            Order Summary
          </h3>

          <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
            {items.map((it, i) => {
              const name = it.name || it.product?.name || "Product";

              const image =
                it.image ||
                it.product?.imageCover ||
                it.product?.images?.[0] ||
                "https://placehold.co/60x60/e2e8f0/94a3b8?text=Item";

              const price = Number(
                it.price ?? it.product?.price ?? 0
              );

              return (
                <div
                  key={it.product?._id || it._id || i}
                  className="flex items-center gap-3 text-sm"
                >
                  <img
                    src={image}
                    alt={name}
                    className="w-10 h-10 rounded object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="truncate text-slate-700 dark:text-gray-200">
                      {name}
                    </p>

                    <p className="text-slate-400 dark:text-gray-500">
                      x{it.quantity}
                    </p>
                  </div>

                  <span className="font-medium text-slate-700 dark:text-gray-200">
                    {egp(price * it.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Price Details */}
          <div className="border-t border-slate-200 dark:border-gray-800 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600 dark:text-gray-300">
              <span>Subtotal</span>
              <span>{egp(subtotal)}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-green-600 dark:text-green-400">
                <span>Discount</span>
                <span>-{egp(discount)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600 dark:text-gray-300">
              <span>Shipping</span>

              <span
                className={
                  shipping === 0
                    ? "text-green-600 dark:text-green-400"
                    : ""
                }
              >
                {shipping === 0 ? "Free" : egp(shipping)}
              </span>
            </div>

            <div className="flex justify-between text-slate-600 dark:text-gray-300">
              <span>Tax (14%)</span>
              <span>{egp(tax)}</span>
            </div>

            <div className="border-t border-slate-200 dark:border-gray-800 pt-2 flex justify-between font-bold text-slate-800 dark:text-gray-100">
              <span>Total</span>

              <span className="text-indigo-600 dark:text-indigo-400">
                {egp(total)}
              </span>
            </div>
          </div>

          {errors.submit && (
            <p className="text-xs text-red-500 dark:text-red-400 mt-3">
              {errors.submit}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full mt-6 rounded-lg bg-indigo-600 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {sending ? "Placing order..." : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Checkout;
