import styles from "./splash.module.css";

export function Splash() {
  return (
    <div className={styles.splash} aria-hidden="true">
      <div className={styles.brand}>
        <svg viewBox="0 0 108 72" fill="#fff8ea" stroke="#a91d11" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <g transform="translate(25 10) rotate(-7 29 27)">
            <g className={styles.base}>
              <path d="M7 37h44v3q0 9-10 9H17Q7 49 7 40Z"/>
              <rect x="5" y="30" width="48" height="10" rx="5" fill="#a91d11"/>
            </g>
            <path className={styles.cheese} fill="var(--yellow)" d="M9 28c-9 2-5 11 2 7s7-4 12 0 7 3 12-1 7-2 12 1 10-5 2-7Z"/>
            <g className={styles.bun}>
              <path d="M6 24Q7 3 29 3t23 21q0 4-5 4H11q-5 0-5-4Z"/>
              <path d="M19 15v2m18-2v2m-13 2q4 6 9 0" fill="none" strokeWidth="3"/>
            </g>
          </g>
          <g className={styles.sparks} stroke="none" fill="var(--yellow)">
            <path d="M17 28q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10M88 43q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7"/>
            <path d="M80 20Q85 5 89 9q2 2-9 11M84 25q15-10 15-5 0 3-15 5M75 15q-1-13 3-11 2 1-3 11"/>
          </g>
        </svg>
        Bun Club
      </div>
    </div>
  );
}
