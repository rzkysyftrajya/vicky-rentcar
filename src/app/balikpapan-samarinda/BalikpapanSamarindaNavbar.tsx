"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { getTravelWhatsAppUrl } from "./travel-links";
import styles from "./balikpapan-samarinda.module.css";

const homePath = "/balikpapan-samarinda/";

const links = [
  { label: "Rute Perjalanan", href: "/balikpapan-samarinda/rute-perjalanan/" },
  { label: "Armada", href: "/balikpapan-samarinda/armada/" },
  { label: "FAQ", href: "/balikpapan-samarinda/faq/" },
] as const;

const serviceLinks = [
  { label: "Layanan Antarkota", href: "/balikpapan-samarinda/layanan/" },
  { label: "Rute Dua Arah", href: "/balikpapan-samarinda/rute-perjalanan/" },
  { label: "Proses Pemesanan", href: "/balikpapan-samarinda/proses-pemesanan/" },
] as const;

const contactUrl = getTravelWhatsAppUrl(
  "Halo Vicky Rentcar, saya ingin bertanya mengenai perjalanan Balikpapan–Samarinda."
);

function normalizedPath(pathname: string | null) {
  return pathname?.replace(/\/+$/, "") || "/";
}

function isActivePath(pathname: string, href: string) {
  const path = normalizedPath(pathname);
  const target = normalizedPath(href);
  return path === target || path.startsWith(`${target}/`);
}

export default function BalikpapanSamarindaNavbar() {
  const pathname = usePathname();
  const currentPath = normalizedPath(pathname);
  const servicesActive = serviceLinks.some(({ href }) =>
    isActivePath(currentPath, href)
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const closeNavigation = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header
      className={styles.travelNavbar}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeNavigation();
      }}
    >
      <Link
        className={styles.travelBrand}
        href={homePath}
        aria-label="Vicky Rentcar, beranda perjalanan Balikpapan–Samarinda"
        onClick={closeNavigation}
      >
        <Image
          src="/logoVRN.png"
          alt=""
          width={44}
          height={44}
          priority
          className={styles.travelBrandLogo}
        />
        <span>Vicky <strong>Rentcar</strong></span>
      </Link>

      <button
        className={styles.travelMenuToggle}
        type="button"
        aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
        aria-expanded={menuOpen}
        aria-controls="travel-navbar-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
      </button>

      <nav
        className={`${styles.travelNav} ${menuOpen ? styles.travelNavOpen : ""}`}
        id="travel-navbar-menu"
        aria-label="Navigasi Travel Balikpapan Samarinda"
      >
        <Link
          href={homePath}
          aria-current={currentPath === normalizedPath(homePath) ? "page" : undefined}
          className={currentPath === normalizedPath(homePath) ? styles.travelNavLinkActive : undefined}
          onClick={closeNavigation}
        >
          Beranda
        </Link>

        <div className={styles.travelDropdown}>
          <button
            className={`${styles.travelDropdownToggle} ${servicesActive ? styles.travelNavLinkActive : ""}`}
            type="button"
            aria-expanded={servicesOpen}
            aria-controls="travel-services-menu"
            onClick={() => setServicesOpen((open) => !open)}
          >
            Layanan
            <ChevronDown size={15} aria-hidden="true" />
          </button>
          {servicesOpen && (
            <div className={styles.travelDropdownMenu} id="travel-services-menu">
              {serviceLinks.map(({ label, href }) => {
                const active = isActivePath(currentPath, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={active ? styles.travelNavLinkActive : undefined}
                    onClick={closeNavigation}
                  >
                    {label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {links.map(({ label, href }) => {
          const active = isActivePath(currentPath, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={active ? styles.travelNavLinkActive : undefined}
              onClick={closeNavigation}
            >
              {label}
            </Link>
          );
        })}

        <a
          className={styles.travelCtaMobile}
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeNavigation}
        >
          Hubungi Kami
        </a>
      </nav>

      <a
        className={styles.travelCta}
        href={contactUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Hubungi Kami
      </a>
    </header>
  );
}
