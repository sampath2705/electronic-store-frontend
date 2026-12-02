import { useEffect,useState } from "react";
import { useSelector } from "react-redux";
import api from "../api";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
export default function Wishlist(){
 const ids=useSelector(s=>s.wishlist.items),[products,setProducts]=useState([]);
 useEffect(()=>{api.get("/products").then(r=>setProducts(r.data)).catch(()=>{});},[]);
 const saved=products.filter(p=>ids.includes(String(p.id)));
 return <main className="page-container"><div className="page-title-row"><div><p className="eyebrow">SAVED FOR LATER</p><h1>Your wishlist</h1><p className="muted">{saved.length} saved products</p></div></div>{saved.length?<div className="product-grid">{saved.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><h3>Your wishlist is waiting</h3><p>Tap the heart on any product to save it here.</p><Link to="/products" className="primary-btn">Explore products</Link></div>}</main>;
}