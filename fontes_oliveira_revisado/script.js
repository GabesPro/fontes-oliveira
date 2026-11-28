/* =========================================================
   FONTES OLIVEIRA ADVOCACIA
   Navegação acessível e contatos configuráveis.
   Preencha os dados oficiais antes de publicar.
========================================================= */

const SITE_CONFIG = {
  // Identificadores públicos do EmailJS. Configure no painel do serviço.
  // A chave pública pode ser exposta no navegador; nunca coloque a chave privada aqui.
  emailJs: {
    publicKey: "FDG0t594h4u6WzLWE",
    serviceId: "service_ac6a1wu",
    templateId: "template_phrxa5y"
  },
  // E-mail/telefone institucionais só devem ser preenchidos após confirmação oficial.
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

// Formulário de contato — envio real via EmailJS (configuração no painel do serviço).
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  const status = contactForm.querySelector("[data-form-status]");
  const submitButton = contactForm.querySelector("[data-form-submit]");
  const originalButtonText = submitButton?.innerHTML || "Enviar mensagem";
  const fields = {
    nome: contactForm.querySelector("#nome"),
    email: contactForm.querySelector("#email"),
    telefone: contactForm.querySelector("#telefone"),
    mensagem: contactForm.querySelector("#mensagem")
  };

  const emailJsConfig = SITE_CONFIG.emailJs;
  const isEmailJsConfigured = Object.values(emailJsConfig).every((value) =>
    typeof value === "string" && value.trim() && !value.startsWith("SUA_") && !value.startsWith("SEU_")
  );

  function showFormStatus(message, state) {
    status.textContent = message;
    status.dataset.state = state;
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    status.removeAttribute("data-state");

    const invalidField = Object.values(fields).find((field) => !field || !field.checkValidity());
    if (invalidField) {
      invalidField?.reportValidity();
      showFormStatus("Revise os campos obrigatórios antes de enviar.", "error");
      return;
    }

    if (!isEmailJsConfigured) {
      showFormStatus("A integração de envio ainda não foi configurada. Conclua a configuração do EmailJS indicada no guia do projeto.", "error");
      return;
    }

    if (!window.emailjs || typeof window.emailjs.sendForm !== "function") {
      showFormStatus("Não foi possível carregar o serviço de envio. Verifique sua conexão e tente novamente.", "error");
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Enviando...";
      submitButton.setAttribute("aria-busy", "true");
    }

    try {
      await window.emailjs.sendForm(
        emailJsConfig.serviceId.trim(),
        emailJsConfig.templateId.trim(),
        contactForm,
        {
          publicKey: emailJsConfig.publicKey.trim(),
          limitRate: { id: "fontes-oliveira-contact-form", throttle: 10000 }
        }
      );
      showFormStatus("Mensagem enviada com sucesso. Obrigado pelo contato!", "success");
      contactForm.reset();
    } catch (error) {
      console.error("Falha no envio do formulário:", error);
      showFormStatus("Não foi possível enviar sua mensagem agora. Tente novamente em instantes.", "error");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonText;
        submitButton.removeAttribute("aria-busy");
      }
    }
  });
}


// Aviso de segurança: reapresenta 30 dias após a confirmação do visitante.
// A inicialização também funciona caso este script seja carregado sem defer.
(() => {
  const STORAGE_KEY = "fontesOliveira.securityNotice.dismissedAt";
  const DISPLAY_INTERVAL_MS = 30 * 24 * 60 * 60 * 1000;

  function initializeSecurityNotice() {
    const dialog = document.getElementById("security-modal");
    const continueButton = document.getElementById("security-modal-continue");
    if (!dialog || !continueButton) return;

    function hasRecentDismissal() {
      try {
        const rawValue = window.localStorage.getItem(STORAGE_KEY);
        if (rawValue === null) return false;
        const dismissedAt = Number(rawValue);
        const elapsed = Date.now() - dismissedAt;
        // Timestamp inválido ou no futuro não pode bloquear o aviso.
        return Number.isFinite(dismissedAt) && dismissedAt > 0 &&
          elapsed >= 0 && elapsed < DISPLAY_INTERVAL_MS;
      } catch (error) {
        // Sem acesso ao armazenamento, prioriza exibir o aviso.
        return false;
      }
    }

    function rememberDismissal() {
      try {
        window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch (error) {
        // O fechamento não depende de o navegador permitir armazenamento.
      }
    }

    function closeNotice() {
      if (dialog.open) {
        if (typeof dialog.close === "function") dialog.close();
        else dialog.removeAttribute("open");
      }
      rememberDismissal();
    }

    continueButton.addEventListener("click", closeNotice);
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeNotice();
    });

    if (hasRecentDismissal()) return;

    // O dialog é aberto após o DOM estar pronto; showModal coloca-o na top layer.
    try {
      if (!dialog.open && typeof dialog.showModal === "function") {
        dialog.showModal();
      } else if (!dialog.open) {
        // Fallback para navegadores sem suporte ao método showModal.
        dialog.setAttribute("open", "");
      }
    } catch (error) {
      // Fallback defensivo caso showModal falhe por estado inesperado.
      if (!dialog.open) dialog.setAttribute("open", "");
      console.error("Não foi possível abrir o aviso de segurança como modal:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeSecurityNotice, { once: true });
  } else {
    initializeSecurityNotice();
  }
})();
