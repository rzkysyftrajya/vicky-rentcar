import type { ReactNode } from "react";
import Image from "next/image";
import BanjarmasinAssistant from "./BanjarmasinAssistant";
import BanjarmasinNavbar from "./BanjarmasinNavbar";
import { banjarmasinBookingUrl } from "./banjarmasin-links";
import styles from "./banjarmasin.module.css";

export default function BanjarmasinLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      <BanjarmasinNavbar />
      {children}
      <BanjarmasinAssistant />
      <a
        className={styles.whatsappFloat}
        href={banjarmasinBookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat dengan Vicky Rentcar Banjarmasin melalui WhatsApp"
      >
        <Image src="/icon/wa.png" alt="" width={32} height={32} />
      </a>
    </div>
  );
}
