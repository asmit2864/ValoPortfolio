"use client";

import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaEnvelope, FaExternalLinkAlt } from 'react-icons/fa';
import styles from './RightSidebar.module.css';

const socials = [
  {
    icon: FaGithub,
    name: 'GitHub',
    handle: 'github.com/asmit',
    href: 'https://github.com',
    color: '#ece8e1',
  },
  {
    icon: FaLinkedin,
    name: 'LinkedIn',
    handle: 'in/asmit',
    href: 'https://linkedin.com',
    color: '#0a66c2',
  },
  {
    icon: FaInstagram,
    name: 'Instagram',
    handle: '@asmit',
    href: 'https://instagram.com',
    color: '#e1306c',
  },
  {
    icon: FaTwitter,
    name: 'Twitter',
    handle: '@asmit',
    href: 'https://twitter.com',
    color: '#1da1f2',
  },
  {
    icon: FaEnvelope,
    name: 'Email',
    handle: 'asmit@mail.com',
    href: 'mailto:asmit@mail.com',
    color: '#ff4655',
  },
];

export default function RightSidebar() {
  return (
    <aside className={styles.sidebar}>
      {/* ── Profile Header ── */}
      <div className={styles.profileRow}>
        <div className={styles.avatarBox}>
          <img
            src="https://i.pravatar.cc/150?img=11"
            alt="Profile"
            className={styles.avatarImg}
          />
        </div>
        <div className={styles.profileInfo}>
          <span className={styles.profileName}>ASMIT KUMAR</span>
          <span className={styles.profileStatus}>Web Developer</span>
        </div>
      </div>

      {/* ── Section Divider ── */}
      <div className={styles.sectionDivider}>
        <span className={styles.sectionLabel}>SOCIALS</span>
      </div>

      {/* ── Social Rows ── */}
      {socials.map(({ icon: Icon, name, handle, href, color }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialRow}
        >
          <div className={styles.iconBox}>
            <Icon className={styles.icon} style={{ color }} />
          </div>
          <div className={styles.socialInfo}>
            <span className={styles.socialName}>{name}</span>
            <span className={styles.socialHandle}>{handle}</span>
          </div>
          <FaExternalLinkAlt className={styles.linkIcon} />
        </a>
      ))}
    </aside>
  );
}
