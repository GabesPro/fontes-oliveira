/* =========================================================
   FONTES OLIVEIRA ADVOCACIA
   Navegação acessível e contatos configuráveis.
   Preencha os dados oficiais antes de publicar.
========================================================= */

const SITE_CONFIG = {
  // Informe o e-mail oficial que receberá as mensagens do formulário.
  contactEmail: "",
  // Informe somente números: código do país + DDD + telefone. Ex.: 5579999999999
  whatsappNumber: ""
};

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

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
  });
}

// Configure contact links only when verified official details are provided.
const configuredEmail = SITE_CONFIG.contactEmail.trim();
const configuredWhatsApp = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
const emailLink = document.querySelector("[data-contact-email]");
const phoneLink = document.querySelector("[data-contact-phone]");

if (emailLink && configuredEmail) {
  emailLink.href = `mailto:${configuredEmail}`;
  emailLink.textContent = configuredEmail;
}

if (phoneLink && configuredWhatsApp) {
  const localNumber = configuredWhatsApp.startsWith("55") ? configuredWhatsApp.slice(2) : configuredWhatsApp;
  phoneLink.href = `tel:+${configuredWhatsApp}`;
  phoneLink.textContent = `+${configuredWhatsApp.slice(0, 2)} (${localNumber.slice(0, 2)}) ${localNumber.slice(2)}`;
}

if (configuredWhatsApp) {
  const whatsappUrl = `https://wa.me/${configuredWhatsApp}?text=${encodeURIComponent("Olá! Gostaria de obter informações sobre os serviços jurídicos da Fontes Oliveira Advocacia.")}`;
  document.querySelectorAll("[data-whatsapp-link], [data-whatsapp-float], [data-footer-whatsapp]").forEach((link) => {
    link.href = whatsappUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.hidden = false;
  });
}

// Sem backend ou serviço externo: o formulário prepara um e-mail no aplicativo do visitante.
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  const status = contactForm.querySelector("[data-form-status]");
  const fields = {
    nome: contactForm.querySelector("#nome"),
    email: contactForm.querySelector("#email"),
    mensagem: contactForm.querySelector("#mensagem")
  };

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    const invalidField = Object.values(fields).find((field) => !field || !field.checkValidity());
    if (invalidField) {
      invalidField?.reportValidity();
      status.textContent = "Revise os campos destacados antes de continuar.";
      status.dataset.state = "error";
      return;
    }

    if (!configuredEmail) {
      status.textContent = "O e-mail oficial do escritório ainda não foi configurado. Preencha SITE_CONFIG.contactEmail no arquivo script.js antes de publicar.";
      status.dataset.state = "error";
      return;
    }

    const subject = encodeURIComponent("Contato pelo site — Fontes Oliveira Advocacia");
    const body = encodeURIComponent(
      `Nome: ${fields.nome.value.trim()}\nE-mail: ${fields.email.value.trim()}\n\nMensagem:\n${fields.mensagem.value.trim()}`
    );
    status.textContent = "Abrindo seu aplicativo de e-mail. Revise e envie a mensagem por lá.";
    status.dataset.state = "success";
    window.location.href = `mailto:${configuredEmail}?subject=${subject}&body=${body}`;
  });
}
