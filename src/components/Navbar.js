"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Battlepass', path: '/battlepass' },
  { label: 'Agents', path: '/agents' },
  { label: 'Career', path: '/career' },
  { label: 'Collection', path: '/collection' },
  { label: 'Store', path: '/store' },
];

export default function Navbar() {
  const pathname = usePathname();

  /* Quick helper to match root or exact path */
  const isActive = (path) => {
    if (path === '/' && pathname !== '/') return false;
    return pathname.startsWith(path);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navLeft}>
        <div className={styles.logo}>V</div>
      </div>
      
      <ul className={styles.navLinks}>
        {navItems.map((item) => (
          <li 
            key={item.path} 
            className={`${styles.navItem} ${isActive(item.path) ? styles.active : ''}`}
          >
            <Link href={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>

      <div className={styles.navRight}>
        <div className={styles.currency}>
          <div className={styles.currencyItem}>
            <span className={styles.currencyIconVP}>V</span>
            <span>1,337</span>
          </div>
          <div className={styles.currencyItem}>
            <span className={styles.currencyIconRad}>R</span>
            <span>40</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
