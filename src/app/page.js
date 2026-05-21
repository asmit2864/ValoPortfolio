import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.homeContainer}>
        {/* Right side cards container pushed to the right */}
        <div className={styles.rightCards}>
           
           {/* Card 1: Featured Collection */}
           <div className={`${styles.card} ${styles.featuredCard}`}>
              <div className={styles.cardInfo}>
                 <div className={styles.cardTitle}>FEATURED</div>
                 <div className={styles.cardSub}>COLLECTION</div>
              </div>
           </div>

           {/* Card 2: VCT */}
           <div className={`${styles.card} ${styles.vctCard}`}>
              <div className={styles.cardInfoVct}>
                 <div className={styles.vctDesc}>VCT 2026 SEASON START: EYNTK <span className={styles.externalLink}>↗</span></div>
                 <div className={styles.dots}>
                    <span className={styles.dotActive}></span>
                    <span className={styles.dot}></span>
                    <span className={styles.dot}></span>
                 </div>
              </div>
           </div>

           {/* Card 3: Patch Notes */}
           <button className={styles.patchNotesBtn}>
              PATCH NOTES (11.11)
           </button>
        </div>
    </div>
  );
}
