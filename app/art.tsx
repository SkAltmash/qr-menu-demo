import { LayoutGrid } from "lucide-react";
import type { Category } from "./menu";

export function CategoryIcon({ name }: { name: Category }) {
  if (name === "All") return <LayoutGrid size={19} />;
  const drawings = {
    Burgers: <>
      <rect x="3" y="17" width="22" height="8" rx="4" fill="#ffb63e"/>
      <rect x="2" y="13" width="24" height="7" rx="3" fill="#ab5122"/>
      <path d="m4 14 9 5 11-5" fill="#ffd54b"/>
      <path d="M4 11q-5 4 0 5t5-1q2-2 5 0t6 0q5 2 6-1t-4-3" fill="#91bd48"/>
      <path d="M3 12Q3 3 14 3t11 9Z" fill="#ffb63e"/>
      <path d="M9 8h.3m4-2h.3m4 2h.3"/>
    </>,
    Pizza: <g transform="rotate(30 14 14)">
      <path d="M4 8h20L14 26Z" fill="#ffcd50"/>
      <path d="M3 6q11-6 22 0l-1 4Q14 6 4 10Z" fill="#f39740"/>
      <g fill="#f44325" strokeWidth="1"><circle cx="11" cy="12" r="2"/><circle cx="18" cy="11" r="1.5"/><circle cx="15" cy="18" r="2"/></g>
    </g>,
    Wraps: <g transform="rotate(35 14 14)">
      <path d="M6 9q-2-5 3-5 1-4 5-1 5-3 6 2 5 2 1 7" fill="#88bf4c"/>
      <path d="M9 10q0-8 8-3 4 0 2 6" fill="#ff603a"/>
      <path d="M5 8q6 1 10 5l7-4-3 16H9Z" fill="#ffda8a"/>
      <path d="m8 20 7-7m-5 10 10-8" />
    </g>,
    Sides: <g>
      <path d="M6 17 2 5l4-1 3 10L8 2h4l1 11 2-9h4l-1 9 4-10 4 2-5 12Z" fill="#ffd254"/>
      <path d="M3 11q10 6 22 0l-4 14H7Z" fill="#ff512b"/>
      <path d="M12 19h4" stroke="#ffdb54" strokeWidth="3"/>
    </g>,
    Drinks: <g transform="rotate(10 14 14)">
      <path d="m13 10 3-8h5" fill="none"/>
      <path d="M6 9h16l-2 17H8Z" fill="#f67a4b"/>
      <path d="M7 14h14l-1 7H8Z" fill="#ffe6bd"/>
      <rect x="4" y="7" width="20" height="3.5" rx="1" fill="#fff"/>
    </g>,
    Desserts: <>
      <path d="M3 13 20 6q5 2 5 9v8H3Z" fill="#ffdb83"/>
      <path d="M3 18h22" stroke="#d75230" strokeWidth="2.5"/>
      <path d="M3 13 20 6q5 3 5 7Z" fill="#ff9aab"/>
      <circle cx="16" cy="6" r="3.5" fill="#f54e36"/>
    </>,
  };
  return <svg width="25" height="25" viewBox="0 0 28 28" stroke="#241c16" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" aria-hidden>{drawings[name]}</svg>;
}

export function OfferArt() {
  return <>
    <svg className="arrow" viewBox="0 0 110 67" fill="none" aria-hidden>
      <path d="M4 43C22 59 76 62 67 36C61 19 33 44 60 47C77 49 94 29 97 8M82 19 98 5l6 19" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <svg className="rays" viewBox="0 0 62 52" fill="currentColor" aria-hidden>
      <path d="M8 28Q-6 27 4 21q4-2 27 10ZM20 10q-6-11 4-8l16 23ZM47 21q-9-23 2-20 4 3-2 20Z"/>
    </svg>
    <svg className="sparkles" viewBox="0 0 68 75" fill="currentColor" aria-hidden>
      <path d="M22 16Q20 36 2 39q18 2 20 23 3-21 20-23-17-3-20-23M46 0q-1 13-12 15 11 1 12 15 2-14 13-15Q48 13 46 0"/>
    </svg>
  </>;
}
