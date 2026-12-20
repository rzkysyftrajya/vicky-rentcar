import type { ReactNode } from "react";
import BalikpapanSamarindaNavbar from "./BalikpapanSamarindaNavbar";
import styles from "./balikpapan-samarinda.module.css";

export default function BalikpapanSamarindaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={styles.routeLayout}>
      <BalikpapanSamarindaNavbar />
      {children}
    </div>
  );
}
