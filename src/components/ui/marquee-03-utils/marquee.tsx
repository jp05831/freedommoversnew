import type { ReactNode } from "react";
import styles from "./marquee.module.css";

type Props = {
  children: ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  vertical?: boolean;
  className?: string;
};

export function Marquee({ children, reverse, pauseOnHover, vertical, className = "" }: Props) {
  return (
    <div className={`${styles.viewport} ${className}`} data-vertical={vertical} data-hover={pauseOnHover}>
      <div className={styles.track} data-reverse={reverse}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  );
}
