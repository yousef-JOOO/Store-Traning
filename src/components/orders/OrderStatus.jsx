import "./OrderStatus.css";

function OrderStatus({ status }) {
  const normalizedStatus = String(status || "pending").toLowerCase();

  const labels = {
    pending: "Pending",
    processing: "Processing",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
    canceled: "Cancelled",
    completed: "Completed",
    failed: "Failed",
  };

  return (
    <span className={`order-status status-${normalizedStatus}`}>
      {labels[normalizedStatus] || status || "Pending"}
    </span>
  );
}

export default OrderStatus;
