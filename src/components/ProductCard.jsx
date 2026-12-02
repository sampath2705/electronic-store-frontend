
import { Link } from "react-router-dom";
import { Heart, Star, ArrowUpRight, ShoppingCart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../wishlistSlice";
import { addToCart } from "../cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const saved = useSelector((state) =>
    state.wishlist.items.includes(String(product.id))
  );

  const cartQuantity = useSelector((state) =>
    state.cart.items.find(
      (item) => String(item.id) === String(product.id)
    )?.quantity || 0
  );

  function handleAddToCart() {
    dispatch(addToCart(product));
  }

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/600x450?text=Electronics";
            }}
          />
        </Link>

        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

        <button
          className={`heart-btn ${saved ? "active" : ""}`}
          onClick={() => dispatch(toggleWishlist(product.id))}
          aria-label="Toggle wishlist"
        >
          <Heart
            size={18}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="product-info">
        <p className="eyebrow">
          {product.brand} · {product.category}
        </p>

        <Link
          className="product-name"
          to={`/products/${product.id}`}
        >
          {product.name}
        </Link>

        <div className="product-bottom">
          <strong>
            ₹{Number(product.price).toLocaleString("en-IN")}
          </strong>

          <span className="rating">
            <Star size={14} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <button
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={17} />
          {cartQuantity > 0
            ? `Add More (${cartQuantity} in cart)`
            : "Add to Cart"}
        </button>

        <Link
          className="quick-view"
          to={`/products/${product.id}`}
        >
          View details <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
