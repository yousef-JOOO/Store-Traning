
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
    <article className="order-card border-[#eeeef5] bg-white shadow-[0_3px_12px_rgba(0,0,0,0.03)] dark:border-slate-700 dark:bg-[#202a3c] dark:shadow-none">
      <div className="order-card-header border-[#f1f1f5] dark:border-[#2b3548]">
        <div>
          <span className="order-label text-[#89899b] dark:text-slate-400">
            Order ID
          </span>
          <h3 className="text-[#25243a] dark:text-white">#{orderId}</h3>
        </div>

        <OrderStatus status={status} />
      </div>

      <div className="order-card-info">
        <div>
          <span className="order-label text-[#89899b] dark:text-slate-400">
            Order Date
          </span>
          <p className="text-[#333347] dark:text-slate-200">
            {date ? new Date(date).toLocaleDateString() : "Not available"}
          </p>
        </div>

        <div>
          <span className="order-label text-[#89899b] dark:text-slate-400">
            Products
          </span>
          <p className="text-[#333347] dark:text-slate-200">
            {products.length} Items
          </p>
        </div>

        <div>
          <span className="order-label text-[#89899b] dark:text-slate-400">
            Total Amount
          </span>
          <p className="order-total text-[#6252d9] dark:text-[#aaa5ff]">
            {Number(total).toLocaleString()} EGP
          </p>
        </div>
      </div>

      <div className="order-card-footer border-[#f1f1f5] dark:border-[#2b3548]">
        <Link
          to={`/orders/${orderId}`}
          className="order-details-btn bg-[#6252d9] text-white hover:bg-[#4d3fc0]"
        >
          <Eye size={17} />
          View Details
        </Link>
      </div>
    </article>
  );
}

export default OrderCard;
