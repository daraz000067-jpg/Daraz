"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Product = { id:number; name:string; category:string; price:number; old:number; badge:string; tone:string; icon:string; desc:string; image:number };
const products: Product[] = [
  {id:1,name:"CMF Watch Pro 2 Smart Watch",category:"স্মার্টওয়াচ",price:6200,old:6900,badge:"জনপ্রিয়",tone:"peach",icon:"⌚",desc:"AMOLED ডিসপ্লে • প্রিমিয়াম ডিজাইন",image:0},
  {id:2,name:"Amazfit Bip 5 Unity",category:"স্মার্টওয়াচ",price:5800,old:6500,badge:"হট ডিল",tone:"lavender",icon:"◉",desc:"বড় ডিসপ্লে • স্মার্ট ফিটনেস",image:1},
  {id:3,name:"Ugreen Nexode RG Robot 30W",category:"চার্জার",price:1750,old:1990,badge:"বেস্ট সেলার",tone:"mint",icon:"🔌",desc:"GaN ফাস্ট চার্জিং • কমপ্যাক্ট",image:2},
  {id:4,name:"Baseus GaN5 Mini 30W",category:"চার্জার",price:1590,old:1790,badge:"নতুন",tone:"blue",icon:"⚡",desc:"ফাস্ট চার্জ • ট্রাভেল ফ্রেন্ডলি",image:3},
  {id:5,name:"Baseus Magnetic Mini 10000mAh",category:"পাওয়ার ব্যাংক",price:2650,old:2990,badge:"জনপ্রিয়",tone:"rose",icon:"🔋",desc:"22.5W ফাস্ট চার্জ • ম্যাগনেটিক",image:4},
  {id:6,name:"Joyroom 2-in-1 Mini Power Bank",category:"পাওয়ার ব্যাংক",price:1890,old:2190,badge:"ভ্যালু ডিল",tone:"sand",icon:"▰",desc:"ওয়াচ ও ফোনের জন্য • পোর্টেবল",image:5},
  {id:7,name:"Wireless Earbuds Pro",category:"ইয়ারবাডস",price:1450,old:1690,badge:"ট্রেন্ডিং",tone:"lilac",icon:"🎧",desc:"ক্লিয়ার সাউন্ড • কমফোর্ট ফিট",image:6},
  {id:8,name:"Bluetooth Neckband Earphones",category:"নেকব্যান্ড",price:1079,old:1290,badge:"সাশ্রয়ী",tone:"mint",icon:"♫",desc:"দীর্ঘ ব্যাটারি • ডেইলি ইউজ",image:7}
];
const categories = ["সব পণ্য","স্মার্টওয়াচ","চার্জার","পাওয়ার ব্যাংক","ইয়ারবাডস","নেকব্যান্ড"];
const money = (n:number) => "৳" + n.toLocaleString("en-BD");

export default function Home() {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("সব পণ্য");
  const [sort,setSort] = useState("featured");
  const [cart,setCart] = useState<number[]>([]);
  const [mobileMenu,setMobileMenu] = useState(false);
  const visible = useMemo(() => products.filter(p => (category==="সব পণ্য" || p.category===category) && (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.includes(query))).sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:0),[query,category,sort]);
  return <main>
    <div className="topline">🚚 সারা বাংলাদেশে ডেলিভারি • নিরাপদ শপিং • সহজ রিটার্ন</div>
    <header className="header">
      <button className="menuBtn" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="মেনু">☰</button>
      <Link href="/" className="brand"><span className="brandMark">D</span><span>Daraz<span className="brandRed">dd</span><small>SHOP SMART. LIVE BETTER.</small></span></Link>
      <div className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="আপনার পছন্দের পণ্য খুঁজুন..." /><button onClick={()=>setCategory("সব পণ্য")}>খুঁজুন</button></div>
      <nav className="headerActions"><Link href="/login">লগইন</Link><Link href="/signup" className="signupLink">অ্যাকাউন্ট খুলুন</Link><button className="cartBtn">🛒 <b>{cart.length}</b></button></nav>
    </header>
    <section className="hero">
      <div className="heroCopy"><span className="eyebrow">DARAZDD MARKETPLACE</span><h1>স্মার্ট শপিং,<br/><em>সেরা দামে।</em></h1><p>বিশ্বস্ত পণ্য, আকর্ষণীয় দাম এবং সহজ অনলাইন কেনাকাটা—সব এক জায়গায়।</p><button onClick={()=>document.getElementById("market")?.scrollIntoView({behavior:"smooth"})}>এখনই কেনাকাটা করুন <span>→</span></button><div className="heroTrust"><span>✓ যাচাইকৃত পণ্য</span><span>✓ সাপোর্টেড শপিং</span></div></div>
      <div className="heroArt"><div className="orb orbOne"/><div className="orb orbTwo"/><div className="heroCircle"><div className="heroWatch">◷</div><div className="heroPods">◖ ◗</div><div className="heroCharge">ϟ</div></div><div className="floatTag tagTop">SMART TECH <b>2026</b></div><div className="floatTag tagBottom">দারুণ সব ডিল <b>✦</b></div></div>
    </section>
    <section className="benefits"><div><span>🚚</span><p><b>দ্রুত ডেলিভারি</b><small>সারা বাংলাদেশে</small></p></div><div><span>🛡️</span><p><b>নিরাপদ কেনাকাটা</b><small>বিশ্বস্ত সার্ভিস</small></p></div><div><span>↩</span><p><b>সহজ রিটার্ন</b><small>কাস্টমার সাপোর্ট</small></p></div><div><span>৳</span><p><b>সেরা দাম</b><small>স্মার্ট ডিল প্রতিদিন</small></p></div></section>
    <section className="market" id="market">
      <aside className={mobileMenu?"sidebar open":"sidebar"}><div className="sideTitle">ক্যাটাগরি <span>☷</span></div>{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>{setCategory(c);setMobileMenu(false)}}>{c==="সব পণ্য"?"✦":c==="স্মার্টওয়াচ"?"◷":c==="চার্জার"?"ϟ":c==="পাওয়ার ব্যাংক"?"▰":c==="ইয়ারবাডস"?"◖":"♫"} <span>{c}</span><b>›</b></button>)}<div className="sidePromo"><small>SMART PICKS</small><b>প্রযুক্তির ছোঁয়ায়<br/>আপনার প্রতিদিন</b><span>Darazdd</span></div></aside>
      <div className="productsArea"><div className="sectionHead"><div><span className="eyebrow redEyebrow">OUR COLLECTION</span><h2>এক্সপ্লোর করুন <em>পণ্যসমূহ</em></h2><p>আপনার পছন্দের টেক গ্যাজেট বেছে নিন</p></div><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="পণ্য সাজান"><option value="featured">ফিচার্ড</option><option value="low">দাম: কম থেকে বেশি</option><option value="high">দাম: বেশি থেকে কম</option></select></div>
      <div className="chips">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?"chosen":""}>{c}</button>)}</div>
      <div className="productGrid">{visible.map(p=><article className="productCard" key={p.id}><div className={"productVisual "+p.tone}><span className="productBadge">{p.badge}</span><span className="productPhoto" role="img" aria-label={p.name} style={{backgroundImage:"url('/products/catalog.webp')",backgroundPosition:`${(p.image % 4) * 100 / 3}% ${Math.floor(p.image / 4) * 100}%`}} /><button className="heart" aria-label="পছন্দের তালিকায় যোগ করুন">♡</button></div><div className="productInfo"><small>{p.category}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="priceLine"><b>{money(p.price)}</b><del>{money(p.old)}</del></div><button className="addCart" onClick={()=>setCart([...cart,p.id])}>+ কার্টে যোগ করুন</button></div></article>)}</div>
      {visible.length===0&&<div className="empty">কোনো পণ্য পাওয়া যায়নি। অন্য নামে খুঁজে দেখুন।</div>}
      <div className="viewAll"><span>মোট {visible.length}টি পণ্য</span><button onClick={()=>{setCategory("সব পণ্য");setQuery("")}}>সব পণ্য দেখুন →</button></div>
      </div>
    </section>
    <section className="newsletter"><div><span className="eyebrow">STAY IN THE LOOP</span><h2>নতুন অফার মিস করবেন না</h2><p>Darazdd-এর নতুন কালেকশন ও অফার সম্পর্কে আপডেট পান।</p></div><Link href="/signup">ফ্রি অ্যাকাউন্ট খুলুন →</Link></section>
    <footer><div className="footerBrand"><Link href="/" className="brand"><span className="brandMark">D</span><span>Daraz<span className="brandRed">dd</span><small>SHOP SMART. LIVE BETTER.</small></span></Link><p>বাংলাদেশের স্মার্ট শপিং ও রিসেলিং মার্কেটপ্লেস।</p></div><div><b>কাস্টমার কেয়ার</b><span>যোগাযোগ</span><span>ডেলিভারি তথ্য</span><span>রিটার্ন পলিসি</span></div><div><b>আমাদের সম্পর্কে</b><span>Darazdd সম্পর্কে</span><span>সেলার হোন</span><span>প্রাইভেসি পলিসি</span></div><div><b>অ্যাকাউন্ট</b><Link href="/login">লগইন</Link><Link href="/signup">সাইন আপ</Link><span>কার্ট ({cart.length})</span></div><div className="copyright">© 2026 Darazdd Marketplace. সর্বস্বত্ব সংরক্ষিত।</div></footer>
  </main>;
}