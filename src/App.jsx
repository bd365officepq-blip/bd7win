import { useEffect, useState } from "react";
import { Activity, ArrowUpRight, CalendarDays, ChevronRight, CircleDot, LayoutDashboard, Menu, Newspaper, ShieldCheck, Trophy, X } from "lucide-react";

const fallbackArticles = [
  { id:"f1", title:"বাংলাদেশ ক্রিকেট: নতুন মৌসুমের প্রস্তুতি শুরু", category:"ক্রিকেট", summary:"দলের প্রস্তুতি, অনুশীলন ও আসন্ন ম্যাচ নিয়ে সর্বশেষ আপডেট।", date:"আজ" },
  { id:"f2", title:"ফুটবলে তরুণ খেলোয়াড়দের সম্ভাবনা", category:"ফুটবল", summary:"দেশের ফুটবলে নতুন প্রতিভা ও উন্নয়ন নিয়ে বিশেষ প্রতিবেদন।", date:"গতকাল" },
  { id:"f3", title:"ফিটনেস ও খেলাধুলা: নিয়মিত অনুশীলনের গুরুত্ব", category:"ফিচার", summary:"নিরাপদ অনুশীলন, বিশ্রাম এবং দলগত খেলার উপকারিতা।", date:"১৮ ডিসেম্বর" }
];
const fallbackFixtures = [
  {id:"x1",sport:"ক্রিকেট",event:"বাংলাদেশ বনাম প্রতিপক্ষ",detail:"আন্তর্জাতিক ম্যাচ",date:"শিডিউল ঘোষণা হলে আপডেট হবে",status:"আসন্ন"},
  {id:"x2",sport:"ফুটবল",event:"লিগ ম্যাচ",detail:"ফুটবল",date:"শিডিউল ঘোষণা হলে আপডেট হবে",status:"আসন্ন"}
];

export default function App() {
  const [articles,setArticles] = useState(fallbackArticles);
  const [fixtures,setFixtures] = useState(fallbackFixtures);
  const [tab,setTab] = useState("home");
  const [menu,setMenu] = useState(false);
  const [adminKey,setAdminKey] = useState("");
  const [summary,setSummary] = useState(null);
  const [form,setForm] = useState({title:"",category:"ক্রিকেট",summary:""});
  const [notice,setNotice] = useState("");
  useEffect(()=>{ fetch("/api/articles").then(r=>r.ok?r.json():fallbackArticles).then(setArticles).catch(()=>{}); fetch("/api/fixtures").then(r=>r.ok?r.json():fallbackFixtures).then(setFixtures).catch(()=>{}); },[]);
  async function loadAdmin(e){ e.preventDefault(); try { const r=await fetch("/api/admin/summary",{headers:{Authorization:`Bearer ${adminKey}`}}); const d=await r.json(); if(!r.ok) throw new Error(d.error); setSummary(d); setNotice("অ্যাডমিন সংযোগ সফল"); } catch(err){setNotice(err.message);} }
  async function addArticle(e){ e.preventDefault(); try { const r=await fetch("/api/admin/articles",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${adminKey}`},body:JSON.stringify(form)}); const d=await r.json(); if(!r.ok) throw new Error(d.error); setArticles([d,...articles]); setForm({title:"",category:"ক্রিকেট",summary:""}); setSummary(s=>({...s,articles:s.articles+1,published:s.published+1})); setNotice("নতুন খবর প্রকাশ হয়েছে"); } catch(err){setNotice(err.message);} }
  const nav=[["home","হোম",LayoutDashboard],["news","খবর",Newspaper],["fixtures","ম্যাচ সূচি",CalendarDays],["admin","অ্যাডমিন",ShieldCheck]];
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#" onClick={()=>setTab("home")}><span className="brand-mark"><Trophy size={20}/></span><span>ARENA<span className="accent">PULSE</span><small>SPORTS HUB</small></span></a><nav className={menu?"nav open":"nav"}>{nav.map(([id,label,Icon])=><button key={id} className={tab===id?"nav-link active":"nav-link"} onClick={()=>{setTab(id);setMenu(false)}}><Icon size={17}/>{label}</button>)}</nav><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="মেনু">{menu?<X/>:<Menu/>}</button><span className="live-pill"><i/> SPORTS UPDATES</span></header>
    <main>
      {tab==="home"&&<><section className="hero"><div className="hero-copy"><span className="eyebrow"><Activity size={15}/> খেলাধুলার নির্ভরযোগ্য আপডেট</span><h1>খেলার খবর,<br/><em>এক জায়গায়।</em></h1><p>ক্রিকেট, ফুটবল ও অন্যান্য খেলাধুলার খবর, ম্যাচ সূচি এবং বিশ্লেষণ—সহজ বাংলায়।</p><button className="primary-btn" onClick={()=>setTab("news")}>সর্বশেষ খবর দেখুন <ArrowUpRight size={17}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-ball">🏏</div><div className="float-card"><Trophy size={18}/><span>SPORTS<br/><b>COMMUNITY</b></span></div><div className="hero-number">07</div></div></section><section className="stats-row"><div><span>কভারেজ</span><b>ক্রিকেট · ফুটবল</b></div><div><span>কনটেন্ট</span><b>খবর ও বিশ্লেষণ</b></div><div><span>প্ল্যাটফর্ম</span><b>বাংলা · ২৪/৭</b></div></section><SectionTitle title="সর্বশেষ খবর" sub="খেলাধুলার জগতের নতুন আপডেট" action={()=>setTab("news")}/><ArticleGrid articles={articles.slice(0,3)}/><SectionTitle title="ম্যাচ সূচি" sub="প্রকাশিত সূচি ও ইভেন্ট" action={()=>setTab("fixtures")}/><FixtureList fixtures={fixtures.slice(0,2)}/></>}
      {tab==="news"&&<><PageHead title="খেলাধুলার খবর" sub="সর্বশেষ প্রতিবেদন ও বিশ্লেষণ"/><ArticleGrid articles={articles}/></>}
      {tab==="fixtures"&&<><PageHead title="ম্যাচ সূচি" sub="প্রকাশিত ক্রীড়া ইভেন্টের তথ্য"/><FixtureList fixtures={fixtures}/></>}
      {tab==="admin"&&<><PageHead title="অ্যাডমিন প্যানেল" sub="কনটেন্ট ও প্রকাশনা পরিচালনা"/><div className="admin-grid"><section className="panel"><h3><ShieldCheck size={19}/> নিরাপদ অ্যাডমিন প্রবেশ</h3><p className="muted">সার্ভারের ADMIN_API_KEY ব্যবহার করুন। কী ব্রাউজারে সংরক্ষণ করা হয় না।</p><form onSubmit={loadAdmin} className="form"><label>Admin API Key<input type="password" value={adminKey} onChange={e=>setAdminKey(e.target.value)} required placeholder="আপনার সার্ভার API key"/></label><button className="primary-btn">ড্যাশবোর্ড খুলুন</button></form>{notice&&<p className="notice">{notice}</p>}</section>{summary&&<section className="panel"><h3><LayoutDashboard size={19}/> ওভারভিউ</h3><div className="admin-stats"><div><b>{summary.articles}</b><span>মোট খবর</span></div><div><b>{summary.published}</b><span>প্রকাশিত</span></div><div><b>{summary.fixtures}</b><span>ম্যাচ সূচি</span></div></div><p className="success">{summary.status}</p></section>}</div>{summary&&<section className="panel editor"><h3><Newspaper size={19}/> নতুন খবর প্রকাশ</h3><form className="form" onSubmit={addArticle}><label>শিরোনাম<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} maxLength="140" required/></label><label>বিভাগ<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>ক্রিকেট</option><option>ফুটবল</option><option>ফিচার</option><option>অন্যান্য</option></select></label><label>সংক্ষিপ্ত বিবরণ<textarea value={form.summary} onChange={e=>setForm({...form,summary:e.target.value})} maxLength="500" required/></label><button className="primary-btn">খবর প্রকাশ করুন</button></form></section>}</>}
    </main><footer><a className="brand" href="#"><span className="brand-mark"><Trophy size={18}/></span><span>ARENA<span className="accent">PULSE</span><small>SPORTS HUB</small></span></a><p>খেলাধুলার খবর ও তথ্যের জন্য একটি স্বাধীন প্ল্যাটফর্ম।</p><small>© {new Date().getFullYear()} ArenaPulse BD. সর্বস্বত্ব সংরক্ষিত।</small></footer>
  </div>;
}
function SectionTitle({title,sub,action}){return <div className="section-title"><div><h2>{title}</h2><p>{sub}</p></div><button onClick={action}>সব দেখুন <ChevronRight size={16}/></button></div>}
function PageHead({title,sub}){return <div className="page-head"><span className="eyebrow"><CircleDot size={14}/> ARENAPULSE SPORTS</span><h1>{title}</h1><p>{sub}</p></div>}
function ArticleGrid({articles}){return <div className="article-grid">{articles.map((a,i)=><article className="article-card" key={a.id}><div className={"article-visual visual-"+(i%3)}><span>{a.category}</span><Trophy size={42}/></div><div className="article-body"><div className="meta">{a.category} <span>•</span> {a.date}</div><h3>{a.title}</h3><p>{a.summary}</p><span className="read-more">বিস্তারিত <ArrowUpRight size={15}/></span></div></article>)}</div>}
function FixtureList({fixtures}){return <div className="fixture-list">{fixtures.map(f=><div className="fixture" key={f.id}><div className="fixture-icon"><Trophy size={21}/></div><div className="fixture-main"><span>{f.sport} · {f.detail}</span><b>{f.event}</b><small>{f.date}</small></div><span className="status">{f.status}</span></div>)}</div>}
