
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  Clock,
  CheckCircle,
  Truck,
  AlertCircle,
} from "lucide-react";

import api from "../api";
import { useAuth } from "../auth";

export default function Orders() {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchOrders() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/orders");
        const allOrders = Array.isArray(response.data)
          ? response.data
          : [];

        const userOrders = allOrders.filter((order) => {
          // Prefer matching the logged-in account ID.
          if (order.userId != null && user?.id != null) {
            return String(order.userId) === String(user.id);
          }

          // Support older orders saved using customer email.
          const orderEmail =
            order.userEmail || order.customer?.email;

          return (
            orderEmail?.toLowerCase() ===
            user?.email?.toLowerCase()
          );
        });

        userOrders.sort(
          (a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        );

        if (active) {
          setOrders(userOrders);
        }
      } catch (err) {
        if (active) {
          setError(
            "Unable to load your orders. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchOrders();

    return () => {
      active = false;
    };
  }, [user]);

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return <CheckCircle size={17} />;

      case "shipped":
        return <Truck size={17} />;

      case "cancelled":
        return <AlertCircle size={17} />;

      default:
        return <Clock size={17} />;
    }
  };

  if (loading) {
    return (
      <main className="page-container">
        <div className="empty-state">
          <Package size={40} />
          <h2>Loading your orders...</h2>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-container">
        <div className="empty-state">
          <AlertCircle size={45} color="red" />
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <button
            className="primary-btn"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-container orders-page">
      <div className="page-title-row">
        <div>
          <p className="eyebrow">YOUR PURCHASES</p>
          <h1>My Orders</h1>
          <p className="muted">
            Track and manage your Volt purchases.
          </p>
        </div>

        <div className="orders-count">
          <Package size={20} />
          <span>{orders.length} Orders</span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={60} />

          <h2>No orders yet</h2>

          <p>
            You haven't placed any orders yet.
            Your purchases will appear here.
          </p>

          <Link to="/products" className="primary-btn">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <p className="muted">ORDER ID</p>
                  <h3>#{order.id}</h3>
                  <p className="order-date">
                    {formatDate(order.createdAt)}
                  </p>
                </div>

                <div className="order-status">
                  {getStatusIcon(order.status)}
                  <span>{order.status || "Pending"}</span>
                </div>
              </div>

              <div className="order-products">
                {(order.items || []).map((item, index) => (
                  <div
                    className="order-product"
                    key={`${item.id}-${index}`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="order-product-info">
                      <strong>{item.name}</strong>
                      <p>Quantity: {item.quantity}</p>
                      <p>
                        ₹{formatPrice(item.price)} each
                      </p>
                    </div>

                    <strong>
                      ₹
                      {formatPrice(
                        Number(item.price) *
                          Number(item.quantity)
                      )}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div>
                  <p className="muted">Payment Method</p>
                  <strong>
                    {order.paymentMethod || "Not specified"}
                  </strong>
                </div>

                <div className="order-total">
                  <p className="muted">Total Amount</p>
                  <h2>₹{formatPrice(order.total)}</h2>
                </div>
              </div>

              {order.customer && (
                <div className="order-delivery">
                  <strong>Delivery Address</strong>
                  <p>
                    {order.customer.address},{" "}
                    {order.customer.city},{" "}
                    {order.customer.state} -{" "}
                    {order.customer.pincode}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <div className="orders-bottom">
        <Link to="/products" className="primary-btn">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

