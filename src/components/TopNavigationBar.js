'use client';

import Link from "next/link";
import { AiFillHome } from "react-icons/ai";
import { BsController } from "react-icons/bs";
import { FaFolderOpen, FaLightbulb, FaUser, FaEnvelope } from "react-icons/fa";
import { FiSettings } from "react-icons/fi";
import styles from "./TopNavigationBar.module.css";
import { usePathname } from "next/navigation";

export default function TopNavigationBar() {
  const pathname = usePathname();

  return (
    <div className={styles.topBarContainer}>
      <div className={styles.leftSection}>
        {/* Back Button (Exact Valorant Style) */}
        <Link href="/" className={styles.backButton}>
          <div className={styles.backLine}></div>
          <div className={styles.backArrow}></div>
        </Link>

        {/* Divider / Spacer */}
        <div className={styles.spacer}></div>

        {/* Global Navigation Icons */}
        <div className={styles.navBlock}>
          <Link href="/" className={`${styles.navItem} ${pathname === '/' ? styles.navActive : ''}`}>
            <AiFillHome className={styles.iconElement} />
            <div className={styles.activeIndicator} />
          </Link>
          <Link href="/play" className={`${styles.navItem} ${pathname.startsWith('/play') ? styles.navActive : ''}`}>
            <BsController className={styles.iconElement} />
            <div className={styles.activeIndicator} />
          </Link>
          <Link href="/projects" className={`${styles.navItem} ${pathname.startsWith('/projects') ? styles.navActive : ''}`}>
            <FaFolderOpen className={styles.iconElement} />
            <div className={styles.activeIndicator} />
          </Link>
          <Link href="/skills" className={`${styles.navItem} ${pathname.startsWith('/skills') ? styles.navActive : ''}`}>
            <FaLightbulb className={styles.iconElement} />
            <div className={styles.activeIndicator} />
          </Link>
          <Link href="/about" className={`${styles.navItem} ${pathname.startsWith('/about') ? styles.navActive : ''}`}>
            <FaUser className={styles.iconElement} />
            <div className={styles.activeIndicator} />
          </Link>
          <Link href="/contact" className={`${styles.navItem} ${pathname.startsWith('/contact') ? styles.navActive : ''}`}>
            <FaEnvelope className={styles.iconElement} />
            <div className={styles.activeIndicator} />
          </Link>
        </div>
      </div>

      <div className={styles.rightSection}>
         {/* Settings Icon is handled globally by ClientChrome so we leave this empty to push space */}
      </div>
    </div>
  );
}
