 "use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Photo = { id: string; title: string; category: string; image_url: string; before_url?: string | null; created_at?: string };
const prices = [
  ["Normal Retouch","Per photo","LKR 350"],
  ["High-End Retouch","Per photo","LKR 900"],
  ["Thanks Card","Per design","LKR 2,000"],
  ["Enlargement","Per design","LKR 1,000"],
  ["Album Design","Per page","LKR 450"]
];
const categories = ["All","Normal Retouch","High-End Retouch","Album Design","Thanks Card","Enlargement"];
export default function Home() {
  const [photos,setPhotos] = useState<Photo[]>([]);
  const [category,setCategory] = useState("All");
  const [loading,setLoading] = useState(true);
  useEffect(() => {
    async function load() {
      if (!supabase) { setLoading(false); return; }
      const { data } = await supabase.from("portfolio_photos").select("*").order("created_at",{ascending:false});
      setPhotos((data || []) as Photo[]); setLoading(false);
    }
    load();
  },[]);
  const shown = category==="All" ? photos : photos.filter(p=>p.category===category);
  const wa = "94702108284";
  return <main>
    <nav className="nav"><a className="brand" href="#"><span className="brandmark">DS</span><span>DILSHAN S<br/><small>RETOUCHER</small></span></a><div className="navlinks"><a href="#work">Portfolio</a><a href="#services">Services & Prices</a><a href="#contact">Contact</a></div><a className="navcta" href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi Dilshan, I would like to ask about your retouching services.")}`} target="_blank">Book a Service ↗</a></nav>
    <section className="hero"><div className="heroText"><p className="eyebrow">PROFESSIONAL PHOTO RETOUCHING</p><h1>Every photo has<br/>a <em>story</em> to tell.</h1><p className="lead">Bringing your best moments to life with clean, natural and professional photo editing.</p><div className="heroBtns"><a className="primary" href="#work">Explore Portfolio</a><a className="secondary" href="#services">View Price List</a></div><div className="heroFoot"><span>DETAIL · PRECISION · ARTISTRY</span><span>AVAILABLE FOR WORLDWIDE CLIENTS</span></div></div><div className="heroVisual"><div className="glow"></div><div className="portraitFrame"><div className="portraitPlaceholder"><span>YOUR<br/>BEST<br/><i>MOMENTS</i></span></div><div className="frameLabel">THE ART OF RETOUCHING <b>✦</b></div></div><div className="floatingNote">BEFORE <span>→</span> AFTER</div></div></section>
    <section className="intro"><p className="eyebrow">THE CRAFT</p><h2>Beautifully refined.<br/><em>Naturally you.</em></h2><p>Professional retouching that enhances every detail while keeping the original beauty of your photographs.</p></section>
    <section id="work" className="section"><div className="sectionHead"><div><p className="eyebrow">SELECTED WORK</p><h2>Retouching <em>Gallery</em></h2></div><p>Explore a selection of edited work.<br/>New projects are added regularly.</p></div><div className="filters">{categories.map(c=><button className={category===c?"active":""} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div>
      {!supabase && <div className="notice">Portfolio photos will appear here after the Supabase setup is completed and images are uploaded from Admin.</div>}
      {loading ? <p className="empty">Loading gallery…</p> : shown.length===0 ? <p className="empty">Portfolio photos will appear here soon.</p> : <div className="gallery">{shown.map(p=><article className="photoCard" key={p.id}><img src={p.image_url} alt={p.title}/><div><b>{p.title}</b><span>{p.category}</span></div></article>)}</div>}
    </section>
    <section id="services" className="section pricing"><div className="sectionHead"><div><p className="eyebrow">CLEAR & SIMPLE PRICING</p><h2>Services & <em>Prices</em></h2></div><p>Quality editing for every special moment.</p></div><div className="priceGrid">{prices.map(([name,unit,price],i)=><article className="priceCard" key={name}><span className="number">0{i+1}</span><h3>{name}</h3><p>{unit}</p><strong>{price}</strong><a href={`https://wa.me/${wa}?text=${encodeURIComponent("Hi Dilshan, I am interested in "+name+".")}`} target="_blank">Order via WhatsApp ↗</a></article>)}</div></section>
    <section className="banner"><p className="eyebrow">HAVE A PHOTO IN MIND?</p><h2>Let's make it <em>beautiful.</em></h2><a className="primary" href={`https://wa.me/${wa}`} target="_blank">Start Your Order ↗</a></section>
    <footer id="contact"><div><a className="brand" href="#"><span className="brandmark">DS</span><span>DILSHAN S<br/><small>RETOUCHER</small></span></a><p>Professional photo retouching & creative editing.</p></div><div><b>CONTACT</b><a href={`https://wa.me/${wa}`} target="_blank">WhatsApp: +94 70 210 8284</a><span>Worldwide Online Service</span></div><div><b>QUICK LINKS</b><a href="#work">Portfolio</a><a href="#services">Price List</a><a href="/admin">Admin Login</a></div><small className="copyright">© {new Date().getFullYear()} Dilshan S Retoucher. All rights reserved.</small></footer>
  </main>;
}
