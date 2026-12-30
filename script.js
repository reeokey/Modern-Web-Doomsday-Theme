/* ==============================================================
   DOOM ARCHIVE — SCRIPT INTERAKTIF
   Semua interaksi dibuat dengan JavaScript murni (ES6+).
   Copyright by RevaldiOkey
   ============================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // A. Aktifkan ikon Lucide pada seluruh elemen yang memakai atribut data-lucide.
  if (window.lucide) window.lucide.createIcons();

  // B. Menu navigasi mobile: buka/tutup panel saat tombol disentuh.
  const menuButton = document.getElementById("menuButton");
  const mainNav = document.getElementById("mainNav");
  const navItems = document.querySelectorAll(".nav-item");

  const closeMenu = () => {
    mainNav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  };

  menuButton?.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(opened));
    menuButton.innerHTML = opened ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
    if (window.lucide) window.lucide.createIcons();
  });

  navItems.forEach(item => item.addEventListener("click", closeMenu));

  // C. Animasi reveal: elemen muncul ketika masuk ke area pandang.
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

  // D. Bar progres di bagian atas menunjukkan posisi scroll halaman.
  const scrollProgress = document.getElementById("scrollProgress");
  let scrollQueued = false;

  const updateScrollProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
    scrollQueued = false;
  };

  window.addEventListener("scroll", () => {
    if (!scrollQueued) {
      window.requestAnimationFrame(updateScrollProgress);
      scrollQueued = true;
    }
  }, { passive: true });
  updateScrollProgress();

  // E. Isi garis timeline mengikuti posisi scroll pengunjung.
  const timeline = document.querySelector(".timeline-wrap");
  const timelineFill = document.getElementById("timelineFill");
  let timelineQueued = false;

  const updateTimeline = () => {
    if (!timeline || !timelineFill) return;
    const bounds = timeline.getBoundingClientRect();
    const startPoint = window.innerHeight * 0.78;
    const totalDistance = Math.max(1, bounds.height - window.innerHeight * 0.2);
    const progress = Math.max(0, Math.min(1, (startPoint - bounds.top) / totalDistance));
    timelineFill.style.height = `${progress * 100}%`;
    timelineQueued = false;
  };

  window.addEventListener("scroll", () => {
    if (!timelineQueued) {
      window.requestAnimationFrame(updateTimeline);
      timelineQueued = true;
    }
  }, { passive: true });
  updateTimeline();

  // F. Tandai menu navigasi sesuai section yang sedang terlihat.
  const observedSections = document.querySelectorAll("main section[id]");
  const activeSectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navItems.forEach(link => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
      });
    });
  }, { rootMargin: "-38% 0px -52% 0px" });

  observedSections.forEach(section => activeSectionObserver.observe(section));

  // G. Tutup menu mobile ketika pengunjung menekan area di luar navigasi.
  document.addEventListener("click", event => {
    if (!mainNav || !menuButton || !mainNav.classList.contains("open")) return;
    const insideNavigation = mainNav.contains(event.target) || menuButton.contains(event.target);
    if (!insideNavigation) closeMenu();
  });

  // H. Efek parallax ringan pada gambar hero untuk perangkat dengan pointer.
  const heroImage = document.querySelector(".hero-image");
  if (heroImage && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("pointermove", event => {
      const x = (event.clientX / window.innerWidth - 0.5) * 7;
      const y = (event.clientY / window.innerHeight - 0.5) * 7;
      heroImage.style.backgroundPosition = `calc(50% + ${x}px) calc(34% + ${y}px)`;
    }, { passive: true });
  }
});