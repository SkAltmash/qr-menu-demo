import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { Check, Download, Minus, Plus, ReceiptText, ShoppingBag, X } from "lucide-react";
import { lines, photo, total, tableLabel, type Cart, type Order, type Dish } from "./menu";

export function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} aria-label={title} onCancel={close} onClick={e => {
      if (e.target === e.currentTarget) close();
    }}>
      <div className="panel">
        <div className="panel-header">
          <h2>{title}</h2>
          <button className="round" aria-label="Close" onClick={close}><X size={20}/></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function Quantity({ name, count, change }: { name: string; count: number; change: (delta: number) => void }) {
  return (
    <div className="quantity">
      <button aria-label={`Remove one ${name}`} onClick={() => change(-1)}><Minus size={17}/></button>
      <span aria-live="polite">{count}</span>
      <button aria-label={`Add one ${name}`} onClick={() => change(1)}><Plus size={17}/></button>
    </div>
  );
}

export function Diet({ dish }: {dish: Dish}) {
  return <span className={dish.veg ? "diet veg" : "diet"} role="img" aria-label={dish.veg ? "Vegetarian" : "Non-vegetarian"} />;
}

export function DishPanel({ dish, add }: { dish: Dish; add: (qty: number) => void }) {
  const [qty, setQty] = useState(1);
  return <>
    <Image src={photo(dish)} width={480} height={300} unoptimized alt={dish.name} className="detail-photo"/>
    <div className="row"><span className="diet-label"><Diet dish={dish}/> {dish.veg ? "Vegetarian" : "Non-vegetarian"}</span><b>₹{dish.price}</b></div>
    <p>{dish.description}</p>
    <div className="row action">
      <Quantity name={dish.name} count={qty} change={delta => setQty(Math.max(1, qty + delta))}/>
      <button className="primary" onClick={() => add(qty)}>Add to cart · ₹{dish.price * qty}</button>
    </div>
  </>;
}

export function Empty({icon, message, reset, label = "Browse menu"}: {
  icon: ReactNode; message: string; reset: () => void; label?: string;
}) {
  return <div className="empty">{icon}<h3>{message}</h3><button className="primary" onClick={reset}>{label}</button></div>;
}

export function CartPanel({ table, cart, update, place, browse }: {
  table: number; cart: Cart; update: (dish: Dish, delta: number) => void;
  place: (note: string) => void; browse: () => void;
}) {
  const [note, setNote] = useState("");
  if (!lines(cart).length) return <Empty icon={<ShoppingBag/>} message="Your cart is empty" reset={browse}/>;
  return <>
    <p>Dine-in · {tableLabel(table)}</p>
    {lines(cart).map(dish => (
      <div className="row cart-line" key={dish.id}>
        <Image src={photo(dish)} alt="" width={62} height={62} unoptimized/>
        <div><strong>{dish.name}</strong><p>₹{dish.price * cart[dish.id]}</p></div>
        <Quantity name={dish.name} count={cart[dish.id]} change={delta => update(dish, delta)}/>
      </div>
    ))}
    <label className="notes">Kitchen notes
      <textarea placeholder="E.g. No onions, please" maxLength={200} value={note} onChange={e => setNote(e.target.value)}/>
    </label>
    <div className="row bill"><b>Total</b><b>₹{total(cart)}</b></div>
    <p>Demo order only. No payment required.</p>
    <button className="primary action" onClick={() => place(note.trim())}>Place demo order <ShoppingBag size={18}/></button>
  </>;
}

const stages = ["Order placed", "Preparing", "Ready", "Served"];
function Tracker({ placed }: { placed: number }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timers = [5000, 25000, 40000].map((duration, index) =>
      setTimeout(() => setStep(index + 1), Math.max(0, placed + duration - Date.now()))
    );
    return () => timers.forEach(clearTimeout);
  }, [placed]);
  return (
    <div className="tracker" aria-live="polite">
      {stages.map((label, index) => <div key={label} className={index <= step ? "done" : ""} aria-current={step === index ? "step" : undefined}>
        <span>{index <= step && <Check size={14}/>}</span>{label}
      </div>)}
    </div>
  );
}

export function OrdersPanel({ orders, table, browse }: {orders: Order[]; table: number; browse: () => void}) {
  if (!orders.length) return <Empty icon={<ReceiptText/>} message="No orders yet" reset={browse}/>;
  return <>
    <p>{tableLabel(table)} · Simulated order tracking</p>
    {orders.map(order => (
      <section className="order" key={order.id}>
        <div className="row">
          <b>Order #{String(order.id).slice(-5)}</b>
          <small>{new Date(order.id).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" })}</small>
        </div>
        <Tracker placed={order.id}/>
        {lines(order.cart).map(dish => (
          <div className="row" key={dish.id}><span>{order.cart[dish.id]} × {dish.name}</span>₹{order.cart[dish.id] * dish.price}</div>
        ))}
        {order.note && <p>Kitchen notes · {order.note}</p>}
        <div className="row bill"><strong>Total</strong><strong>₹{total(order.cart)}</strong></div>
      </section>
    ))}
    <button className="primary action" onClick={browse}>Back to menu</button>
  </>;
}

export function TablePanel({ table, select }: {table: number; select: (n: number) => void}) {
  const [id, setId] = useState(table);
  const qr = useRef<SVGSVGElement>(null);
  const url = new URL("/", window.location.origin);
  if (["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) && process.env.NEXT_PUBLIC_DEMO_LAN) {
    url.hostname = process.env.NEXT_PUBLIC_DEMO_LAN;
  }
  url.searchParams.set("table", String(id));
  function download() {
    const link = document.createElement("a");
    link.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(qr.current!));
    link.download = `bun-club-table-${id}.svg`;
    link.click();
  }
  return <div className="table-panel">
    <p>Scan to open the demo menu for this table.</p>
    <QRCodeSVG ref={qr} value={url.href} size={200} marginSize={4} level="M" title={tableLabel(id)}/>
    <select aria-label="Choose table" value={id} onChange={event => setId(Number(event.target.value))}>
      {Array.from({ length: 20 }, (_, i) => <option key={i} value={i + 1}>{tableLabel(i + 1)}</option>)}
    </select>
    <p className="url">{url.href}</p>
    <button className="link" onClick={download}><Download size={17}/> Download QR</button>
    <button className="primary action" onClick={() => select(id)}>{id === table ? "Done" : "Switch to " + tableLabel(id)}</button>
  </div>;
}
