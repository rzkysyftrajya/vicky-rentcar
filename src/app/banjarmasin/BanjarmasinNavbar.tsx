"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { banjarmasinBookingUrl } from "./banjarmasin-links";
import styles from "./banjarmasin.module.css";

const links = [
  { label: "Beranda", href: "/banjarmasin/" },
  { label: "Armada", href: "/banjarmasin/armada/" },
  { label: "Galeri", href: "/banjarmasin/galeri/" },
  { label: "FAQ", href: "/banjarmasin/faq/" },
];

const serviceLinks = [
  { label: "Sewa Hiace Banjarmasin", href: "/banjarmasin/layanan/sewa-hiace-banjarmasin/" },
  { label: "Sewa Alphard Banjarmasin", href: "/banjarmasin/layanan/sewa-alphard-banjarmasin/" },
  { label: "Antar Jemput Bandara", href: "/banjarmasin/layanan/antar-jemput-bandara/" },
];

export default function BanjarmasinNavbar() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 20);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header
      className={`${styles.navbar} ${isScrolled || menuOpen ? styles.navbarScrolled : ""} ${menuOpen ? styles.navbarMenuOpen : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
    <nav className={styles.navInner} aria-label="Navigasi Banjarmasin">
        <Link
          className={styles.brand}
          href="/banjarmasin/"
          aria-label="VICKY RENTCAR BANJARMASIN, beranda"
          onClick={closeMenu}
        >
          <Image src="/logoVRN.png" alt="" width={42} height={42} priority />
          <span>VICKY RENTCAR <strong>BANJARMASIN</strong></span>
        </Link>

        <div
          className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}
          id="banjarmasin-navigation"
        >
          {links.map(({ label, href }) => {
            const isActive = pathname === href.replace(/\/$/, "") || (href === "/banjarmasin/" && pathname === "/banjarmasin");
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={isActive ? styles.navLinkActive : undefined}
                onClick={closeMenu}
              >
                {label}
              </Link>
            );
          })}
          <div
            className={`${styles.servicesMenu} ${servicesOpen ? styles.servicesMenuOpen : ""}`}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                setServicesOpen(true);
              }
            }}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="banjarmasin-services-menu"
              aria-current={pathname.startsWith("/banjarmasin/layanan") ? "page" : undefined}
              className={pathname.startsWith("/banjarmasin/layanan") ? styles.navLinkActive : undefined}
              onClick={() => {
                setServicesOpen((open) =>
                  window.matchMedia("(hover: none)").matches ? !open : true,
                );
              }}
            >
              Layanan <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div className={styles.servicesDropdown} id="banjarmasin-services-menu">
              <Link
                href="/banjarmasin/layanan/"
                aria-current={pathname === "/banjarmasin/layanan" ? "page" : undefined}
                onClick={closeMenu}
              >
                Semua layanan
              </Link>
              {serviceLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href.replace(/\/$/, "") ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <a
            className={styles.mobileCta}
            href={banjarmasinBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Konsultasi WhatsApp
          </a>
        </div>

        <a
          className={styles.navCta}
          href={banjarmasinBookingUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Konsultasi WhatsApp <span aria-hidden="true">↗</span>
        </a>

        <button
          className={styles.menuToggle}
          type="button"
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menuOpen}
          aria-controls="banjarmasin-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
