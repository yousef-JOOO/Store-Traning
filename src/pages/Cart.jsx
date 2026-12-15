
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import {
  applyCoupon,
  getCart,
  removeCartItem,
  removeCoupon,
  updateCartItem,
} from "../api/cart.api";
import { placeOrder } from "../api/orders.api";

const primaryButton =
  "inline-flex min-h-13 items-center justify-center gap-2 rounded-lg bg-[#5145e8] px-5 font-semibold text-white transition hover:bg-[#4337d5] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-65";

const alertError =
  "mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300";

const alertSuccess =
  "mb-5 flex items-start gap-2.5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-300";

const EMPTY_CART = {
  items: [],
  subtotal: 0,
  discountAmount: 0,
  total: 0,
  coupon: null,
};

const formatPrice = (amount) =>
  `EGP ${Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getErrorMessage = (error, fallback) =>
  error.response?.data?.message || error.message || fallback;

function CheckoutDialog({ onClose, onSubmit, submitting, error }) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    country: "Egypt",
    city: "",
    address: "",
    postalCode: "",
    paymentMethod: "cash",
    customerNote: "",
  });

  const updateField = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const {
      fullName,
      phone,
      country,
      city,
      address,
      postalCode,
      paymentMethod,
      customerNote,
    } = form;

    onSubmit({
      shippingAddress: {
        fullName,
        phone,
        country,
        city,
        address,
        postalCode,
      },
      paymentMethod,
      customerNote,
    });
  };

  const fieldClass =
    "min-h-[43px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10 dark:border-slate-600 dark:bg-[#161f30] dark:text-white dark:placeholder:text-slate-500";

  const labelClass =
    "flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600 dark:text-slate-300";

  return (
    <div
      className="fixed inset-0 z-20 grid place-items-center overflow-y-auto bg-slate-900/55 p-4 sm:p-6"
      onMouseDown={onClose}
    >
      <section
        className="my-auto max-h-[calc(100dvh-32px)] w-full max-w-[620px] overflow-y-auto rounded-[17px] border border-slate-200 bg-white p-7 shadow-2xl max-sm:p-[22px_18px] dark:border-slate-700 dark:bg-[#202a3c]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold tracking-[1.4px] text-[#5145e8] dark:text-violet-400">
              ALMOST THERE
            </span>
            <h2
              id="checkout-title"
              className="mt-1 text-[23px] font-bold text-slate-900 dark:text-white"
            >
              Delivery details
            </h2>
          </div>

          <button
            type="button"
            className="grid size-9 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            onClick={onClose}
            aria-label="Close checkout"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mb-5 mt-2 text-sm text-slate-500 dark:text-slate-400">
          Where should we deliver your order?
        </p>

        {error && (
          <div className={alertError} role="alert">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form
          className="grid grid-cols-2 gap-4 max-sm:grid-cols-1"
          onSubmit={handleSubmit}
        >
          <label className={labelClass}>
            Full name
            <input
              className={fieldClass}
              name="fullName"
              autoComplete="name"
              value={form.fullName}
              onChange={updateField}
              required
            />
          </label>

          <label className={labelClass}>
            Phone number
            <input
              className={fieldClass}
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={updateField}
              required
            />
          </label>

          <label className={labelClass}>
            Country
            <input
              className={fieldClass}
              name="country"
              autoComplete="country-name"
              value={form.country}
              onChange={updateField}
              required
            />
          </label>

          <label className={labelClass}>
            City
            <input
              className={fieldClass}
              name="city"
              autoComplete="address-level2"
              value={form.city}
              onChange={updateField}
              required
            />
          </label>

          <label className={`${labelClass} col-span-full`}>
            Street address
            <input
              className={fieldClass}
              name="address"
              autoComplete="street-address"
              value={form.address}
              onChange={updateField}
              required
            />
          </label>

          <label className={labelClass}>
            Postal code <span className="font-normal text-slate-400">(optional)</span>
            <input
              className={fieldClass}
              name="postalCode"
              autoComplete="postal-code"
              value={form.postalCode}
              onChange={updateField}
            />
          </label>

          <label className={labelClass}>
            Payment method
            <select
              className={`${fieldClass} bg-white dark:bg-[#161f30]`}
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={updateField}
            >
              <option value="cash">Cash on delivery</option>
              <option value="stripe">Stripe</option>
              <option value="paypal">PayPal</option>
              <option value="paymob">Paymob</option>
            </select>
          </label>

          <label className={`${labelClass} col-span-full`}>
            Delivery note <span className="font-normal text-slate-400">(optional)</span>
            <textarea
              className={`${fieldClass} min-h-[70px] resize-y`}
              name="customerNote"
              rows="2"
              value={form.customerNote}
              onChange={updateField}
            />
          </label>

          <button
            type="submit"
            className={`${primaryButton} col-span-full mt-1`}
            disabled={submitting}
          >
            {submitting && (
              <LoaderCircle className="animate-spin" size={19} />
            )}
            {submitting ? "Placing order..." : "Place order"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default function Cart() {
  const [cart, setCart] = useState(EMPTY_CART);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const loadCart = async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      setLoadError("");

      const response = await getCart();
      const data = response.data;

      if (!data || !Array.isArray(data.items)) {
        throw new Error("The server returned an invalid cart.");
      }

      setCart({ ...EMPTY_CART, ...data });
      return true;
    } catch (error) {
      setLoadError(
        getErrorMessage(error, "Unable to load your cart.")
      );
      return false;
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const fetchCart = async () => {
      try {
        const response = await getCart();

        if (!response.data || !Array.isArray(response.data.items)) {
          throw new Error("The server returned an invalid cart.");
        }

        if (active) {
          setCart({ ...EMPTY_CART, ...response.data });
        }
      } catch (error) {
        if (active) {
          setLoadError(
            getErrorMessage(error, "Unable to load your cart.")
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchCart();

    return () => {
      active = false;
    };
  }, []);

  const items = Array.isArray(cart.items) ? cart.items : [];

  const itemCount = items.reduce(
    (count, item) => count + Number(item.quantity || 0),
    0
  );

  const subtotal = Number(cart.subtotal || 0);
  const discount = Number(cart.discountAmount || 0);
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.14;
  const shipping = subtotal > 1000 ? 0 : null;
  const total = taxableAmount + tax + (shipping || 0);

  const isEmpty = !loading && !loadError && items.length === 0;

  const productRows = items.map((item) => {
    const product =
      item.product && typeof item.product === "object"
        ? item.product
        : {};

    const productId =
      typeof item.product === "string"
        ? item.product
        : product._id;

    const image =
      item.image ||
      product.image ||
      product.images?.[0]?.url ||
      product.images?.[0] ||
      "";

    return {
      ...item,
      productId,
      name: item.name || product.name || "Product",
      image,
    };
  });

  const runCartAction = async (action, successMessage = "") => {
    try {
      setBusy(true);
      setActionError("");
      setNotice("");

      await action();

      const refreshed = await loadCart();

      if (successMessage && refreshed) {
        setNotice(successMessage);
      }

      return true;
    } catch (error) {
      setActionError(
        getErrorMessage(error, "Unable to update your cart.")
      );
      return false;
    } finally {
      setBusy(false);
    }
  };

  const changeQuantity = (productId, quantity) =>
    runCartAction(() =>
      updateCartItem({ productId, quantity })
    );

  const handleRemove = (productId) =>
    runCartAction(
      () => removeCartItem(productId),
      "Item removed from your cart."
    );

  const handleApplyCoupon = (event) => {
    event.preventDefault();

    if (!couponCode.trim()) return;

    runCartAction(
      () => applyCoupon({ code: couponCode.trim() }),
      "Coupon applied successfully."
    ).then((succeeded) => {
      if (succeeded) setCouponCode("");
    });
  };

  const handleRemoveCoupon = () =>
    runCartAction(
      () => removeCoupon(),
      "Coupon removed."
    );

  const handlePlaceOrder = async (orderData) => {
    try {
      setPlacingOrder(true);
      setCheckoutError("");

      const response = await placeOrder(orderData);
      const order = response.data?.order;

      if (!order) {
        throw new Error(
          "The server did not return the order confirmation."
        );
      }

      setCart(EMPTY_CART);
      setCheckoutOpen(false);

      setNotice(
        `Order placed successfully${order._id ? ` — ${order._id}` : ""}.`
      );
    } catch (error) {
      setCheckoutError(
        getErrorMessage(error, "Unable to place your order.")
      );
    } finally {
      setPlacingOrder(false);
    }
  };
  const Navigate = useNavigate();
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#161c2c] dark:text-white">

      <main className="mx-auto w-[min(100%-48px,1360px)] py-9 max-md:w-[calc(100%-32px)] max-sm:pt-7">
        <h1 className="mb-8 text-[clamp(26px,3vw,32px)] font-bold tracking-[-0.6px] text-[#13243e] max-sm:mb-[22px] max-sm:text-[27px] dark:text-white">
          Shopping Cart
        </h1>

        {notice && (
          <div className={alertSuccess} role="status">
            <CheckCircle2 size={18} className="shrink-0" />
            <span className="break-words">{notice}</span>
          </div>
        )}

        {actionError && (
          <div className={alertError} role="alert">
            <AlertCircle size={18} className="shrink-0" />
            <span className="break-words">{actionError}</span>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-[330px] flex-col items-center justify-center p-8 text-center text-slate-400">
            <LoaderCircle className="animate-spin" size={34} />
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Loading your cart...
            </p>
          </div>
        ) : loadError ? (
          <div className="flex min-h-[330px] flex-col items-center justify-center p-8 text-center text-slate-400">
            <AlertCircle size={34} />
            <h2 className="mt-4 text-[21px] font-bold text-slate-800 dark:text-white">
              We couldn’t load your cart
            </h2>
            <p className="mt-3 max-w-[500px] text-sm leading-6 text-slate-500 dark:text-slate-400">
              {loadError}
            </p>
            <button
              type="button"
              className={`${primaryButton} mt-6 min-w-[150px]`}
              onClick={() => loadCart(true)}
            >
              Try again
            </button>
            <Link to="/login" className="mt-3 text-sm text-[#5145e8] dark:text-violet-400">
              Sign in
            </Link>
          </div>
        ) : isEmpty ? (
          <div className="flex min-h-[390px] flex-col items-center justify-center rounded-[15px] border border-slate-200 bg-white p-8 text-center dark:border-slate-700 dark:bg-[#202a3c]">
            <div className="grid size-[70px] place-items-center rounded-full bg-[#f0efff] text-[#5145e8] dark:bg-violet-950/50 dark:text-violet-300">
              <ShoppingBag size={34} />
            </div>
            <h2 className="mt-5 text-[21px] font-bold text-slate-800 dark:text-white">
              Your cart is empty
            </h2>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Looks like you haven’t added anything to your cart yet.
            </p>
            <Link
              to="/shop"
              className={`${primaryButton} mt-6 min-w-[150px]`}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex gap-4 flex-col md:flex-row">
            <div className="min-w-0 w-full md:w-[65%] gap-4">
              <section aria-label="Cart items">
                {productRows.map((item) => (
                  <article
                    className="relative grid min-h-[174px] mb-5 grid-cols-[100px_minmax(0,1fr)_auto_28px] items-center gap-5 rounded-[15px] border border-slate-200 bg-white p-[26px] max-lg:grid-cols-[85px_minmax(0,1fr)_auto_24px] max-lg:gap-4 max-md:p-5 max-sm:min-h-0 max-sm:grid-cols-[76px_minmax(0,1fr)_28px] max-sm:gap-[13px] max-sm:p-4 dark:border-slate-700 dark:bg-[#202a3c]"
                    key={item.productId}
                  >
                    {item.image ? (
                      <img
                        className="size-[100px] rounded-[10px] bg-slate-100 object-cover max-lg:size-[85px] max-sm:row-span-2 max-sm:size-[76px] dark:bg-[#161f30]"
                        src={item.image}
                        alt={item.name}
                      />
                    ) : (
                      <div className="grid size-[100px] place-items-center rounded-[10px] bg-slate-100 text-slate-400 max-lg:size-[85px] max-sm:row-span-2 max-sm:size-[76px] dark:bg-[#161f30] dark:text-slate-500">
                        <ShoppingBag size={27} />
                      </div>
                    )}

                    <div className="min-w-0 self-center">
                      <h2 className="mb-2 break-words text-[17px] font-medium text-slate-900 max-sm:text-[15px] dark:text-white">
                        {item.name}
                      </h2>

                      <strong className="mb-2.5 block text-[15px] font-bold text-[#5044e8] max-sm:text-sm dark:text-violet-400">
                        {formatPrice(item.price)}
                      </strong>

                      <div
                        className="inline-flex h-[34px] items-center gap-[18px] max-sm:gap-3"
                        aria-label={`Quantity for ${item.name}`}
                      >
                        <button
                          type="button"
                          className="flex justify-center items-center size-[34px] place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-600 dark:bg-[#161f30] dark:text-slate-300"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() =>
                            changeQuantity(
                              item.productId,
                              Math.max(1, Number(item.quantity) - 1)
                            )
                          }
                          disabled={
                            busy || Number(item.quantity) <= 1
                          }
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-4 text-center text-sm">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          className="flex justify-center items-center size-[34px] place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-600 dark:bg-[#161f30] dark:text-slate-300"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() =>
                            changeQuantity(
                              item.productId,
                              Number(item.quantity) + 1
                            )
                          }
                          disabled={
                            busy || Number(item.quantity) >= 100
                          }
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    <strong className="self-end pb-1 whitespace-nowrap text-[15px] text-slate-900 max-sm:col-start-2 max-sm:self-center max-sm:p-0 max-sm:text-sm dark:text-white">
                      {formatPrice(
                        Number(item.price) * Number(item.quantity)
                      )}
                    </strong>

                    <button
                      type="button"
                      className="grid place-items-center border-0 bg-transparent text-slate-400 hover:text-red-600 disabled:cursor-wait disabled:opacity-50 max-sm:col-start-3 max-sm:row-start-1 max-sm:self-start max-sm:p-0.5 dark:text-slate-500"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => handleRemove(item.productId)}
                      disabled={busy}
                    >
                      <Trash2 size={18} />
                    </button>
                  </article>
                ))}
              </section>

              <section className="mt-6 w-full rounded-[15px] border border-slate-200 bg-white p-[25px_26px] max-md:p-5 max-sm:px-[17px] max-sm:py-5 dark:border-slate-700 dark:bg-[#202a3c]">
                <h2 className="mb-4 flex items-center gap-2.5 text-base font-semibold text-slate-800 dark:text-white">
                  <Tag size={19} />
                  Coupon Code
                </h2>

                <form
                  className="flex gap-2.5 max-sm:flex-col"
                  onSubmit={handleApplyCoupon}
                >
                  <input
                    className="min-h-[45px] w-full min-w-0 rounded-lg border border-slate-200 bg-white px-4 text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10 max-sm:px-3 max-sm:text-sm dark:border-slate-600 dark:bg-[#161f30] dark:text-white dark:placeholder:text-slate-500"
                    type="text"
                    value={couponCode}
                    onChange={(event) =>
                      setCouponCode(event.target.value)
                    }
                    placeholder="Enter coupon code"
                    aria-label="Coupon code"
                    disabled={busy}
                  />

                  <button
                    type="submit"
                    className="min-h-[45px] min-w-[90px] shrink-0 rounded-lg border border-[#5145e8] bg-white px-[18px] font-semibold text-[#5145e8] hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-55 max-sm:w-full dark:border-violet-400 dark:bg-[#202a3c] dark:text-violet-300 dark:hover:bg-violet-950/40"
                    disabled={busy || !couponCode.trim()}
                  >
                    {busy ? "Applying..." : "Apply"}
                  </button>
                </form>

                {cart.coupon && (
                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-green-700 dark:text-green-400">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      {cart.coupon} applied
                    </span>

                    <button
                      className="border-0 bg-transparent text-[#6252d9] disabled:opacity-50 dark:text-violet-400"
                      type="button"
                      onClick={handleRemoveCoupon}
                      disabled={busy}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </section>

              <Link
                to="/shop"
                className="mt-[22px] inline-flex items-center gap-2 text-[15px] text-[#5044e8] no-underline dark:text-violet-400"
              >
                <ArrowLeft size={17} />
                Continue Shopping
              </Link>
            </div>

            <aside className="w-full md:w-[35%] h-fit rounded-[15px] border border-slate-200 bg-white p-[29px_27px_26px] max-md:p-6 max-sm:p-5 dark:border-slate-700 dark:bg-[#202a3c]">
              <h2 className="mb-[23px] text-xl font-semibold text-slate-900 dark:text-white">
                Order Summary
              </h2>

              <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
                <span>Subtotal</span>
                <span className="text-right text-slate-700 dark:text-slate-200">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {discount > 0 && (
                <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
                  <span>
                    Discount{cart.coupon ? ` (${cart.coupon})` : ""}
                  </span>
                  <span className="text-right text-green-700 dark:text-green-400">
                    −{formatPrice(discount)}
                  </span>
                </div>
              )}

              <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
                <span>Shipping</span>
                <span
                  className={
                    shipping === 0
                      ? "text-right text-green-600 dark:text-green-400"
                      : "text-right text-slate-700 dark:text-slate-200"
                  }
                >
                  {shipping === 0 ? "Free" : "Calculated at checkout"}
                </span>
              </div>

              <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600 dark:text-slate-300">
                <span>Tax (14%)</span>
                <span className="text-right text-slate-700 dark:text-slate-200">
                  {formatPrice(tax)}
                </span>
              </div>

              <div className="mt-1 flex justify-between gap-4 border-t border-slate-200 pt-4 text-[15px] font-bold text-slate-900 dark:border-slate-700 dark:text-white">
                <strong>
                  {shipping === null
                    ? "Total before shipping"
                    : "Total"}
                </strong>
                <strong className="text-[#5044e8] dark:text-violet-400">
                  {formatPrice(total)}
                </strong>
              </div>

              <button
                type="button"
                className={`${primaryButton} mt-[27px] w-full text-base`}
                onClick={() => Navigate("/checkout")}
                disabled={busy || placingOrder}
              >
                Proceed to Checkout
              </button>
              <Link
                to="/shop"
                className="mt-4 block text-center text-sm text-[#5044e8] no-underline dark:text-violet-400"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </main>

      {checkoutOpen && (
        <CheckoutDialog
          onClose={() => {
            if (!placingOrder) setCheckoutOpen(false);
          }}
          onSubmit={handlePlaceOrder}
          submitting={placingOrder}
          error={checkoutError}
        />
      )}
    </div>
  );
}
