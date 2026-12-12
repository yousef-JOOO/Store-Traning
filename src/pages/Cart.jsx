import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
  "mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800";

const alertSuccess =
  "mb-5 flex items-start gap-2.5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800";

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

function CartHeader({ itemCount }) {
  return (
    <header className="min-h-[82px] border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-[82px] w-[min(100%-48px,1360px)] items-center justify-between gap-6 max-sm:min-h-[70px] max-sm:w-[calc(100%-32px)]">
        <Link className="inline-flex items-center gap-2 text-[#132340] no-underline" to="/cart" aria-label="Koda Store cart">
          <span className="grid size-10 skew-[-5deg] place-items-center rounded-[9px_3px_9px_3px] border-2 border-[#0da6bd] text-[30px] leading-none font-extrabold text-[#16446c] max-sm:size-[35px] max-sm:text-[26px]">K</span>
          <span className="flex flex-col gap-px">
            <strong className="text-[17px] leading-none font-extrabold tracking-[-0.5px] max-sm:text-sm">KODA STORE</strong>
            <small className="text-[8px] font-extrabold tracking-[1.15px] max-sm:text-[7px]">ONLINE STORE</small>
          </span>
        </Link>

        <nav className="flex items-center gap-8 rounded-full border border-slate-200 bg-slate-50/70 px-7 py-3.5 shadow-sm max-sm:hidden" aria-label="Main navigation">
          <Link className="whitespace-nowrap text-[15px] font-medium text-slate-600 no-underline hover:text-[#5044e8]" to="/profile">Home</Link>
          <Link className="whitespace-nowrap text-[15px] font-medium text-[#5044e8] no-underline" to="/cart" aria-current="page">Shop</Link>
          <Link className="whitespace-nowrap text-[15px] font-medium text-slate-600 no-underline hover:text-[#5044e8]" to="/profile">My Account</Link>
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" className="grid size-[42px] place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm max-sm:hidden" aria-label="Search">
            <Search size={19} />
          </button>
          <Link
            to="/cart"
            className="relative grid size-[42px] place-items-center rounded-full border border-slate-200 bg-white text-slate-600 no-underline shadow-sm max-sm:size-[38px]"
            aria-label={`Cart, ${itemCount} items`}
          >
            <ShoppingCart size={19} />
            {itemCount > 0 && <span className="absolute -top-1 -right-1 grid min-w-5 h-5 place-items-center rounded-full bg-[#5145e8] px-1 text-[11px] font-bold text-white">{itemCount}</span>}
          </Link>
          <Link to="/profile" className="inline-flex h-[42px] min-w-10 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 no-underline shadow-sm max-sm:size-[38px] max-sm:px-2">
            <UserRound size={18} />
            <span className="max-sm:hidden">Customer</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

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
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { fullName, phone, country, city, address, postalCode, paymentMethod, customerNote } = form;
    onSubmit({
      shippingAddress: { fullName, phone, country, city, address, postalCode },
      paymentMethod,
      customerNote,
    });
  };

  return (
    <div className="fixed inset-0 z-20 grid overflow-auto place-items-center bg-slate-900/55 p-6" onMouseDown={onClose}>
      <section
        className="max-h-[calc(100vh-48px)] w-full max-w-[620px] overflow-y-auto rounded-[17px] border border-slate-200 bg-white p-7 shadow-2xl max-sm:p-[22px_18px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold tracking-[1.4px] text-[#5145e8]">ALMOST THERE</span>
            <h2 id="checkout-title" className="mt-1 text-[23px] font-bold text-slate-900">Delivery details</h2>
          </div>
          <button type="button" className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100" onClick={onClose} aria-label="Close checkout">
            <X size={20} />
          </button>
        </div>
        <p className="mb-5 mt-2 text-sm text-slate-500">Where should we deliver your order?</p>

        {error && (
          <div className={alertError} role="alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form className="grid grid-cols-2 gap-4 max-sm:grid-cols-1" onSubmit={handleSubmit}>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600">
            Full name
            <input className="min-h-[43px] w-full rounded-lg border border-slate-200 px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="fullName" autoComplete="name" value={form.fullName} onChange={updateField} required />
          </label>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600">
            Phone number
            <input className="min-h-[43px] w-full rounded-lg border border-slate-200 px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={updateField} required />
          </label>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600">
            Country
            <input className="min-h-[43px] w-full rounded-lg border border-slate-200 px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="country" autoComplete="country-name" value={form.country} onChange={updateField} required />
          </label>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600">
            City
            <input className="min-h-[43px] w-full rounded-lg border border-slate-200 px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="city" autoComplete="address-level2" value={form.city} onChange={updateField} required />
          </label>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600 col-span-full">
            Street address
            <input className="min-h-[43px] w-full rounded-lg border border-slate-200 px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="address" autoComplete="street-address" value={form.address} onChange={updateField} required />
          </label>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600">
            Postal code <span className="font-normal text-slate-400">(optional)</span>
            <input className="min-h-[43px] w-full rounded-lg border border-slate-200 px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="postalCode" autoComplete="postal-code" value={form.postalCode} onChange={updateField} />
          </label>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600">
            Payment method
            <select className="min-h-[43px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="paymentMethod" value={form.paymentMethod} onChange={updateField}>
              <option value="cash">Cash on delivery</option>
              <option value="stripe">Stripe</option>
              <option value="paypal">PayPal</option>
              <option value="paymob">Paymob</option>
            </select>
          </label>
          <label className="flex min-w-0 flex-col gap-2 text-[13px] font-semibold text-slate-600 col-span-full">
            Delivery note <span className="font-normal text-slate-400">(optional)</span>
            <textarea className="min-h-[70px] w-full resize-y rounded-lg border border-slate-200 px-3 py-2 font-normal text-slate-800 outline-none focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10" name="customerNote" rows="2" value={form.customerNote} onChange={updateField} />
          </label>
          <button type="submit" className={`${primaryButton} col-span-full mt-1`} disabled={submitting}>
            {submitting ? <LoaderCircle className="animate-spin" size={19} /> : null}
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
      setLoadError(getErrorMessage(error, "Unable to load your cart."));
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
        if (active) setCart({ ...EMPTY_CART, ...response.data });
      } catch (error) {
        if (active) setLoadError(getErrorMessage(error, "Unable to load your cart."));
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
  const itemCount = items.reduce((count, item) => count + Number(item.quantity || 0), 0);
  const subtotal = Number(cart.subtotal || 0);
  const discount = Number(cart.discountAmount || 0);
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.14;
  const shipping = subtotal > 1000 ? 0 : null;
  const total = taxableAmount + tax + (shipping || 0);
  const isEmpty = !loading && !loadError && items.length === 0;

  const productRows = items.map((item) => {
    const product = item.product && typeof item.product === "object" ? item.product : {};
    const productId = typeof item.product === "string" ? item.product : product._id;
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
      if (successMessage && refreshed) setNotice(successMessage);
      return true;
    } catch (error) {
      setActionError(getErrorMessage(error, "Unable to update your cart."));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const changeQuantity = (productId, quantity) =>
    runCartAction(() => updateCartItem({ productId, quantity }));

  const handleRemove = (productId) =>
    runCartAction(() => removeCartItem(productId), "Item removed from your cart.");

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
    runCartAction(() => removeCoupon(), "Coupon removed.");

  const handlePlaceOrder = async (orderData) => {
    try {
      setPlacingOrder(true);
      setCheckoutError("");
      const response = await placeOrder(orderData);
      const order = response.data?.order;
      if (!order) throw new Error("The server did not return the order confirmation.");
      setCart(EMPTY_CART);
      setCheckoutOpen(false);
      setNotice(`Order placed successfully${order._id ? ` — ${order._id}` : ""}.`);
    } catch (error) {
      setCheckoutError(getErrorMessage(error, "Unable to place your order."));
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <CartHeader itemCount={itemCount} />

      <main className="mx-auto w-[min(100%-48px,1360px)] py-9 max-sm:w-[calc(100%-32px)] max-sm:pt-7">
        <h1 className="mb-8 text-[clamp(26px,3vw,32px)] font-bold tracking-[-0.6px] text-[#13243e] max-sm:mb-[22px] max-sm:text-[27px]">Shopping Cart</h1>

        {notice && (
          <div className={alertSuccess} role="status">
            <CheckCircle2 size={18} />
            <span>{notice}</span>
          </div>
        )}
        {actionError && (
          <div className={alertError} role="alert">
            <AlertCircle size={18} />
            <span>{actionError}</span>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-[330px] flex-col items-center justify-center p-8 text-center text-slate-400">
            <LoaderCircle className="animate-spin" size={34} />
            <p className="mt-3 text-sm text-slate-500">Loading your cart...</p>
          </div>
        ) : loadError ? (
          <div className="flex min-h-[330px] flex-col items-center justify-center p-8 text-center text-slate-400">
            <AlertCircle size={34} />
            <h2 className="mt-4 text-[21px] font-bold text-slate-800">We couldn’t load your cart</h2>
            <p className="mt-3 max-w-[500px] text-sm leading-6 text-slate-500">{loadError}</p>
            <button type="button" className={`${primaryButton} mt-6 min-w-[150px]`} onClick={() => loadCart(true)}>
              Try again
            </button>
            <Link to="/login" className="mt-3 text-sm text-[#5145e8]">Sign in</Link>
          </div>
        ) : isEmpty ? (
          <div className="flex min-h-[390px] flex-col items-center justify-center rounded-[15px] border border-slate-200 bg-white p-8 text-center">
            <div className="grid size-[70px] place-items-center rounded-full bg-[#f0efff] text-[#5145e8]"><ShoppingBag size={34} /></div>
            <h2 className="mt-5 text-[21px] font-bold text-slate-800">Your cart is empty</h2>
            <p className="mt-3 text-sm text-slate-500">Looks like you haven’t added anything to your cart yet.</p>
            <Link to="/profile" className={`${primaryButton} mt-6 min-w-[150px]`}>
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="grid items-start gap-6 min-[900px]:grid-cols-[minmax(0,1.8fr)_minmax(330px,0.9fr)] min-[900px]:gap-8">
              <div className="min-w-0">
                <section className="grid gap-3.5 min-[900px]:gap-6" aria-label="Cart items">
                  {productRows.map((item) => (
                    <article className="relative grid min-h-[174px] grid-cols-[100px_minmax(140px,1fr)_auto_28px] items-center gap-5 rounded-[15px] border border-slate-200 bg-white p-[26px] max-sm:min-h-0 max-sm:grid-cols-[76px_minmax(0,1fr)_28px] max-sm:gap-[13px] max-sm:p-4" key={item.productId}>
                      {item.image ? (
                        <img className="size-[100px] rounded-[10px] bg-slate-100 object-cover max-sm:row-span-2 max-sm:size-[76px]" src={item.image} alt={item.name} />
                      ) : (
                        <div className="grid size-[100px] place-items-center rounded-[10px] bg-slate-100 text-slate-400 max-sm:row-span-2 max-sm:size-[76px]">
                          <ShoppingBag size={27} />
                        </div>
                      )}
                      <div className="self-center">
                        <h2 className="mb-2 text-[17px] font-medium text-slate-900 max-sm:text-[15px]">{item.name}</h2>
                        <strong className="mb-2.5 block text-[15px] font-bold text-[#5044e8] max-sm:text-sm">{formatPrice(item.price)}</strong>
                        <div className="inline-flex h-[34px] items-center gap-[18px]" aria-label={`Quantity for ${item.name}`}>
                          <button
                            type="button"
                            className="grid size-[34px] place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:cursor-not-allowed disabled:opacity-45"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() => changeQuantity(item.productId, Math.max(1, Number(item.quantity) - 1))}
                            disabled={busy || Number(item.quantity) <= 1}
                          >
                            <Minus size={15} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            className="grid size-[34px] place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 disabled:cursor-not-allowed disabled:opacity-45"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => changeQuantity(item.productId, Number(item.quantity) + 1)}
                            disabled={busy || Number(item.quantity) >= 100}
                          >
                            <Plus size={15} />
                          </button>
                        </div>
                      </div>
                      <strong className="self-end pb-1 text-[15px] whitespace-nowrap text-slate-900 max-sm:col-start-2 max-sm:self-center max-sm:p-0 max-sm:text-sm">
                        {formatPrice(Number(item.price) * Number(item.quantity))}
                      </strong>
                      <button
                        type="button"
                        className="grid place-items-center border-0 bg-transparent text-slate-400 hover:text-red-600 disabled:cursor-wait disabled:opacity-50 max-sm:col-start-3 max-sm:row-start-1 max-sm:self-start max-sm:p-0.5"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => handleRemove(item.productId)}
                        disabled={busy}
                      >
                        <Trash2 size={18} />
                      </button>
                    </article>
                  ))}
                </section>

                <section className="mt-6 rounded-[15px] border border-slate-200 bg-white p-[25px_26px] max-sm:px-[17px] max-sm:py-5">
                  <h2 className="mb-4 flex items-center gap-2.5 text-base font-semibold text-slate-800"><Tag size={19} /> Coupon Code</h2>
                  <form className="flex gap-2.5 max-sm:gap-2" onSubmit={handleApplyCoupon}>
                    <input
                      className="min-h-[45px] w-full min-w-0 rounded-lg border border-slate-200 px-4 text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#5145e8] focus:ring-4 focus:ring-[#5145e8]/10 max-sm:px-3 max-sm:text-sm"
                      type="text"
                      value={couponCode}
                      onChange={(event) => setCouponCode(event.target.value)}
                      placeholder="Enter coupon code"
                      aria-label="Coupon code"
                      disabled={busy}
                    />
                    <button type="submit" className="min-w-[90px] rounded-lg border border-[#5145e8] bg-white px-[18px] font-semibold text-[#5145e8] hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-55 max-sm:min-w-[72px] max-sm:px-3" disabled={busy || !couponCode.trim()}>
                      {busy ? "Applying..." : "Apply"}
                    </button>
                  </form>
                  {cart.coupon && (
                    <div className="mt-3.5 flex items-center justify-between gap-3 text-[13px] text-green-700">
                      <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} /> {cart.coupon} applied</span>
                      <button className="border-0 bg-transparent text-[#6252d9] disabled:opacity-50" type="button" onClick={handleRemoveCoupon} disabled={busy}>
                        Remove
                      </button>
                    </div>
                  )}
                </section>

                <Link to="/profile" className="mt-[22px] inline-flex items-center gap-2 text-[15px] text-[#5044e8] no-underline">
                  <ArrowLeft size={17} /> Continue Shopping
                </Link>
              </div>

              <aside className="order-first rounded-[15px] border border-slate-200 bg-white p-[29px_27px_26px] min-[900px]:order-last">
                <h2 className="mb-[23px] text-xl font-semibold text-slate-900">Order Summary</h2>
                <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span className="text-right text-slate-700">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600">
                    <span>Discount{cart.coupon ? ` (${cart.coupon})` : ""}</span>
                    <span className="text-right text-green-700">−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-right text-green-600" : "text-right text-slate-700"}>
                    {shipping === 0 ? "Free" : "Calculated at checkout"}
                  </span>
                </div>
                <div className="mb-[18px] flex justify-between gap-4 text-sm text-slate-600">
                  <span>Tax (14%)</span>
                  <span className="text-right text-slate-700">{formatPrice(tax)}</span>
                </div>
                <div className="mt-1 flex justify-between gap-4 border-t border-slate-200 pt-4 text-[15px] font-bold text-slate-900">
                  <strong>{shipping === null ? "Total before shipping" : "Total"}</strong>
                  <strong className="text-[#5044e8]">{formatPrice(total)}</strong>
                </div>
                <button
                  type="button"
                  className={`${primaryButton} mt-[27px] w-full text-base`}
                  onClick={() => {
                    setCheckoutError("");
                    setCheckoutOpen(true);
                  }}
                  disabled={busy || placingOrder}
                >
                  Proceed to Checkout
                </button>
                <Link to="/profile" className="mt-4 block text-center text-sm text-[#5044e8] no-underline">Continue Shopping</Link>
              </aside>
            </div>
          </>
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
