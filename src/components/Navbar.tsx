import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar: React.FC = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen((prev) => !prev);
  const handleClose = () => setOpen(false);

  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <div className={styles.navbarContainer}>
        <div className={styles.logo}>
          <Link to="/" onClick={handleClose}>VideoDownloader</Link>
        </div>
        <button
          className={styles.hamburger}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={handleToggle}
        >
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
          <span className={styles.hamburgerBar}></span>
        </button>
        <ul
          className={`${styles.navList} ${open ? styles.navListOpen : ""}`}
        >
          <li>
            <Link
              to="/"
              className={location.pathname === "/" ? styles.active : ""}
              onClick={handleClose}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/download"
              className={location.pathname === "/download" ? styles.active : ""}
              onClick={handleClose}
            >
              Download
            </Link>
          </li>
          <li>
            <Link
              to="/howto"
              className={location.pathname === "/howto" ? styles.active : ""}
              onClick={handleClose}
            >
              How To
            </Link>
          </li>
          <li>
            <Link
              to="/blog"
              className={location.pathname === "/blog" ? styles.active : ""}
              onClick={handleClose}
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={location.pathname === "/about" ? styles.active : ""}
              onClick={handleClose}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={location.pathname === "/contact" ? styles.active : ""}
              onClick={handleClose}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
