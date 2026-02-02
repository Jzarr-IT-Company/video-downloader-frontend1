import React from "react";
import { IconType } from "react-icons";
import { useNavigate } from "react-router-dom";
import styles from "./PlatformCard.module.css";

interface PlatformCardProps {
  name: string;
  Icon: IconType;
}

const PlatformCard: React.FC<PlatformCardProps> = ({ name, Icon }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/${name.toLowerCase()}`);
  };

  return (
    <div
      className={styles.platformCard}
      tabIndex={0}
      aria-label={name}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === "Enter") handleClick(); }}
      role="button"
    >
      <Icon size={36} className={styles.icon} aria-hidden="true" />
      <span className={styles.platformName}>{name}</span>
    </div>
  );
};

export default PlatformCard;
