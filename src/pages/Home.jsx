import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, Headphones, Sparkles, Smartphone, Laptop, Gamepad2, Camera, Watch, Speaker } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";

const categories = [
  { name: "Mobiles", icon: Smartphone, note: "Pocket-sized power" },
  { name: "Laptops", icon: Laptop, note: "Create without limits" },
  { name: "Gaming", icon: Gamepad2, note: "Level up your play" },
  { name: "Cameras", icon: Camera, note: "Capture every moment" },
  { name: "Wearables", icon: Watch, note: "Stay in your rhythm" },
  { name: "Audio", icon: Speaker, note: "Hear every detail" },
];

export default function Home() {
  const [products,setProducts] = useState([]);
  useEffect(()=>{api.get("/products").then(r=>setProducts(r.data)).catch(()=>{});},[]);
  const featured = [...products].sort((a,b)=>b.rating-a.rating).slice(0,4);
  return <>
    <section className="hero">
      <div className="hero-copy">
        <span className="hero-kicker"><Sparkles size={15}/> THE NEXT-GEN TECH STORE</span>
        <h1>Make room for<br/><em>better tech.</em></h1>
        <p>Discover the devices, details and little upgrades that make everyday life feel extraordinary.</p>
        <div className="hero-actions"><Link className="primary-btn" to="/products">Explore the collection <ArrowRight size={18}/></Link><span className="hero-caption">Curated tech. Clear choices. Great experiences.</span></div>
        <div className="hero-proof"><span><b>20+</b> curated devices</span><span><b>4.8/5</b> customer rating</span></div>
      </div>
      <div className="hero-visual"><div className="hero-glow"></div><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1100" alt="A curated collection of modern electronics"/><div className="floating-note"><span className="note-icon">✦</span><span><b>Your next upgrade awaits</b><small>Find something brilliant</small></span></div><div className="hero-sticker">TECH<br/>FOR YOU <span>↗</span></div></div>
    </section>
    <section className="benefits"><div><Truck/><span><b>Fast delivery</b><small>Right to your doorstep</small></span></div><div><ShieldCheck/><span><b>Quality picks</b><small>Products worth loving</small></span></div><div><Headphones/><span><b>Here to help</b><small>Support when you need it</small></span></div></section>
    <section className="section category-section"><div className="section-heading"><div><p className="eyebrow">FIND YOUR NEXT FAVOURITE</p><h2>Shop by category</h2></div><Link to="/products" className="text-link">Explore all <ArrowRight size={16}/></Link></div><div className="category-grid">{categories.map(({name,icon:Icon,note})=><Link to="/products" key={name} className="category-tile"><span className="category-icon"><Icon size={23}/></span><span><b>{name}</b><small>{note}</small></span><ArrowRight className="category-arrow" size={17}/></Link>)}</div></section>
    <section className="section featured-section"><div className="section-heading"><div><p className="eyebrow">THE CROWD-PLEASERS</p><h2>Top-rated tech</h2><p className="muted">A few favourites worth a closer look.</p></div><Link to="/products" className="text-link">View all products <ArrowRight size={16}/></Link></div>{featured.length?<div className="product-grid">{featured.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="muted">Start the product server to explore the collection.</p>}</section>
    <section className="promo-strip"><div><span className="promo-kicker">THE SMARTER SETUP STARTS HERE</span><h2>Small upgrades.<br/><em>Big difference.</em></h2><p>From everyday essentials to your next big thing, find tech that fits your life.</p><Link to="/products" className="light-btn">Shop the collection <ArrowRight size={17}/></Link></div><div className="promo-orbit"><span>V</span><i>✦</i><b>VOLT</b></div></section>
  </>;
}
