import { useEffect,useState } from "react";
import { useParams,Link } from "react-router-dom";
import { Heart,Star,ArrowLeft } from "lucide-react";
import api from "../api";
import { useDispatch,useSelector } from "react-redux";
import { toggleWishlist } from "../wishlistSlice";
export default function ProductDetails(){
 const {id}=useParams(),[product,setProduct]=useState(null),dispatch=useDispatch();
 const saved=useSelector(s=>s.wishlist.items.includes(String(id)));
 useEffect(()=>{api.get(`/products/${id}`).then(r=>setProduct(r.data)).catch(()=>setProduct(false));},[id]);
 if(product===null)return <p className="page-container">Loading product...</p>;
 if(!product)return <main className="page-container"><h2>Product not found</h2><Link to="/products">Back to shop</Link></main>;
 return <main className="page-container"><Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to products</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name}/></div><div className="detail-copy"><p className="eyebrow">{product.brand} · {product.category}</p><h1>{product.name}</h1><div className="rating"><Star size={16} fill="currentColor"/> {product.rating} / 5</div><h2 className="detail-price">₹{Number(product.price).toLocaleString("en-IN")}</h2><p className="detail-description">{product.description}</p><p className="stock-line">{product.stock>0?`In stock · ${product.stock} available`:"Currently out of stock"}</p><button className="primary-btn" onClick={()=>dispatch(toggleWishlist(product.id))}><Heart size={18} fill={saved?"currentColor":"none"}/>{saved?"Remove from wishlist":"Add to wishlist"}</button></div></div></main>;
}