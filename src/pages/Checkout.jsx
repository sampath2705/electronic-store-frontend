
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ShoppingBag,
  Package,
} from "lucide-react";

import api from "../api";
import { removeFromCart } from "../cartSlice";
import { useAuth } from "../auth";

export default function Checkout() {
  const dispatch = useDispatch();
  const { user } = useAuth();

  const items = useSelector(
    (state) => state.cart.items
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState(null);
  const [placedTotal, setPlacedTotal] = useState(0);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity),
    0
  );

  const total = subtotal;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("Please log in before placing your order.");
      return;
    }

    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    if (!user.id || !user.email) {
      setError("User account information is missing. Please log in again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const orderData = {
        userId: user.id,
        userEmail: user.email.toLowerCase(),

        customer: {
          ...form,
        },

        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity),
          image: item.image || "",
        })),

        subtotal,
        delivery: 0,
        total,

        paymentMethod: "Cash on Delivery",
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

      const response = await api.post(
        "/orders",
        orderData
      );

      if (!response.data?.id) {
        throw new Error(
          "The server did not return an order ID."
        );
      }

      setOrderId(response.data.id);
      setPlacedTotal(total);

      items.forEach((item) => {
        dispatch(removeFromCart(item.id));
      });

    } catch (err) {
      console.error("Order placement error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to place your order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Successful order confirmation
  if (orderId !== null) {
    return (
      <main className="page-container">
        <div className="empty-state">

          <CheckCircle
            size={70}
            color="green"
          />

          <h1>Order Placed Successfully!</h1>

          <p>
            Thank you for shopping with Volt Electronics.
          </p>

          <h3>Order ID: {orderId}</h3>

          <p>
            Payment Method: Cash on Delivery
          </p>

          <h2>
            Total Amount: ₹
            {placedTotal.toLocaleString("en-IN")}
          </h2>

          <div className="success-actions">

            <Link
              to="/orders"
              className="primary-btn"
            >
              <Package size={17} />
              View My Orders
            </Link>

            <Link
              to="/products"
              className="continue-shopping"
            >
              Continue Shopping
            </Link>

          </div>
        </div>
      </main>
    );
  }

  // Empty cart
  if (items.length === 0) {
    return (
      <main className="page-container">
        <div className="empty-state">

          <ShoppingBag size={50} />

          <h2>Your cart is empty</h2>

          <p>Add some products before checkout.</p>

          <Link
            to="/products"
            className="primary-btn"
          >
            Shop Now
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="page-container checkout-page">

      <div className="page-title-row">
        <div>
          <p className="eyebrow">ALMOST THERE</p>

          <h1>Checkout</h1>

          <p className="muted">
            Enter your delivery information to place your order.
          </p>
        </div>
      </div>

      <div className="checkout-layout">

        {/* Delivery Information */}

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >

          <h2>Delivery Information</h2>

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <label>Full Address</label>

          <textarea
            name="address"
            placeholder="House number, street, area"
            value={form.address}
            onChange={handleChange}
            required
            rows="3"
          />

          <div className="checkout-fields-row">

            <div>
              <label>City</label>

              <input
                type="text"
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>State</label>

              <input
                type="text"
                name="state"
                placeholder="State"
                value={form.state}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <label>PIN Code</label>

          <input
            type="text"
            name="pincode"
            placeholder="6-digit PIN code"
            value={form.pincode}
            onChange={handleChange}
            pattern="[0-9]{6}"
            maxLength="6"
            required
          />

          {/* Payment */}

          <div className="payment-method">

            <h3>Payment Method</h3>

            <label>
              <input
                type="radio"
                checked
                readOnly
              />
              Cash on Delivery
            </label>

            <p>
              Pay when your order is delivered.
            </p>

          </div>

          {/* Error */}

          {error && (
            <p className="checkout-error">
              {error}
            </p>
          )}

          {/* Place Order */}

          <button
            type="submit"
            className="checkout-btn"
            disabled={loading}
          >
            {loading
              ? "Placing Order..."
              : "Place Order"}
          </button>

          <Link
            to="/cart"
            className="continue-shopping"
          >
            Back to Cart
          </Link>

        </form>

        {/* Order Summary */}

        <aside className="cart-summary checkout-summary">

          <h2>Your Order</h2>

          {items.map((item) => (
            <div
              className="checkout-product"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div>
                <strong>{item.name}</strong>

                <p>
                  Quantity: {item.quantity}
                </p>

                <strong>
                  ₹
                  {(
                    Number(item.price) *
                    Number(item.quantity)
                  ).toLocaleString("en-IN")}
                </strong>
              </div>

            </div>
          ))}

          <div className="summary-line">
            <span>Subtotal</span>

            <strong>
              ₹{subtotal.toLocaleString("en-IN")}
            </strong>
          </div>

          <div className="summary-line">
            <span>Delivery</span>

            <strong>Free</strong>
          </div>

          <div className="summary-total">
            <span>Total</span>

            <strong>
              ₹{total.toLocaleString("en-IN")}
            </strong>
          </div>

        </aside>

      </div>
    </main>
  );
}
