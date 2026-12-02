
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Package, Users, Boxes, TrendingUp,
  Plus, Search, Bell, ArrowUpRight, ArrowDownRight,
  ShoppingBag, Wallet, AlertTriangle, Star, Settings,
  ChevronRight, Menu, X, Eye, Pencil, Trash2, RefreshCw
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import api from "../api";
import { useAuth } from "../auth";
import "./Dashboard.css";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value || 0);

export default function Dashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  async function loadDashboard() {
    setLoading(true);
    try {
      const [productRes, userRes] = await Promise.all([
        api.get("/products"),
        api.get("/users"),
      ]);
      setProducts(productRes.data);
      setUsers(userRes.data);
    } catch {
      setNotice("Could not load dashboard data. Check JSON Server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = useMemo(() => {
    const stock = products.reduce(
      (sum, p) => sum + Number(p.stock || 0), 0
    );
    const value = products.reduce(
      (sum, p) => sum + Number(p.price || 0) * Number(p.stock || 0), 0
    );
    const lowStock = products.filter(
      (p) => Number(p.stock || 0) <= 5
    ).length;
    const categories = new Set(products.map((p) => p.category)).size;

    return {
      stock,
      value,
      lowStock,
      categories,
    };
  }, [products]);

  const categoryData = useMemo(() => {
    const counts = {};
    products.forEach((p) => {
      counts[p.category || "Other"] =
        (counts[p.category || "Other"] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [products]);

  const filteredProducts = products
    .filter((p) =>
      `${p.name} ${p.brand} ${p.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .slice()
    .sort((a, b) => String(b.id).localeCompare(String(a.id), undefined, {
      numeric: true,
    }))
    .slice(0, 6);

  async function deleteProduct(id) {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) =>
        prev.filter((p) => String(p.id) !== String(id))
      );
      setNotice("Product deleted successfully.");
    } catch {
      setNotice("Unable to delete product. Check your server.");
    }
  }

  const firstName = user?.name?.split(" ")[0] || "Admin";
  const maxCategory = Math.max(
    ...categoryData.map((item) => item[1]),
    1
  );

  return (
    <div className="dash-layout">
      {menuOpen && (
        <button
          className="dash-overlay"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`dash-sidebar ${menuOpen ? "dash-sidebar-open" : ""}`}>
        <Link to="/" className="dash-brand">
          <span className="dash-brand-icon"><ShoppingBag size={21}/></span>
          VOLT<span>.</span>
        </Link>

        <div className="dash-side-label">WORKSPACE</div>

        <nav className="dash-nav">
          <NavLink to="/dashboard" className="dash-nav-item">
            <LayoutDashboard size={18}/> Overview
          </NavLink>
          <NavLink to="/products" className="dash-nav-item">
            <Package size={18}/> Products
          </NavLink>
          <a href="#inventory" className="dash-nav-item"
            onClick={() => setMenuOpen(false)}>
            <Boxes size={18}/> Inventory
          </a>
          <a href="#customers" className="dash-nav-item"
            onClick={() => setMenuOpen(false)}>
            <Users size={18}/> Customers
          </a>
        </nav>

        <div className="dash-side-label dash-side-space">MANAGEMENT</div>

        <nav className="dash-nav">
          <Link to="/add-product" className="dash-nav-item">
            <Plus size={18}/> Add product
          </Link>
          <a href="#analytics" className="dash-nav-item"
            onClick={() => setMenuOpen(false)}>
            <TrendingUp size={18}/> Analytics
          </a>
          <a href="#settings" className="dash-nav-item"
            onClick={() => setMenuOpen(false)}>
            <Settings size={18}/> Settings
          </a>
        </nav>

        <div className="dash-sidebar-bottom">
          <div className="dash-help-card">
            <div className="dash-help-icon"><Star size={19}/></div>
            <b>Keep growing!</b>
            <p>Keep your catalogue fresh and your customers happy.</p>
            <Link to="/add-product">Add a product <ArrowUpRight size={14}/></Link>
          </div>
          <Link to="/" className="dash-back-store">
            <Eye size={17}/> View storefront <ArrowUpRight size={14}/>
          </Link>
        </div>
      </aside>

      <main className="dash-main">
        <header className="dash-topbar">
          <div className="dash-top-left">
            <button
              className="dash-menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={21}/> : <Menu size={21}/>}
            </button>
            <div>
              <span className="dash-breadcrumb">Workspace /</span>
              <b> Overview</b>
            </div>
          </div>

          <div className="dash-top-right">
            <button className="dash-refresh" onClick={loadDashboard}
              title="Refresh dashboard">
              <RefreshCw size={17}/>
            </button>
            <button className="dash-notification" title="Notifications">
              <Bell size={18}/>
              {stats.lowStock > 0 && <i/>}
            </button>
            <div className="dash-user">
              <div className="dash-avatar">
                {firstName.charAt(0).toUpperCase()}
              </div>
              <div className="dash-user-info">
                <b>{user?.name || "Administrator"}</b>
                <span>Store manager</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dash-content">
          <section className="dash-welcome">
            <div>
              <p className="dash-kicker">YOUR STORE AT A GLANCE</p>
              <h1>Welcome back, {firstName} <span>✦</span></h1>
              <p>Here's what's happening with your Volt store today.</p>
            </div>
            <Link to="/add-product" className="dash-add-button">
              <Plus size={18}/> Add new product
            </Link>
          </section>

          {notice && (
            <div className="dash-notice">
              {notice}
              <button onClick={() => setNotice("")}>×</button>
            </div>
          )}

          {loading ? (
            <div className="dash-loading">
              <RefreshCw className="dash-spin" size={25}/>
              Loading your dashboard...
            </div>
          ) : (
            <>
              <section className="dash-stats">
                <article className="dash-stat-card purple-stat">
                  <div className="dash-stat-top">
                    <span>Total products</span>
                    <span className="dash-stat-icon"><Package size={20}/></span>
                  </div>
                  <h2>{products.length}</h2>
                  <div className="dash-stat-bottom">
                    <span className="stat-positive"><ArrowUpRight size={14}/> Catalogue</span>
                    <span>Listed items</span>
                  </div>
                </article>

                <article className="dash-stat-card blue-stat">
                  <div className="dash-stat-top">
                    <span>Inventory units</span>
                    <span className="dash-stat-icon"><Boxes size={20}/></span>
                  </div>
                  <h2>{stats.stock.toLocaleString("en-IN")}</h2>
                  <div className="dash-stat-bottom">
                    <span className="stat-positive"><TrendingUp size={14}/> In stock</span>
                    <span>Available units</span>
                  </div>
                </article>

                <article className="dash-stat-card green-stat">
                  <div className="dash-stat-top">
                    <span>Inventory value</span>
                    <span className="dash-stat-icon"><Wallet size={20}/></span>
                  </div>
                  <h2 className="dash-money">{money(stats.value)}</h2>
                  <div className="dash-stat-bottom">
                    <span className="stat-positive"><ArrowUpRight size={14}/> Stock value</span>
                    <span>At listed prices</span>
                  </div>
                </article>

                <article className="dash-stat-card orange-stat">
                  <div className="dash-stat-top">
                    <span>Low stock alerts</span>
                    <span className="dash-stat-icon"><AlertTriangle size={20}/></span>
                  </div>
                  <h2>{stats.lowStock}</h2>
                  <div className="dash-stat-bottom">
                    <span className={stats.lowStock ? "stat-warning" : "stat-positive"}>
                      {stats.lowStock ? <ArrowDownRight size={14}/> : <ArrowUpRight size={14}/>}
                      {stats.lowStock ? "Needs attention" : "All looking good"}
                    </span>
                    <span>5 or fewer units</span>
                  </div>
                </article>
              </section>

              <section className="dash-middle-grid" id="analytics">
                <article className="dash-panel dash-category-panel">
                  <div className="dash-panel-heading">
                    <div>
                      <span className="dash-panel-eyebrow">CATALOGUE INSIGHTS</span>
                      <h3>Products by category</h3>
                    </div>
                    <span className="dash-panel-icon"><TrendingUp size={18}/></span>
                  </div>

                  <div className="dash-category-total">
                    <strong>{stats.categories}</strong>
                    <span>Active categories</span>
                  </div>

                  <div className="dash-bars">
                    {categoryData.length ? categoryData.map(([name, count], i) => (
                      <div className="dash-bar-row" key={name}>
                        <div className="dash-bar-label">
                          <span>{name}</span><b>{count}</b>
                        </div>
                        <div className="dash-bar-track">
                          <div
                            className={`dash-bar-fill bar-color-${i % 6}`}
                            style={{ width: `${(count / maxCategory) * 100}%` }}
                          />
                        </div>
                      </div>
                    )) : <p className="dash-empty">No category data yet.</p>}
                  </div>
                </article>

                <article className="dash-panel dash-quick-panel">
                  <div className="dash-panel-heading">
                    <div>
                      <span className="dash-panel-eyebrow">QUICK ACCESS</span>
                      <h3>Manage your store</h3>
                    </div>
                    <span className="dash-panel-icon"><ArrowUpRight size={18}/></span>
                  </div>

                  <Link to="/add-product" className="dash-quick-link">
                    <span className="quick-icon quick-purple"><Plus size={19}/></span>
                    <span><b>Add a product</b><small>Expand your catalogue</small></span>
                    <ChevronRight size={17}/>
                  </Link>
                  <Link to="/products" className="dash-quick-link">
                    <span className="quick-icon quick-blue"><Package size={19}/></span>
                    <span><b>Manage products</b><small>Edit prices and stock</small></span>
                    <ChevronRight size={17}/>
                  </Link>
                  <a href="#inventory" className="dash-quick-link">
                    <span className="quick-icon quick-orange"><AlertTriangle size={19}/></span>
                    <span><b>Check inventory</b><small>{stats.lowStock} low-stock items</small></span>
                    <ChevronRight size={17}/>
                  </a>
                  <a href="#customers" className="dash-quick-link">
                    <span className="quick-icon quick-green"><Users size={19}/></span>
                    <span><b>View customers</b><small>{users.length} registered accounts</small></span>
                    <ChevronRight size={17}/>
                  </a>
                </article>
              </section>

              <section className="dash-panel dash-table-panel" id="inventory">
                <div className="dash-panel-heading dash-table-heading">
                  <div>
                    <span className="dash-panel-eyebrow">YOUR CATALOGUE</span>
                    <h3>Product inventory</h3>
                    <p>Monitor and manage your latest products.</p>
                  </div>
                  <div className="dash-table-actions">
                    <label className="dash-search">
                      <Search size={16}/>
                      <input
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </label>
                    <Link to="/products" className="dash-view-all">
                      View all <ArrowUpRight size={15}/>
                    </Link>
                  </div>
                </div>

                <div className="dash-table-wrap">
                  <table className="dash-table">
                    <thead>
                      <tr>
                        <th>PRODUCT</th>
                        <th>CATEGORY</th>
                        <th>PRICE</th>
                        <th>STOCK</th>
                        <th>RATING</th>
                        <th>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <div className="dash-product-cell">
                              <img
                                src={p.image}
                                alt={p.name}
                                onError={(e) => {
                                  e.currentTarget.style.visibility = "hidden";
                                }}
                              />
                              <div>
                                <b>{p.name}</b>
                                <span>{p.brand}</span>
                              </div>
                            </div>
                          </td>
                          <td><span className="dash-category-tag">{p.category}</span></td>
                          <td className="dash-price">{money(p.price)}</td>
                          <td>
                            <span className={`dash-stock ${Number(p.stock) <= 5 ? "stock-low" : "stock-good"}`}>
                              {p.stock} units
                            </span>
                          </td>
                          <td><span className="dash-rating"><Star size={13} fill="currentColor"/> {p.rating || "—"}</span></td>
                          <td>
                            <div className="dash-actions">
                              <Link to={`/products/${p.id}`} title="View"><Eye size={16}/></Link>
                              <Link to={`/edit-product/${p.id}`} title="Edit"><Pencil size={16}/></Link>
                              <button onClick={() => deleteProduct(p.id)} title="Delete"><Trash2 size={16}/></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredProducts.length === 0 && (
                    <div className="dash-empty">No matching products found.</div>
                  )}
                </div>
              </section>

              <section className="dash-bottom-grid">
                <article className="dash-panel dash-low-stock" id="settings">
                  <div className="dash-panel-heading">
                    <div>
                      <span className="dash-panel-eyebrow">STOCK MONITOR</span>
                      <h3>Needs attention</h3>
                    </div>
                    <span className="dash-warning-count">{stats.lowStock}</span>
                  </div>
                  {products.filter((p) => Number(p.stock || 0) <= 5).slice(0, 4).map((p) => (
                    <div className="dash-alert-row" key={p.id}>
                      <div className="dash-alert-product">
                        <span className="dash-alert-dot"/>
                        <div><b>{p.name}</b><small>{p.brand}</small></div>
                      </div>
                      <span className="dash-alert-stock">{p.stock} left</span>
                    </div>
                  ))}
                  {stats.lowStock === 0 && (
                    <p className="dash-empty">Great! No products are running low.</p>
                  )}
                </article>

                <article className="dash-panel dash-customer-panel" id="customers">
                  <span className="dash-panel-eyebrow">COMMUNITY</span>
                  <div className="dash-customer-number"><Users size={25}/>{users.length}</div>
                  <h3>Registered customers</h3>
                  <p>Accounts currently registered in your store.</p>
                  <div className="dash-customer-footer">
                    <span>Customer accounts</span>
                    <span className="dash-customer-pill">Live data</span>
                  </div>
                </article>
              </section>

              <footer className="dash-footer">
                <span>© 2026 VOLT ELECTRONICS</span>
                <span>Made for the love of technology ✦</span>
              </footer>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
