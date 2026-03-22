'use client';

import React from 'react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon} />
        <span className={styles.logoText}>Antigravity Expenses</span>
      </div>
      <nav className={styles.nav}>
        <a href="#" className={`${styles.navItem} ${styles.active}`}>
          Dashboard
        </a>
        <a href="#" className={styles.navItem}>
          Analytics
        </a>
        <a href="#" className={styles.navItem}>
          Settings
        </a>
      </nav>
      <div className={styles.footer}>
        <div className={styles.avatar} />
        <div>
          <p className={styles.userName}>Sanjay Poojary</p>
          <p className={styles.userRole}>Pro Member</p>
        </div>
      </div>
    </div>
  );
}
