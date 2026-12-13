"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight, Check, Flame, Heart, Plus, QrCode, ReceiptText, Search, ShoppingBag,
  SlidersHorizontal, Star, Utensils, X,
} from "lucide-react";
import { CategoryIcon, OfferArt } from "./art";
import {
  categories, combo, lines, menu, photo, tableLabel, total,
  type Cart, type Category, type Dish, type Order,
} from "./menu";
import { CartPanel, Diet, DishPanel, Empty, Modal, OrdersPanel, Quantity, TablePanel } from "./panels";

const sortOptions = ["Recommended", "Highest rated", "Price low to high", "Price high to low"];
const panelTitles = { cart: "Your cart", table: "Table QR", orders: "My orders", filters: "Filters" };
type Panel = keyof typeof panelTitles | Dish | null;

const fallback = new Map<string, string>();
function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("menu-update", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("menu-update", listener);
  };
}

function useStored<T,>(key: string, initial: T): [T, (value: T) => void] {
  const raw = useSyncExternalStore(subscribe, () => {
    if (fallback.has(key)) return fallback.get(key);
    try { return localStorage.getItem(key); }
    catch { return null; }
  }, () => null);
  let value = initial;
  if (raw) {
    try { value = JSON.parse(raw); } catch { /* Ignore invalid demo data. */ }
  }
  function save(next: T) {
    const data = JSON.stringify(next);
    try { localStorage.setItem(key, data); fallback.delete(key); }
    catch { fallback.set(key, data); }
    window.dispatchEvent(new Event("menu-update"));
  }
  return [value, save];
}

function getTable() {
  const id = Number(new URLSearchParams(window.location.search).get("table"));
  return Number.isInteger(id) && id >= 1 && id <= 20 ? id : 4;
}

export default function Home() {
  const table = useSyncExternalStore(subscribe, getTable, () => 4);
  const [cart, saveCart] = useStored<Cart>("bun-cart-" + table, {});
  const [orders, saveOrders] = useStored<Order[]>("bun-orders-" + table, []);
  const [saved, saveFavourites] = useStored<string[]>("bun-favourites", []);
  const [category, setCategory] = useState<Category>("All");
  const [favourites, setFavourites] = useState(false);
  const [query, setQuery] = useState("");
  const [veg, setVeg] = useState(false);
  const [sort, setSort] = useState(0);
  const [onlyTop, setOnlyTop] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);

  const count = lines(cart).reduce((sum, dish) => sum + cart[dish.id], 0);
  const search = query.trim().toLowerCase();
  const results = menu.filter(dish =>
    (!favourites || saved.includes(dish.id)) &&
    (category === "All" || dish.category === category) &&
    (!veg || dish.veg) && (!onlyTop || dish.rating >= 4.8) &&
    [dish.name, dish.description, dish.category].join(" ").toLowerCase().includes(search)
  );
  if (sort === 1) results.sort((a,b) => b.rating - a.rating);
  if (sort === 2) results.sort((a,b) => a.price - b.price);
  if (sort === 3) results.sort((a,b) => b.price - a.price);

  const popular = !search && !favourites && category === "All" && !sort && !onlyTop && !veg;
  const title = favourites ? "Favourites" : search ? "Search results" : category !== "All" ? category : veg ? "Vegetarian" : "All items";

  function update(dish: Dish, delta: number) {
    const next = { ...cart, [dish.id]: (cart[dish.id] || 0) + delta };
    if (next[dish.id] <= 0) delete next[dish.id];
    saveCart(next);
  }

  function browse(showSaved = false) {
    setFavourites(showSaved);
    setCategory("All");
    setQuery("");
    setVeg(false);
    setSort(0);
    setOnlyTop(false);
    setPanel(null);
    window.scrollTo({ top: 0 });
    document.querySelector(".categories")?.scrollTo({ left: 0 });
  }

  function place(note: string) {
    if (!count) return;
    saveOrders([{ id: Date.now(), cart, note }, ...orders].slice(0, 20));
    saveCart({});
    setPanel("orders");
  }

  function renderCard(dish: Dish) {
    const liked = saved.includes(dish.id);
    return (
      <article className="dish" key={dish.id}>
        <div className="photo">
          <Image src={photo(dish)} alt="" fill unoptimized/>
          <button className="like round" aria-pressed={liked} aria-label={`Favourite ${dish.name}`}
            onClick={() => saveFavourites(liked ? saved.filter(id => id !== dish.id) : [...saved, dish.id])}>
            <Heart size={19} fill={liked ? "currentColor" : "none"}/>
          </button>
        </div>
        <div className="info">
          <div className="dish-meta">
            <Diet dish={dish}/>
            <span className="rating"><Star size={14} fill="currentColor"/>{dish.rating}</span>
          </div>
          <h3><button onClick={() => setPanel(dish)}>{dish.name}</button></h3>
          <p>{dish.description}</p>
          <div className="row price">
            <strong>₹{dish.price}</strong>
            {cart[dish.id] ? <Quantity name={dish.name} count={cart[dish.id]} change={delta => update(dish,delta)}/>
              : <button aria-label={`Add ${dish.name}`} className="round add" onClick={() => update(dish,1)}><Plus size={22}/></button>}
          </div>
        </div>
      </article>
    );
  }

  return <>
    <header>
      <div className="container topbar">
        <button className="brand" onClick={() => browse()} aria-label="Bun Club home">
          <Image src="/bun.svg" alt="" width={49} height={48} unoptimized/>Bun Club
        </button>
        <nav aria-label="Main navigation">
          <button aria-current={!favourites ? "page" : undefined} onClick={() => browse()}><Utensils/>Menu</button>
          <button aria-current={favourites ? "page" : undefined} onClick={() => browse(true)}><Heart/>Favourites</button>
          <button onClick={() => setPanel("orders")}><ReceiptText/>My orders</button>
        </nav>
        <div className="tools">
          <button className="table" onClick={() => setPanel("table")}><QrCode size={20}/>{tableLabel(table)}</button>
          <button className="cart" aria-label={`Cart (${count})`} onClick={() => setPanel("cart")}><ShoppingBag size={19}/><span>Cart</span><b>{count}</b></button>
        </div>
      </div>
    </header>
    <main className="container">
      {!favourites && <section className="hero" aria-label="Deal of the day">
        <Image className="hero-photo" src={photo(combo)} width={1984} height={794} unoptimized preload alt="Double smash cheeseburger, fries and cola"/>
        <div className="grain"/>
        <OfferArt/>
        <div className="deal">
          <div className="eyebrow"><Star fill="currentColor"/> Deal of the day <Star fill="currentColor"/></div>
          <h1>Smash Combo</h1>
          <p>Double smash burger + fries + ice-cold cola</p>
          <button onClick={() => update(combo,1)}>{cart.combo ? `Add another (${cart.combo})` : "Add to cart"}<Plus size={20} strokeWidth={2.6}/></button>
        </div>
        <div className="sticker"><s>₹499</s><b>₹{combo.price}</b></div>
      </section>}

      <div className="menu-bar">
        <div className="categories" role="group" aria-label="Menu categories">
          {categories.map(name => <button key={name} aria-pressed={category === name}
            onClick={() => { setCategory(name); setQuery(""); }}>
            <CategoryIcon name={name}/>{name}
          </button>)}
        </div>
        <label className="search">
          <Search size={20}/>
          <input aria-label="Search menu" placeholder="Search menu..." value={query} onChange={e => { setQuery(e.target.value); setCategory("All"); }}/>
          {query && <button aria-label="Clear search" onClick={() => setQuery("")}><X size={17}/></button>}
        </label>
      </div>
      <div className="row section-head">
        <h2>{popular ? <>Popular Picks <Flame className="flame" fill="currentColor"/></> : title}</h2>
        <div className="options">
          <button role="switch" aria-checked={veg} onClick={() => setVeg(!veg)}><span className="toggle"/>Veg only</button>
          <button className={sort || onlyTop ? "active" : ""} onClick={() => setPanel("filters")} aria-label="Filters"><SlidersHorizontal size={17}/><span>Filters</span></button>
        </div>
      </div>
      {results.length ? <>
        <div className="grid">{(popular ? results.slice(0,4) : results).map(renderCard)}</div>
        {popular && <>
          <h2 className="more">More to explore</h2>
          <div className="grid">{results.slice(4).map(renderCard)}</div>
        </>}
      </> : favourites && !saved.length
        ? <Empty icon={<Heart/>} message="Tap a heart to save your favourites" reset={() => browse()}/>
        : <Empty icon={<Search/>} message="No matching dishes" reset={() => browse(favourites)} label="Clear filters"/>}
    </main>
    <footer className={count ? "with-cart" : undefined}>
      <div className="container footer-inner">
        <div className="footer-brand">
          <Image src="/bun.svg" alt="" width={45} height={42} unoptimized/>
          <div>Bun Club<small>Demo menu</small></div>
        </div>
        <button onClick={() => setPanel("table")}><QrCode size={18}/> Table QR</button>
        <a className="footer-credit" href="https://zaref.in/" target="_blank" rel="noopener noreferrer">
          <strong><em>Architected by</em> Zaref Technology</strong>
          <ArrowUpRight size={17} aria-hidden="true"/>
        </a>
      </div>
    </footer>
    {count > 0 && <button className="view-cart" onClick={() => setPanel("cart")}>
      <span><ShoppingBag size={19}/>{count} {count === 1 ? "item" : "items"}</span> View cart · ₹{total(cart)}
    </button>}

    {panel && <Modal key={typeof panel === "string" ? panel : panel.id} title={typeof panel === "string" ? panelTitles[panel] : panel.name} close={() => setPanel(null)}>
      {typeof panel === "object" && <DishPanel dish={panel} add={qty => {update(panel,qty); setPanel(null);}}/>}
      {panel === "cart" && <CartPanel table={table} cart={cart} update={update} place={place} browse={() => browse()}/>}
      {panel === "orders" && <OrdersPanel table={table} orders={orders} browse={() => browse()}/>}
      {panel === "table" && <TablePanel table={table} select={id => {
        if (id !== table) {
          window.history.replaceState(null, "", "/?table=" + id);
          window.dispatchEvent(new Event("menu-update"));
        }
        setPanel(null);
      }}/>}
      {panel === "filters" && <>
        <h3>Sort by</h3>
        {sortOptions.map((option,i) => <button className="option" key={option} aria-pressed={sort === i} onClick={() => setSort(i)}>{option}{sort === i && <Check size={18}/>}</button>)}
        <button className="option" aria-pressed={onlyTop} onClick={() => setOnlyTop(!onlyTop)}>Rated 4.8 and above <span className="toggle"/></button>
        <div className="row action">
          <button className="link" onClick={() => { setSort(0); setOnlyTop(false); }}>Reset</button>
          <button className="primary" onClick={() => setPanel(null)}>Show {results.length} items</button>
        </div>
      </>}
    </Modal>}
  </>;
}
