import React, { useState } from "react";
import styles from "../pages/HomePage.module.css";

const faqs = [
  {
    q: "Who can use VideoDownloader?",
    a: "Anyone who wants to download videos from supported platforms like YouTube, Facebook, Instagram, TikTok, and more. No registration required.",
  },
  {
    q: "How do I get my downloaded video?",
    a: "After submitting a valid video link, click the download button. Once processed, a download link will appear for you to save the file.",
  },
  {
    q: "Is there a fee to use VideoDownloader?",
    a: "No, our service is completely free for all users.",
  },
  {
    q: "Is VideoDownloader safe and reliable?",
    a: "Yes, we do not store any videos on our servers. All downloads are processed securely and files are served directly from the original platforms.",
  },
  {
    q: "Which platforms are supported?",
    a: "We support YouTube, Facebook, Twitter, Instagram, TikTok, LinkedIn, Dailymotion, Pinterest, and more.",
  },
  {
    q: "Can I download audio only?",
    a: "Yes, select MP3 format in the download form to extract audio from supported videos.",
  },
  {
    q: "Do I need to install anything?",
    a: "No installation required. Everything works online in your browser.",
  },
  {
    q: "How do I contact support?",
    a: "Use our contact page to reach out for help or feedback.",
  },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0); // First question open by default

  return (
    <div className={styles.faqList}>
      {faqs.map((faq, idx) => (
        <div key={idx} className={styles.faqItem}>
          <button
            className={`${styles.faqQuestionBtn} ${open === idx ? styles.faqQuestionBtnActive : ""}`}
            onClick={() => setOpen(open === idx ? null : idx)}
            aria-expanded={open === idx}
            aria-controls={`faq-answer-${idx}`}
          >
            {faq.q}
            <span className={styles.faqArrow}>
              {open === idx ? "▲" : "▼"}
            </span>
          </button>
          {open === idx && (
            <div
              id={`faq-answer-${idx}`}
              className={styles.faqAnswer}
            >
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQ;
