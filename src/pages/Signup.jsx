import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { UserRound, Mail, LockKeyhole, Sparkles } from "lucide-react";
import api from "../api";

export default function Signup(){
 const [form,setForm]=useState({name:"",email:"",password:""}),[error,setError]=useState(""),[loading,setLoading]=useState(false);
 const navigate=useNavigate();
 function change(e){setForm({...form,[e.target.name]:e.target.value});}
 async function submit(e){
  e.preventDefault();setError("");
  const name=form.name.trim(), email=form.email.trim().toLowerCase(), password=form.password;
  if(name.length<2){setError("Please enter your full name.");return;}
  if(password.length<6){setError("Choose a password with at least 6 characters.");return;}
  setLoading(true);
  try{
   const existing=await api.get(`/users?email=${encodeURIComponent(email)}`);
   if(existing.data.some(u=>String(u.email).toLowerCase()===email)){setError("An account with this email already exists. Try signing in.");return;}
   await api.post("/users",{name,email,password});
   navigate("/login",{state:{registered:true}});
  }catch(err){
   if(!err.response) setError("Can't reach the store server. Start JSON Server in a second terminal using: npm run server");
   else setError(`Registration failed (${err.response.status}). Please check the server and try again.`);
  }finally{setLoading(false);}
 }
 return <main className="auth-page auth-page-new"><div className="auth-aside"><span className="auth-orbit"><Sparkles size={28}/></span><p className="eyebrow">WELCOME TO VOLT</p><h2>Your next<br/>favourite thing<br/><em>starts here.</em></h2><p>Join the community and keep your favourite technology close.</p><div className="auth-aside-foot">VOLT <span>·</span> GOOD TECH, BETTER EVERYDAY</div></div><form className="auth-card auth-card-new" onSubmit={submit}><p className="eyebrow">CREATE YOUR ACCOUNT</p><h1>Let's get started.</h1><p className="muted">A better tech experience starts here.</p>{error&&<p className="form-error" role="alert">{error}</p>}
  <label><span><UserRound size={15}/> Full name</span><input name="name" required minLength="2" value={form.name} onChange={change} placeholder="Your name"/></label>
  <label><span><Mail size={15}/> Email address</span><input name="email" type="email" required value={form.email} onChange={change} placeholder="you@example.com"/></label>
  <label><span><LockKeyhole size={15}/> Password</span><input name="password" type="password" minLength="6" required value={form.password} onChange={change} placeholder="At least 6 characters"/></label>
  <button className="primary-btn full-btn" disabled={loading}>{loading?"Creating account…":"Create account"} <ArrowIcon/></button>
  <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
  <small className="demo-note">Demo project only: passwords are stored in the local JSON Server database. Never use a real password.</small>
 </form></main>;
}
function ArrowIcon(){return <span aria-hidden="true">→</span>}
