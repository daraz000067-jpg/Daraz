"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const supabase=createClient();const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;window.location.href="/";}catch(err){setMessage(err instanceof Error?err.message:"লগইন করা যায়নি।");}finally{setBusy(false);}}
 return <main className="authPage"><Link href="/" className="brand"><span className="brandMark">D</span><span>Daraz<span className="brandRed">dd</span><small>SHOP SMART. LIVE BETTER.</small></span></Link><section className="authCard"><span className="eyebrow redEyebrow">WELCOME BACK</span><h1>আবার স্বাগতম!</h1><p>আপনার Darazdd অ্যাকাউন্টে লগইন করুন।</p><form onSubmit={submit}><label>ইমেইল অ্যাড্রেস<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/></label><label>পাসওয়ার্ড<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="আপনার পাসওয়ার্ড"/></label><button disabled={busy}>{busy?"অপেক্ষা করুন...":"লগইন করুন →"}</button>{message&&<div className="formMessage">{message}</div>}</form><div className="authFoot">নতুন এখানে? <Link href="/signup">অ্যাকাউন্ট খুলুন</Link></div></section><Link href="/" className="backHome">← হোমপেজে ফিরে যান</Link></main>;
}