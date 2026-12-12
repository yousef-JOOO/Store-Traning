import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";
import { getMyOrderById } from "../api/orders.api";

function OrderSuccess() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");
    getMyOrderById(id)
      .then(() => {
        if (alive) setLoading(false);
      })
      .catch((err) => {
        if (alive) {
          const status = err?.response?.status;
          setError(status === 401 ? "Please log in to see this order" : "Order not found");
          setLoading(false);
        }
      });
    return () => { alive = false; };
  }, [id]);

  if (loading) {
    return <p className="py-20 text-center text-slate-500">Loading...</p>;
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
       <h1 className="text-2xl font-bold text-slate-800 dark:text-gray-100 mb-3">{error}</h1>
        <p className="text-slate-500 dark:text-gray-400 mb-6">Check your account and try again.</p>
        <Link to="/Myorder" className="inline-block rounded-lg bg-indigo-600 px-8 py-2 font-medium text-white hover:bg-indigo-700">
          My Orders
        </Link>
      </div>
    );
  }
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
        <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
      </div>
      <h1 className="text-2xl font-bold text-slate-800 dark:text-gray-100 mb-3">Order Placed Successfully!</h1>
      <p className="text-slate-500 dark:text-gray-400 mb-2">Thank you for your purchase. Your order has been confirmed.</p>
      {id && (
        <p className="text-sm text-slate-400 dark:text-gray-500 mb-8">
          Order ID: <span className="font-mono text-indigo-600 dark:text-indigo-400">#{id.slice(-8).toUpperCase()}</span>
        </p>
      )}
      <div className="flex items-center justify-center gap-3">
        <Link to={`/orders/${id}`} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-gray-700 px-6 py-3 font-medium text-slate-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-gray-800">
          <Package className="w-5 h-5" /> Track My Order
        </Link>
        <Link to="/shop" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700">
          <ShoppingBag className="w-5 h-5" /> Continue Shopping
        </Link>
      </div>
    </div>
  );
}
export default OrderSuccess;