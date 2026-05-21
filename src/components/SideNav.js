"use client";

import Link from 'next/link';
import styles from './SideNav.module.css';

const navItems = [
  { label: 'PLAY',       path: '/play' },
  { label: 'PROJECTS',   path: '/projects' },
  { label: 'CAREER',     path: '/career' },
  { label: 'SKILLS',     path: '/skills' },
  { label: 'COLLECTION', path: '/collection' },
  { label: 'ABOUT',      path: '/about' },
  { label: 'CONTACT',    path: '/contact' },
];

export default function SideNav() {
  return (
    <nav className={styles.sideNav}>
      <div className={styles.logoBlock}>
        <div className={styles.vLogo}>V25</div>
        <div className={styles.actInfo}>V25 // ACT VI</div>
      </div>

      <ul className={styles.navList}>
        {navItems.map((item) => {
          const isPlay = item.label === 'PLAY';
          return (
            <li key={item.path} className={`${styles.navItem} ${isPlay ? styles.playItem : ''}`}>
              <div className={styles.bullet}></div>
              <Link href={item.path}>{item.label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
