import { useEffect,useState } from "react";
import { useNavigate,useParams,Link } from "react-router-dom";
import api from "../api";
const blank={name:"",brand:"",category:"Mobiles",price:"",rating:"4.5",stock:"10",image:"",description:"",badge:""};
export default function ProductForm(){
 const {id}=useParams(),editing=Boolean(id),navigate=useNavigate(),[form,setForm]=useState(blank),[error,setError]=useState("");
 useEffect(()=>{if(editing)api.get(`/products/${id}`).then(r=>setForm({...r.data,price:String(r.data.price),rating:String(r.data.rating),stock:String(r.data.stock)})).catch(()=>setError("Could not load this product."));},[id,editing]);
 function change(e){setForm({...form,[e.target.name]:e.target.value});}
 async function submit(e){e.preventDefault();setError("");const payload={...form,price:Number(form.price),rating:Number(form.rating),stock:Number(form.stock)};try{if(editing)await api.put(`/products/${id}`,payload);else await api.post("/products",payload);navigate("/products");}catch{setError("Save failed. Make sure JSON Server is running.");}}
 return <main className="page-container form-page"><Link to="/products" className="back-link">← Back to products</Link><form className="product-form" onSubmit={submit}><p className="eyebrow">STORE MANAGEMENT</p><h1>{editing?"Edit product":"Add a product"}</h1><p className="muted">Keep your product catalogue up to date.</p>{error&&<p className="form-error">{error}</p>}<div className="form-grid">
 <label>Product name<input name="name" required value={form.name} onChange={change}/></label><label>Brand<input name="brand" required value={form.brand} onChange={change}/></label>
 <label>Category<select name="category" value={form.category} onChange={change}>{["Mobiles","Laptops","Audio","Wearables","Cameras","Accessories"].map(c=><option key={c}>{c}</option>)}</select></label><label>Price (₹)<input name="price" type="number" min="1" required value={form.price} onChange={change}/></label>
 <label>Rating (0–5)<input name="rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={change}/></label><label>Stock<input name="stock" type="number" min="0" value={form.stock} onChange={change}/></label>
 <label className="wide">Image URL<input name="image" type="url" required value={form.image} onChange={change} placeholder="https://..."/></label><label className="wide">Short description<textarea name="description" rows="4" required value={form.description} onChange={change}/></label><label className="wide">Badge (optional)<input name="badge" value={form.badge} onChange={change} placeholder="Bestseller, New, Trending..."/></label>
 </div><div className="form-actions"><button className="primary-btn">{editing?"Save changes":"Add product"}</button><Link className="secondary-btn" to="/products">Cancel</Link></div></form></main>;
}