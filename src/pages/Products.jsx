
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../auth";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState("All");
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  useEffect(() => {
    api
      .get("/products")
      .then((response) => setProducts(response.data))
      .catch(() => alert("Unable to load products. Check your server."))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  async function deleteProduct(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);

      setProducts((previousProducts) =>
        previousProducts.filter(
          (product) => String(product.id) !== String(id)
        )
      );
    } catch {
      alert("Delete failed. Is JSON Server running?");
    }
  }

  const shown = useMemo(() => {
    const filteredProducts = products.filter((product) => {
      const productName =
        `${product.name || ""} ${product.brand || ""}`.toLowerCase();

      const matchesSearch = productName.includes(search.toLowerCase());
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesPrice =
        maxPrice === "All" || Number(product.price) <= Number(maxPrice);

      return matchesSearch && matchesCategory && matchesPrice;
    });

    return [...filteredProducts].sort((a, b) => {
      if (sort === "price-low") return Number(a.price) - Number(b.price);
      if (sort === "price-high") return Number(b.price) - Number(a.price);
      if (sort === "rating") {
        return Number(b.rating || 0) - Number(a.rating || 0);
      }
      return 0;
    });
  }, [products, search, category, maxPrice, sort]);

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setMaxPrice("All");
    setSort("featured");
  }

  return (
    <main className="page-container">
      <div className="page-title-row">
        <div>
          <p className="eyebrow">THE COLLECTION</p>
          <h1>All Products</h1>
          <p className="muted">
            Find the tech that fits your world.
          </p>
        </div>
      </div>

      <div className="catalog-toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search devices, brands..."
          />
        </label>

        <div className="filter-controls">
          <label>
            <SlidersHorizontal size={16} />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <select
            value={maxPrice}
            onChange={(event) => setMaxPrice(event.target.value)}
          >
            <option value="All">Any Price</option>
            <option value="10000">Under ₹10,000</option>
            <option value="30000">Under ₹30,000</option>
            <option value="75000">Under ₹75,000</option>
            <option value="120000">Under ₹1,20,000</option>
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <p className="result-count">
        {shown.length} products found
      </p>

      {loading ? (
        <div className="empty-state">
          <p>Loading products...</p>
        </div>
      ) : shown.length > 0 ? (
        <div className="product-grid">
          {shown.map((product) => (
            <div className="catalog-item" key={product.id}>
              <ProductCard product={product} />

              {user && (
                <div className="manage-row">
                  <Link to={`/edit-product/${product.id}`}>
                    Edit Product
                  </Link>

                  <button onClick={() => deleteProduct(product.id)}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try changing your search or filters.</p>
          <button className="secondary-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
}
