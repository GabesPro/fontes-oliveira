/* =========================================================
   FONTES OLIVEIRA ADVOCACIA
   Etapa 1: navegação mobile e comportamentos básicos.
========================================================= */

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");

function closeMenu() {
  if (!menuButton || !mainNav) return;

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Abrir menu");
  mainNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    mainNav.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Fecha o menu com a tecla Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // Se a janela voltar ao tamanho de desktop, remove o estado do menu mobile.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
  });
}

// Nesta etapa o formulário é apenas estrutural.
// A integração real de envio será feita na etapa de funcionalidades.
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("O formulário ainda será conectado na etapa de funcionalidades.");
  });
}
