import React from "react";
import PlatformCard from "./PlatformCard";
import { FaYoutube, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPinterest } from "react-icons/fa";
import { SiTiktok, SiDailymotion } from "react-icons/si";
import styles from "./SupportedPlatforms.module.css";

const platforms = [
  { name: "YouTube", Icon: FaYoutube },
  { name: "Facebook", Icon: FaFacebook },
  { name: "Twitter", Icon: FaTwitter },
  { name: "Instagram", Icon: FaInstagram },
  { name: "TikTok", Icon: SiTiktok },
  { name: "LinkedIn", Icon: FaLinkedin },
  { name: "Dailymotion", Icon: SiDailymotion },
  { name: "Pinterest", Icon: FaPinterest },
];

const SupportedPlatforms: React.FC = () => (
  <section className={styles.platformsSection} aria-label="Supported Platforms">
    <div className={styles.platformsGrid}>
      {platforms.map((p) => (
        <PlatformCard key={p.name} name={p.name} Icon={p.Icon} />
      ))}
    </div>
  </section>
);

export default SupportedPlatforms;
