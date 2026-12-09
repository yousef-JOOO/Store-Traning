import { useState } from "react";
import { Mail } from "lucide-react";

export default function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setSuccess(false);

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!onSubscribe) {
      setMessage("Newsletter subscription is currently unavailable.");
      return;
    }

    setLoading(true);

    try {
      await onSubscribe(email.trim());

      setSuccess(true);
      setMessage("Thank you for subscribing!");
      setEmail("");
    } catch {
      setMessage("Unable to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-4 py-16 sm:py-20">
      <div className="rounded-[20px] bg-linear-to-r from-[#4f46e5] to-[#4338ca] px-6 py-12 text-center text-white sm:px-10 sm:py-16">
        <Mail
          size={48}
          strokeWidth={2}
          className="mx-auto mb-6 text-indigo-100"
        />

        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
          Stay Updated
        </h2>

        <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-indigo-100 md:text-xl">
          Subscribe to our newsletter and get exclusive deals and new arrivals
          first.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-xl flex-col gap-4 sm:flex-row"
        >
          <input
            type="email"
            aria-label="Email address"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            disabled={loading}
            className="min-w-0 flex-1 rounded-lg border border-white/25 bg-white/10 px-5 py-4 text-lg text-white outline-none transition-colors placeholder:text-indigo-200/70 focus:border-white/70"
          />

          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer rounded-lg bg-white px-8 py-4 text-lg font-semibold text-[#4338ca] transition-colors hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        {message && (
          <p
            role="status"
            className={`mt-4 text-sm ${
              success ? "text-green-200" : "text-red-200"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </section>
  );
}