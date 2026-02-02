import React from "react";
import Navbar from "./Navbar";
import styles from "./Layout.module.css";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.layout}>
    <Navbar />
    <main className={styles.mainContent}>{children}</main>
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}>
          <span className={styles.footerLogo}>VideoDownloader</span>
          <span className={styles.footerTagline}>Download videos from all major platforms</span>
        </div>
        <nav className={styles.footerLinks}>
          <a href="/howto">How to Download Videos</a>
          <a href="/terms">Terms of Use</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/contact">Contact us</a>
          <a href="/about">About</a>
          <a href="/disclaimer">Disclaimer</a>
        </nav>
        <div className={styles.footerNoticeBox}>
          <p>
            <strong>Notice:</strong> This service does not host any videos on its servers. All videos you download are hosted on the original platform's CDNs.
          </p>
          <p>
            <strong>
              This website is a Social Media Services website and is not associated by any means to any social media brand and doesn't have anything to do with their parent companies.
            </strong>
          </p>
        </div>
      </div>
      <div className={styles.footerCopyright}>
        &copy; {new Date().getFullYear()} VideoDownloader. All rights reserved.
      </div>
    </footer>
  </div>
);

export default Layout;
