
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  UserRound,
  LogOut,
  PlusCircle,
  LayoutDashboard,
  ShoppingCart,
  Package,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useAuth } from "../auth";

export default function Navbar() {
  const wishlistCount = useSelector(
    (state) => state.wishlist.items.length
  );

  const cartCount = useSelector((state) =>
    state.cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark">
          <ShoppingBag size={20} />
        </span>
        volt<span className="brand-dot">.</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Shop</NavLink>

        {user && (
          <NavLink to="/orders" className="wishlist-link">
            <Package size={17} />
            My Orders
          </NavLink>
        )}

        <NavLink to="/wishlist" className="wishlist-link">
          <Heart size={17} />
          Wishlist
          <span className="count">{wishlistCount}</span>
        </NavLink>

        <NavLink to="/cart" className="wishlist-link">
          <ShoppingCart size={17} />
          Cart
          <span className="count">{cartCount}</span>
        </NavLink>
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <Link className="nav-add" to="/dashboard">
              <LayoutDashboard size={16} />
              Dashboard
            </Link>

            <Link className="nav-add" to="/add-product">
              <PlusCircle size={16} />
              Add product
            </Link>

            <span className="welcome">
              Hi, {user.name}
            </span>

            <button
              className="icon-button"
              title="Logout"
              onClick={handleLogout}
            >
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <Link className="login-link" to="/login">
              <UserRound size={17} />
              Login
            </Link>

            <Link className="signup-small" to="/signup">
              Sign up
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
