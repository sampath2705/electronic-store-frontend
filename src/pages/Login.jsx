import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { useAuth } from "../auth";
import api from "../api";
export default function Login(){
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState("");
 const {login}=useAuth(),navigate=useNavigate();
 async function submit(e){e.preventDefault();setError("");try{const normalizedEmail=email.trim().toLowerCase();const r=await api.get(`/users?email=${encodeURIComponent(normalizedEmail)}`);const account=r.data.find(u=>u.password===password);if(!account){setError("Email or password is incorrect.");return;}login({id:account.id,name:account.name,email:account.email});navigate("/");}catch{setError("Can’t reach the store server. Start JSON Server in another terminal using: npm run server");}}
 return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">WELCOME BACK</p><h1>Sign in</h1><p className="muted">Log in to manage your Volt experience.</p>{error&&<p className="form-error">{error}</p>}<label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label><button className="primary-btn full-btn">Login</button><p className="auth-switch">New to Volt? <Link to="/signup">Create an account</Link></p><small className="demo-note">Demo project: authentication is for learning and is not production-secure.</small></form></main>;
}