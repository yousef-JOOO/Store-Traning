
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Package, MapPin } from "lucide-react";

import { getMyOrderById, cancelMyOrder } from "../api/orders.api";

import OrderStatus from "../components/orders/OrderStatus";
import "./OrderDetails.css";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyOrderById(id);
      const data = response.data;

      setOrder(data?.order || data?.data?.order || data?.data || data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load order details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  const handleCancelOrder = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?",
    );

    if (!confirmed) return;

    try {
      setCancelling(true);

      await cancelMyOrder(id);
      await fetchOrderDetails();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to cancel this order.");
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="order-details-message">Loading order details...</div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-details-message">
        <p>{error || "Order not found."}</p>

        <button onClick={() => navigate("/orders")}>Back to Orders</button>
      </div>
    );
  }

  const orderId = order._id || order.id;
  const status = order.status || order.orderStatus || "Pending";

  const products = order.items || order.products || [];

  const total = order.totalPrice ?? order.totalAmount ?? order.total ?? 0;

  const canCancel = ["pending", "processing"].includes(
    String(status).toLowerCase(),
  );

  return (
    <main className="order-details-page">
      <div className="order-details-container">
        <button className="back-orders-btn" onClick={() => navigate("/orders")}>
          <ArrowLeft size={18} />
          Back to Orders
        </button>

        <div className="details-heading">
          <div>
            <h1>Order Details</h1>
            <p>Order #{orderId}</p>
          </div>

          <OrderStatus status={status} />
        </div>

        <section className="details-section">
          <h2>
            <Package size={20} />
            Ordered Products
          </h2>

          {products.length === 0 ? (
            <p>No products information available.</p>
          ) : (
            <div className="details-products">
              {products.map((item, index) => {
                const product = item.product || item;

                const name = product.name || product.title || "Product";

                const quantity = item.quantity || 1;

                const price = item.price ?? product.price ?? 0;

                return (
                  <div
                    className="details-product"
                    key={item._id || product._id || index}
                  >
                    <div className="product-info">
                      <h3>{name}</h3>
                      <p>Quantity: {quantity}</p>
                    </div>

                    <strong>
                      {(Number(price) * Number(quantity)).toLocaleString()} EGP
                    </strong>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="details-section">
          <h2>Order Information</h2>

          <div className="details-info-row">
            <span>Order Date</span>
            <strong>
              {order.createdAt
                ? new Date(order.createdAt).toLocaleString()
                : "Not available"}
            </strong>
          </div>

          <div className="details-info-row">
            <span>Payment Method</span>
            <strong>{order.paymentMethod || "Not available"}</strong>
          </div>

          <div className="details-info-row">
            <span>Payment Status</span>
            <strong>{order.paymentStatus || "Not available"}</strong>
          </div>

          <div className="details-info-row">
            <span>
              <MapPin size={15} />
              Shipping Address
            </span>

            <strong>
              {typeof order.shippingAddress === "string"
                ? order.shippingAddress
                : order.shippingAddress?.address ||
                  order.shippingAddress?.street ||
                  "Not available"}
            </strong>
          </div>

          <div className="details-total">
            <span>Total Amount</span>
            <strong>{Number(total).toLocaleString()} EGP</strong>
          </div>
        </section>

        {canCancel && (
          <button
            className="cancel-order-btn"
            onClick={handleCancelOrder}
            disabled={cancelling}
          >
            {cancelling ? "Cancelling..." : "Cancel Order"}
          </button>
        )}
      </div>
    </main>
  );
}

export default OrderDetails;
