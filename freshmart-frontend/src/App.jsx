import { useEffect, useRef, useState } from "react";
import { products, categories } from "./products";
import "./App.css";

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
function useStored(key, initial) {
  const [value, setValue] = useState(() => load(key, initial));
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, setValue];
}
const slides = [["Fruits","Sweet season, delivered","Juicy picks for your fruit bowl."],["Vegetables","Greens with real crunch","Everything for tonight's sabzi."],["Bakery","Warm up your mornings","Breads, croissants and cookies."]];

function Art({ p }) {
  const [failed, setFailed] = useState(false);
  return <div className="art" style={{ "--tint": categories[p.category][1] }}>
    {p.image && !failed ? <img src={p.image} alt={p.name} loading="lazy" onError={() => setFailed(true)} /> : <span role="img" aria-label={p.name}>{p.emoji}</span>}
  </div>;
}

export default function App() {
  const [search, setSearch] = useState(""), [cat, setCat] = useState("All"), [sort, setSort] = useState("featured");
  const [cart, setCart] = useStored("fm-cart-v2", {}), [wish, setWish] = useStored("fm-wish", []), [dark, setDark] = useStored("fm-dark", false);
  const [panel, setPanel] = useState(false), [view, setView] = useState(null), [savedOnly, setSavedOnly] = useState(false);
  const [code, setCode] = useState(""), [toast, setToast] = useState(""), [slide, setSlide] = useState(0);
  const timer = useRef();

  useEffect(() => { const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 5000); return () => clearInterval(t); }, [slide]);
  useEffect(() => { const esc = e => e.key === "Escape" && (setView(null), setPanel(false)); addEventListener("keydown", esc); return () => removeEventListener("keydown", esc); }, []);

  const say = t => { clearTimeout(timer.current); setToast(t); timer.current = setTimeout(() => setToast(""), 2000); };
  const change = (id, n) => setCart(c => { const next = { ...c, [id]: (c[id] || 0) + n }; if (next[id] <= 0) delete next[id]; return next; });
  const toggle = id => setWish(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  const go = c => { setCat(c); setSavedOnly(false); document.getElementById("shop").scrollIntoView({ behavior: "smooth" }); };

  const list = products.filter(p => (cat === "All" || p.category === cat) && (!savedOnly || wish.includes(p.id)) && p.name.toLowerCase().includes(search.trim().toLowerCase()));
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

  const items = products.filter(p => cart[p.id]);
  const count = items.reduce((s, p) => s + cart[p.id], 0);
  const sub = items.reduce((s, p) => s + p.price * cart[p.id], 0);
  const off = code.trim().toUpperCase() === "FRESH10" && sub >= 299 ? Math.round(sub * 0.1) : 0;
  const delivery = !sub || sub >= 499 ? 0 : 35;
  const [sCat, sTitle, sText] = slides[slide];

  const Stepper = ({ p }) => cart[p.id]
    ? <div className="step"><button onClick={() => change(p.id, -1)} aria-label={`Remove one ${p.name}`}>−</button><b>{cart[p.id]}</b><button onClick={() => change(p.id, 1)} aria-label={`Add one ${p.name}`}>+</button></div>
    : <button className="add" onClick={() => { change(p.id, 1); say(`${p.name} added`); }}>Add</button>;

  return <div className={dark ? "app dark" : "app"} style={{ "--accent": categories[cat][1] }}>
    <header className="nav">
      <a className="logo" href="#home">fresh<span>mart</span></a>
      <input className="search" type="search" placeholder="Search mangoes, paneer, coffee…" value={search} onChange={e => setSearch(e.target.value)} />
      <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} aria-pressed={dark} title={`Switch to ${dark ? "light" : "dark"} mode`}>{dark ? "☀️" : "🌙"}<span>{dark ? "Light" : "Dark"}</span></button>
      <button className={savedOnly ? "on" : ""} onClick={() => { setSavedOnly(!savedOnly); setCat("All"); document.getElementById("shop").scrollIntoView(); }}>♥ {wish.length}</button>
      <button className="basket" onClick={() => setPanel(true)}>🛍 <b key={count}>{count}</b></button>
    </header>

    <main id="home">
      <section className="hero" style={{ "--hero": categories[sCat][1] }}>
        <div key={slide} className="heroText">
          <h1>{sTitle}</h1><p>{sText}</p>
          <button onClick={() => go(sCat)}>Shop {sCat.toLowerCase()}</button>
          <small>Use code FRESH10 for 10% off orders above ₹299</small>
        </div>
        <div key={"e" + slide} className="orbit" aria-hidden="true">{products.filter(p => p.category === sCat).slice(0, 5).map((p, i) => <span key={p.id} style={{ "--i": i }}>{p.emoji}</span>)}</div>
        <div className="dots">{slides.map((s, i) => <button key={s[0]} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} aria-label={`Show ${s[0]}`} />)}</div>
      </section>

      <nav className="cats">{Object.entries(categories).map(([name, [icon, color]]) =>
        <button key={name} style={{ "--tint": color }} className={cat === name ? "on" : ""} onClick={() => go(name)}><span>{icon}</span>{name}</button>)}
      </nav>

      <section id="shop" className="shop">
        <div className="head"><h2>{savedOnly ? "Your wishlist" : cat === "All" ? "Today's market" : cat}</h2>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select>
        </div>
        <div className="grid">{list.map(p => <article className="card" key={p.id}>
          <button className="open" onClick={() => setView(p)} aria-label={`View ${p.name}`}><Art p={p} /></button>
          <span className="off">{Math.round((1 - p.price / p.mrp) * 100)}% off</span>
          <button className={wish.includes(p.id) ? "heart on" : "heart"} onClick={() => toggle(p.id)} aria-label="Save to wishlist">♥</button>
          <h3>{p.name}</h3><small>{p.unit} | ★ {p.rating}</small>
          <div className="row"><div><b>₹{p.price}</b> <del>₹{p.mrp}</del></div>{Stepper({ p })}</div>
        </article>)}</div>
        {!list.length && <div className="empty"><p>Nothing matches yet.</p><button className="add" onClick={() => { setSearch(""); setCat("All"); setSavedOnly(false); }}>Show all products</button></div>}
      </section>
    </main>
    <footer><b>freshmart</b><p>Frontend demo. Real orders and payments are not enabled.</p></footer>

    {view && <div className="shade center" onClick={() => setView(null)}><div className="modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
      <button className="close" onClick={() => setView(null)}>×</button><Art key={view.id} p={view} />
      <h2>{view.name}</h2><p>{view.category} | {view.unit} | ★ {view.rating}</p>
      <div className="row"><div><b>₹{view.price}</b> <del>₹{view.mrp}</del></div>{Stepper({ p: view })}</div>
    </div></div>}

    {panel && <div className="shade" onClick={() => setPanel(false)}><aside className="drawer" onClick={e => e.stopPropagation()}>
      <button className="close" onClick={() => setPanel(false)}>×</button><h2>Your basket ({count})</h2>
      {!items.length ? <p>🧺 Your basket is empty. Add something fresh.</p> : <>
        <p>{sub >= 499 ? "🎉 You've unlocked free delivery" : `Add ₹${499 - sub} for free delivery`}</p>
        <progress value={Math.min(sub, 499)} max="499" />
        {items.map(p => <div className="line" key={p.id}><span>{p.emoji}</span><div><b>{p.name}</b><small>₹{p.price * cart[p.id]}</small></div>{Stepper({ p })}</div>)}
        <input className="search" placeholder="Coupon code" value={code} onChange={e => setCode(e.target.value)} />
        <p className="row">Subtotal <b>₹{sub}</b></p>
        {off > 0 && <p className="row">FRESH10 discount <b>−₹{off}</b></p>}
        <p className="row">Delivery <b>{delivery ? `₹${delivery}` : "Free"}</b></p>
        <h3 className="row">Total <b>₹{sub - off + delivery}</b></h3>
        <button className="add wide" onClick={() => say("Checkout needs a backend, coming next")}>Checkout</button>
      </>}
    </aside></div>}
    {toast && <div className="toast" role="status">{toast}</div>}
  </div>;
}
