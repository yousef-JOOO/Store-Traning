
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
    <main className="orders-page">
      <div className="orders-container">

        <div className="orders-heading">
          <div>
            <h1>My Orders</h1>
            <p>Track and manage all your orders in one place.</p>
          </div>

          <button
            className="refresh-orders-btn"
            onClick={fetchOrders}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="orders-summary">
          <div className="orders-summary-icon">
            <Package size={26} />
          </div>

          <div>
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>
        </div>

        {loading ? (
          <div className="orders-message">
            Loading your orders...
          </div>
        ) : error ? (
          <div className="orders-message error-message">
            <p>{error}</p>
            <button onClick={fetchOrders}>Try Again</button>
          </div>
        ) : orders.length === 0 ? (
          <div className="orders-empty">
            <Package size={55} />
            <h2>No Orders Yet</h2>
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
