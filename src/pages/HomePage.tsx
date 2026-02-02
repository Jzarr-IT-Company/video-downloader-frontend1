import React from "react";
import SupportedPlatforms from "../components/SupportedPlatforms";
import styles from "./HomePage.module.css";
import DownloadForm from "../components/DownloadForm";
import FAQ from "../components/FAQ"; // Import the FAQ component

const HomePage: React.FC = () => (
  <div className={styles.homeContainer}>
    <section className={styles.hero}>
      <h1>Download Videos from Anywhere</h1>
      <p>Fast, free, and easy video downloads from your favorite platforms.</p>
    </section>
    <SupportedPlatforms />
    <div className={styles.downloadFormWrapper}>
      <DownloadForm />
    </div>
    <section className={styles.faqSection}>
      <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
      <p className={styles.faqSubtitle}>
        If you can't find an answer that you're looking for, feel free to drop us a line.
      </p>
      <div className={styles.faqActions}>
        <a href="/about" className={styles.faqActionBtn}>About the company</a>
        <a href="/contact" className={styles.faqActionBtn}>Contact support</a>
        <a href="/howto" className={styles.faqActionBtn}>Visit help center</a>
      </div>
      <FAQ />
    </section>
    {/* <section className={styles.howItWorks}>
      <h2>How it works</h2>
      <p>Paste a link, choose format and quality, and download instantly.</p>
      <div className={styles.noticeBox}>
        <div className={styles.noticeContent}>
          <div className={styles.noticeHeader}>
            <strong>Video Downloader Online</strong>
          </div>
          <div className={styles.noticeLinks}>
            <a href="/howto">How to Download Videos</a> |{" "}
            <a href="/terms">Terms of Use</a> |{" "}
            <a href="/privacy">Privacy Policy</a> |{" "}
            <a href="/contact">Contact us</a> |{" "}
            <a href="/about">About</a>
          </div>
          <div className={styles.noticeText}>
            <span>
              This service does not host any videos on its servers. All videos that you download are hosted on the original platform's CDNs.
            </span>
            <br />
            <strong>
              This website is a Social Media Services website and is not associated by any means to any social media brand and doesn't have anything to do with their parent companies.{" "}
              <a href="/disclaimer">Read the full Disclaimer.</a>
            </strong>
          </div>
        </div>
      </div>
    </section> */}
  </div>
);

export default HomePage;
