import { Link } from "react-router-dom";
import { Eye } from "lucide-react";
import OrderStatus from "./OrderStatus";

function OrderCard({ order }) {
  const orderId = order._id || order.id;

  const status = order.status || order.orderStatus || "Pending";

  const total = order.totalPrice ?? order.totalAmount ?? order.total ?? 0;

  const date = order.createdAt || order.date;

  const products = order.items || order.products || [];

  return (
    <article className="order-card">
      <div className="order-card-header">
        <div>
          <span className="order-label">Order ID</span>
          <h3>#{orderId}</h3>
        </div>

        <OrderStatus status={status} />
      </div>

      <div className="order-card-info">
        <div>
          <span className="order-label">Order Date</span>
          <p>{date ? new Date(date).toLocaleDateString() : "Not available"}</p>
        </div>

        <div>
          <span className="order-label">Products</span>
          <p>{products.length} Items</p>
        </div>

        <div>
          <span className="order-label">Total Amount</span>
          <p className="order-total">{Number(total).toLocaleString()} EGP</p>
        </div>
      </div>

      <div className="order-card-footer">
        <Link to={`/orders/${orderId}`} className="order-details-btn">
          <Eye size={17} />
          View Details
        </Link>
      </div>
    </article>
  );
}

export default OrderCard;
