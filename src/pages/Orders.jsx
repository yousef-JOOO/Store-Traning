
import { useEffect, useState } from "react";
import { Package, RefreshCw } from "lucide-react";
import { getMyOrders } from "../api/orders.api";
import OrderCard from "../components/orders/OrderCard";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyOrders();
      const data = response.data;

      const ordersList = Array.isArray(data)
        ? data
        : data?.orders ||
          data?.data?.orders ||
          data?.data ||
          [];

      setOrders(Array.isArray(ordersList) ? ordersList : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <main className="orders-page bg-[#f7f8fc] dark:bg-[#161c2c]">
      <div className="orders-container">

        <div className="orders-heading">
          <div>
            <h1 className="text-[#25243a] dark:text-white">My Orders</h1>
            <p className="text-[#77778b] dark:text-slate-400">
              Track and manage all your orders in one place.
            </p>
          </div>

          <button
            className="refresh-orders-btn border-[#6252d9] bg-white text-[#6252d9] hover:bg-[#6252d9] hover:text-white dark:border-[#8175ed] dark:bg-[#202a3c] dark:text-[#aaa5ff] dark:hover:bg-[#6252d9] dark:hover:text-white"
            onClick={fetchOrders}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="orders-summary border-[#eeeef5] bg-white dark:border-slate-700 dark:bg-[#202a3c]">
          <div className="orders-summary-icon bg-[#efedff] text-[#6252d9] dark:bg-[#302d55] dark:text-[#aaa5ff]">
            <Package size={26} />
          </div>

          <div>
            <h3 className="text-[#25243a] dark:text-white">{orders.length}</h3>
            <p className="text-[#858599] dark:text-slate-400">Total Orders</p>
          </div>
        </div>

        {loading ? (
          <div className="orders-message bg-white text-[#77778b] dark:bg-[#202a3c] dark:text-slate-400">
            Loading your orders...
          </div>
        ) : error ? (
          <div className="orders-message error-message bg-white text-[#77778b] dark:bg-[#202a3c] dark:text-slate-400">
            <p>{error}</p>
            <button
              className="bg-[#6252d9] text-white hover:bg-[#4d3fc0]"
              onClick={fetchOrders}
            >
              Try Again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="orders-empty bg-white text-[#77778b] dark:bg-[#202a3c] dark:text-slate-400">
            <Package size={55} />
            <h2 className="text-[#25243a] dark:text-white">No Orders Yet</h2>
            <p>
              You haven't placed any orders yet.
              Start shopping to see your orders here.
            </p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <OrderCard
                key={order._id || order.id}
                order={order}
              />
            ))}
          </div>
        )}

      </div>
    </main>
  );
}

export default Orders;
