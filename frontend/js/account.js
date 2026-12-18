let accountUser = null;
let accountMenuOpen = false;
let accountCallbacks = {};

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const checkbox = document.getElementById("theme-switch");
  const dark = theme === "dark";
  checkbox.checked = dark;
  const toggle = document.getElementById("theme-toggle");
  toggle.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
  const isSpanish = (window.PasspointsCurrentLanguage || "es") === "es";
  toggle.setAttribute(
    "aria-label",
    dark
      ? isSpanish ? "Cambiar a modo claro" : "Switch to light mode"
      : isSpanish ? "Cambiar a modo oscuro" : "Switch to dark mode",
  );
  toggle.title = dark
    ? isSpanish ? "Modo claro" : "Light mode"
    : isSpanish ? "Modo oscuro" : "Dark mode";
  localStorage.setItem("passpoints-theme", theme);
  updateThemeLabel();
}

function initializeAccount(callbacks) {
  accountCallbacks = callbacks;
  const mount = document.getElementById("account-mount");
  const trigger = document.getElementById("account-trigger");
  const panel = document.getElementById("account-panel");
  const savedTheme = localStorage.getItem("passpoints-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)")
    .matches
    ? "dark"
    : "light";
  applyTheme(
    savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : preferredTheme,
  );
  trigger.addEventListener("click", () => setAccountMenuOpen(!accountMenuOpen));
  document.addEventListener("click", (event) => {
    if (accountMenuOpen && !mount.contains(event.target))
      setAccountMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setAccountMenuOpen(false);
      closeAccountDialog();
    }
  });
  panel.addEventListener("click", (event) => {
    const action = event.target.closest("[data-account-action]")?.dataset
      .accountAction;
    if (!action) return;
    if (action === "appearance") {
      const theme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      accountCallbacks.onThemeChange(theme);
      updateThemeLabel();
      return;
    }
    setAccountMenuOpen(false);
    showAccountDialog(action);
  });
  document
    .getElementById("account-logout")
    .addEventListener("click", accountCallbacks.onLogout);
  document.getElementById("account-dialog").addEventListener("click", (event) => {
    if (event.target.closest("[data-close-account]")) closeAccountDialog();
    const action = event.target.closest("[data-security-action]")?.dataset.securityAction;
    if (action === "evaluate") {
      Promise.resolve(accountCallbacks.onEvaluateSecurity?.()).then(() => {
        if (!document.getElementById("account-dialog").hidden)
          showAccountDialog("security");
      });
    } else if (action === "change") {
      closeAccountDialog();
      accountCallbacks.onChangePassword?.();
    }
  });
  updateThemeLabel();
}

function setAccountMenuOpen(open) {
  accountMenuOpen = open;
  const panel = document.getElementById("account-panel");
  const trigger = document.getElementById("account-trigger");
  panel.hidden = !open;
  trigger.setAttribute("aria-expanded", String(open));
}

function closeAccountMenu() {
  if (document.getElementById("account-panel")) setAccountMenuOpen(false);
}

function updateAccountUser(user) {
  accountUser = user;
  if (!user) return;
  const initial = user.username.trim().charAt(0).toLocaleUpperCase("es");
  document.getElementById("account-avatar").textContent = initial;
  document.getElementById("account-panel-avatar").textContent = initial;
  document.getElementById("account-trigger-name").textContent = user.username;
  document.getElementById("account-name").textContent = user.username;
  document.getElementById("account-email").textContent = user.email ?? "";
  updateThemeLabel();
}

function updateThemeLabel() {
  const label = document.getElementById("account-theme-label");
  if (label) {
    const isDark = document.documentElement.dataset.theme === "dark";
    const currentLanguage = window.PasspointsCurrentLanguage || "es";
    label.textContent =
      currentLanguage === "es"
        ? (isDark ? "Claro" : "Oscuro")
        : (isDark ? "Light" : "Dark");
  }
}

function showAccountDialog(action) {
  const dialog = document.getElementById("account-dialog");
  const title = document.getElementById("account-dialog-title");
  const content = document.getElementById("account-dialog-content");
  const titles = {
    profile: window.PasspointsCurrentLanguage === "es" ? "Mi perfil" : "My profile",
    security: window.PasspointsCurrentLanguage === "es" ? "Seguridad" : "Security",
    about: window.PasspointsCurrentLanguage === "es" ? "Acerca de Passpoints" : "About Passpoints",
  };
  title.textContent = titles[action];
  content.replaceChildren();

  if (action === "profile") {
    const details = document.createElement("dl");
    details.className = "profile-details";
    for (const [label, value] of [
      [window.PasspointsCurrentLanguage === "es" ? "Nombre" : "Name", accountUser.username],
      [window.PasspointsCurrentLanguage === "es" ? "Correo electrónico" : "Email", accountUser.email],
    ]) {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      row.append(term, description);
      details.appendChild(row);
    }
    content.appendChild(details);
    appendSecurityPanel(content);
  } else {
    const paragraphs =
      action === "security"
        ? [
            window.PasspointsCurrentLanguage === "es"
              ? "Tu cuenta utiliza autenticación gráfica con una imagen y cinco puntos en un orden específico."
              : "Your account uses graphical authentication with one image and five points in a specific order.",
            window.PasspointsCurrentLanguage === "es"
              ? "El análisis de seguridad se guarda asociado a la contraseña gráfica vigente."
              : "The security analysis is stored with the current graphical credential.",
          ]
        : [
            window.PasspointsCurrentLanguage === "es"
              ? "Passpoints es un proyecto de investigación sobre autenticación gráfica y análisis de patrones de selección."
              : "Passpoints is a research project on graphical authentication and selection pattern analysis.",
          ];
    paragraphs.forEach((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      content.appendChild(paragraph);
    });
    if (action === "security") appendSecurityPanel(content);
  }
  dialog.hidden = false;
  dialog.querySelector(".account-dialog-close").focus();
}

function appendSecurityPanel(content) {
  const isSpanish = window.PasspointsCurrentLanguage === "es";
  const state = window.currentUserState?.securityStatus;
  const panel = document.createElement("section");
  panel.className = "profile-security";
  const heading = document.createElement("h3");
  heading.textContent = isSpanish ? "Evaluación de la contraseña gráfica" : "Graphical-password evaluation";
  const status = document.createElement("p");
  status.className = "profile-security-state";
  status.textContent = state?.status === "strong"
    ? (isSpanish ? "Contraseña aprobada y segura" : "Password approved and secure")
    : state?.status === "weak"
      ? (isSpanish ? "Se recomienda cambiar la contraseña" : "Password change recommended")
      : (isSpanish ? "Pendiente de evaluación" : "Evaluation pending");
  panel.append(heading, status);
  if (state?.evaluated_at) {
    const evaluated = document.createElement("p");
    evaluated.textContent = `${isSpanish ? "Última evaluación" : "Last evaluation"}: ${new Intl.DateTimeFormat(isSpanish ? "es" : "en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(state.evaluated_at))}`;
    panel.appendChild(evaluated);
  }
  if (state?.analysis?.explanation) {
    const analysis = document.createElement("p");
    analysis.textContent = state.analysis.explanation;
    panel.appendChild(analysis);
  }
  if (state?.status === "pending") {
    const evaluate = document.createElement("button");
    evaluate.type = "button";
    evaluate.dataset.securityAction = "evaluate";
    evaluate.className = "secondary-button";
    evaluate.textContent = isSpanish ? "Evaluar seguridad" : "Evaluate security";
    panel.appendChild(evaluate);
  }
  const change = document.createElement("button");
  change.type = "button";
  change.dataset.securityAction = "change";
  change.className = "secondary-button";
  change.textContent = isSpanish ? "Cambiar contraseña gráfica" : "Change graphical password";
  panel.appendChild(change);
  content.appendChild(panel);
}

function closeAccountDialog() {
  const dialog = document.getElementById("account-dialog");
  if (dialog) dialog.hidden = true;
}
