function initializeHome() {
  const tabs = [...document.querySelectorAll("[data-feed-tab]")];
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => setFeedTab(tab.dataset.feedTab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].click();
      tabs[(index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].focus();
    });
  });
  document.getElementById("security-details-button").addEventListener("click", () => {
    const status = window.currentUserState?.securityStatus;
    if (status?.status === "pending") {
      window.evaluateSecurityFromFeed?.();
    } else {
      document.getElementById("credential-security-explanation").scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  });
  document.getElementById("credential-change-button").addEventListener("click", () => {
    window.startCredentialChange?.();
  });
  document.getElementById("login-history-more").addEventListener("click", () => {
    window.currentUserState.fullLoginHistory = true;
    renderAuthenticationHistory(window.currentUserState);
    document.getElementById("login-history-pagination").hidden = false;
  });
  document.getElementById("login-history-previous").addEventListener("click", () => {
    const state = window.currentUserState;
    if (state?.loginHistory?.page > 1) window.loadLoginHistoryPage?.(state.loginHistory.page - 1);
  });
  document.getElementById("login-history-next").addEventListener("click", () => {
    const state = window.currentUserState;
    if (state?.loginHistory && state.loginHistory.page * state.loginHistory.page_size < state.loginHistory.total) {
      window.loadLoginHistoryPage?.(state.loginHistory.page + 1);
    }
  });
  document.addEventListener("feed-statistics-updated", () => {
    if (window.currentUserState) renderAuthenticationStatistics(window.currentUserState);
  });
  const savedTab = sessionStorage.getItem("passpoints-feed-tab");
  setFeedTab(savedTab === "statistics" ? "statistics" : "main");
}

function setFeedTab(tabName) {
  const isStatistics = tabName === "statistics";
  sessionStorage.setItem("passpoints-feed-tab", isStatistics ? "statistics" : "main");
  document.querySelectorAll("[data-feed-tab]").forEach((tab) => {
    const selected = tab.dataset.feedTab === tabName;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  document.getElementById("feed-panel-main").hidden = isStatistics;
  document.getElementById("feed-panel-statistics").hidden = !isStatistics;
  document.getElementById("feed-panel-main").classList.toggle("is-active", !isStatistics);
  document.getElementById("feed-panel-statistics").classList.toggle("is-active", isStatistics);
}

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

function svgElement(name, attributes = {}) {
  const element = document.createElementNS(SVG_NAMESPACE, name);
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, String(value));
  });
  return element;
}

function renderRepetitionChart(history, isSpanish) {
  const chart = document.getElementById("repetition-chart");
  const title = isSpanish
    ? "Intentos y racha consecutiva"
    : "Attempts and consecutive streak";
  const description = isSpanish
    ? "Cada punto muestra la racha consecutiva después de un intento. Los puntos verdes son aciertos y los rojos son fallos. La línea superior marca la meta de tres."
    : "Each point shows the consecutive streak after an attempt. Green points are correct and red points are failures. The top line marks the goal of three.";
  chart.replaceChildren();
  chart.append(
    svgElement("title", { id: "repetition-chart-title" }),
    svgElement("desc", { id: "repetition-chart-description" }),
  );
  chart.querySelector("#repetition-chart-title").textContent = title;
  chart.querySelector("#repetition-chart-description").textContent =
    description;

  const attempts = history.attempts;
  const width = Math.max(640, 112 + Math.max(attempts.length - 1, 0) * 54);
  const top = 28;
  const bottom = 205;
  const left = 54;
  const right = width - 24;
  const xPosition = (index) =>
    attempts.length < 2
      ? left
      : left + (index / (attempts.length - 1)) * (right - left);
  const yPosition = (streak) => bottom - (streak / 3) * (bottom - top);

  chart.setAttribute("viewBox", `0 0 ${width} 260`);
  [0, 1, 2, 3].forEach((streak) => {
    const y = yPosition(streak);
    chart.appendChild(
      svgElement("line", {
        x1: left,
        x2: right,
        y1: y,
        y2: y,
        class: streak === 3 ? "chart-goal-line" : "chart-grid-line",
      }),
    );
    const label = svgElement("text", {
      x: left - 18,
      y: y + 4,
      class: "chart-axis-label",
      "text-anchor": "end",
    });
    label.textContent = String(streak);
    chart.appendChild(label);
  });

  chart.append(
    svgElement("line", {
      x1: left,
      x2: left,
      y1: top,
      y2: bottom,
      class: "chart-axis-line",
    }),
    svgElement("line", {
      x1: left,
      x2: right,
      y1: bottom,
      y2: bottom,
      class: "chart-axis-line",
    }),
  );

  if (attempts.length > 1) {
    const path = svgElement("polyline", {
      points: attempts
        .map(
          (attempt, index) =>
            `${xPosition(index)},${yPosition(attempt.consecutive_successes)}`,
        )
        .join(" "),
      class: "chart-streak-line",
    });
    chart.appendChild(path);
  }

  const labelStep = Math.max(1, Math.ceil(attempts.length / 8));
  attempts.forEach((attempt, index) => {
    const x = xPosition(index);
    const y = yPosition(attempt.consecutive_successes);
    const point = svgElement("circle", {
      cx: x,
      cy: y,
      r: 6,
      class: attempt.is_correct ? "chart-point-correct" : "chart-point-failure",
    });
    const tooltip = svgElement("title");
    tooltip.textContent = isSpanish
      ? `Intento ${attempt.attempt_number}: ${attempt.is_correct ? "acierto" : "fallo"}, racha ${attempt.consecutive_successes}`
      : `Attempt ${attempt.attempt_number}: ${attempt.is_correct ? "correct" : "failure"}, streak ${attempt.consecutive_successes}`;
    point.appendChild(tooltip);
    chart.appendChild(point);
    if (index % labelStep === 0 || index === attempts.length - 1) {
      const label = svgElement("text", {
        x,
        y: bottom + 20,
        class: "chart-axis-label",
        "text-anchor": "middle",
      });
      label.textContent = String(attempt.attempt_number);
      chart.appendChild(label);
    }
  });

  const xTitle = svgElement("text", {
    x: (left + right) / 2,
    y: 250,
    class: "chart-axis-title",
    "text-anchor": "middle",
  });
  xTitle.textContent = isSpanish ? "Intento" : "Attempt";
  chart.appendChild(xTitle);
  const yTitle = svgElement("text", {
    x: 16,
    y: (top + bottom) / 2,
    class: "chart-axis-title",
    "text-anchor": "middle",
    transform: `rotate(-90 16 ${(top + bottom) / 2})`,
  });
  yTitle.textContent = isSpanish ? "Racha" : "Streak";
  chart.appendChild(yTitle);
}

function formatLocalDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(
    window.PasspointsCurrentLanguage === "es" ? "es" : "en",
    { dateStyle: "medium", timeStyle: "short" },
  ).format(new Date(value));
}

function renderSecurityStatus(state) {
  const status = state.securityStatus;
  const label = document.getElementById("credential-security-label");
  const statusBox = document.getElementById("credential-security-state");
  const explanation = document.getElementById("credential-security-explanation");
  const action = document.getElementById("security-details-button");
  const isSpanish = window.PasspointsCurrentLanguage === "es";
  const name = status?.status ?? "pending";
  statusBox.classList.remove("security-pending", "security-strong", "security-weak");
  statusBox.classList.add(`security-${name}`);
  label.textContent = name === "strong"
    ? t("securityStrong")
    : name === "weak"
      ? t("securityWeak")
      : t("securityPending");
  explanation.textContent = status?.analysis?.explanation
    ? `${status.analysis.explanation}${status.evaluated_at ? ` · ${isSpanish ? "Evaluada" : "Evaluated"}: ${formatLocalDate(status.evaluated_at)}` : ""}`
    : (isSpanish
      ? "La confirmación de la secuencia es independiente de su evaluación estadística."
      : "Sequence confirmation is separate from its statistical security evaluation.");
  action.textContent = name === "pending"
    ? t("evaluateSecurity")
    : t("viewSecurityAnalysis");
  document.getElementById("last-login-feed").textContent =
    `${t("lastLoginLabel")}: ${formatLocalDate(state.authenticationSummary?.last_login_at)}`;
}

function appendSvgElement(svg, name, attributes, text) {
  const element = svgElement(name, attributes);
  if (text !== undefined) element.textContent = text;
  svg.appendChild(element);
}

function renderTimelineChart(timeline) {
  const svg = document.getElementById("login-timeline-chart");
  svg.replaceChildren();
  if (!timeline?.days?.length) {
    const label = svgElement("text", { x: 320, y: 120, "text-anchor": "middle", class: "statistics-axis-label" });
    label.textContent = t("statisticsNoAttempts");
    svg.appendChild(label);
    return;
  }
  const width = 640;
  const left = 35;
  const right = 620;
  const baseline = 200;
  const maximum = Math.max(1, ...timeline.days.map((day) => day.successful_attempts + day.failed_attempts));
  const ratePoints = [];
  [0, 0.5, 1].forEach((fraction) => {
    const y = baseline - fraction * 160;
    appendSvgElement(svg, "line", { x1: left, x2: right, y1: y, y2: y, class: "statistics-grid-line" });
  });
  const groupWidth = (right - left) / timeline.days.length;
  const barWidth = Math.max(3, Math.min(12, groupWidth * 0.32));
  timeline.days.forEach((day, index) => {
    const x = left + index * groupWidth + groupWidth / 2;
    const successHeight = day.successful_attempts / maximum * 150;
    const failureHeight = day.failed_attempts / maximum * 150;
    const total = day.successful_attempts + day.failed_attempts;
    ratePoints.push(
      `${x},${baseline - (total ? day.successful_attempts / total : 0) * 150}`,
    );
    appendSvgElement(svg, "rect", {
      x: x - barWidth, y: baseline - successHeight, width: barWidth - 1,
      height: successHeight, class: "statistics-bar-success",
    });
    appendSvgElement(svg, "rect", {
      x, y: baseline - failureHeight, width: barWidth - 1,
      height: failureHeight, class: "statistics-bar-failure",
    });
    if (index % Math.max(1, Math.ceil(timeline.days.length / 8)) === 0 || index === timeline.days.length - 1) {
      appendSvgElement(svg, "text", {
        x, y: 222, "text-anchor": "middle", class: "statistics-axis-label",
      }, new Date(`${day.date}T00:00:00`).toLocaleDateString(
        window.PasspointsCurrentLanguage === "es" ? "es" : "en",
        { month: "short", day: "numeric" },
      ));
    }
  });
  if (ratePoints.length > 1) {
    appendSvgElement(svg, "polyline", {
      points: ratePoints.join(" "),
      class: "statistics-rate-line",
    });
  }
}

function renderOutcomeChart(summary) {
  const host = document.getElementById("login-outcome-chart");
  host.replaceChildren();
  if (!summary?.total_attempts) {
    host.className = "chart-empty";
    host.textContent = t("statisticsNoAttempts");
    return;
  }
  host.className = "login-pie-chart";
  const successRatio = summary.successful_attempts / summary.total_attempts;
  const successDegrees = successRatio * 360;
  host.style.background = `conic-gradient(var(--success) 0deg ${successDegrees}deg, var(--danger) ${successDegrees}deg 360deg)`;
  host.dataset.total = String(summary.total_attempts);
}

function renderErrorsByAccess(history) {
  const svg = document.getElementById("login-errors-chart");
  svg.replaceChildren();
  const errors = window.currentUserState?.accessErrors ?? [];
  if (!errors.length) {
    appendSvgElement(svg, "text", { x: 320, y: 120, "text-anchor": "middle", class: "statistics-axis-label" }, t("statisticsNoAccesses"));
    return;
  }
  const maximum = Math.max(1, ...errors);
  const groupWidth = 570 / errors.length;
  errors.forEach((failedCount, index) => {
    const height = failedCount / maximum * 155;
    const x = 35 + index * groupWidth + groupWidth / 2;
    appendSvgElement(svg, "rect", {
      x: x - Math.min(14, groupWidth / 3), y: 195 - height,
      width: Math.min(28, groupWidth * 0.6), height,
      class: "statistics-bar-failure",
    });
    appendSvgElement(svg, "text", {
      x, y: 216, "text-anchor": "middle", class: "statistics-axis-label",
    }, String(index + 1));
  });
}

function renderAuthenticationHistory(state) {
  const rows = document.getElementById("login-history-rows");
  const history = state.loginHistory;
  rows.replaceChildren();
  const items = state.fullLoginHistory ? (history?.items ?? []) : (history?.items ?? []).slice(0, 1);
  document.getElementById("login-history-empty").hidden = Boolean(items.length);
  items.forEach((attempt) => {
    const row = document.createElement("tr");
    const values = [
      formatLocalDate(attempt.attempted_at),
      attempt.successful ? t("loginSuccess") : t("loginFailed"),
      attempt.successful ? String(attempt.failed_before_access) : "—",
    ];
    values.forEach((value, index) => {
      const cell = document.createElement("td");
      if (index === 1) {
        const pill = document.createElement("span");
        pill.className = `status-pill${attempt.successful ? " is-success" : ""}`;
        pill.textContent = value;
        cell.appendChild(pill);
      } else cell.textContent = value;
      row.appendChild(cell);
    });
    rows.appendChild(row);
  });
  const pageInfo = document.getElementById("login-history-page");
  const pagination = document.getElementById("login-history-pagination");
  const more = document.getElementById("login-history-more");
  const pages = Math.ceil((history?.total ?? 0) / (history?.page_size ?? 1));
  more.hidden = state.fullLoginHistory || (history?.total ?? 0) <= 1;
  pagination.hidden = !state.fullLoginHistory;
  pageInfo.textContent = `${t("pageLabel")} ${history?.page ?? 1} ${t("pageOf")} ${Math.max(1, pages)}`;
  document.getElementById("login-history-previous").disabled = (history?.page ?? 1) <= 1;
  document.getElementById("login-history-next").disabled =
    !history || history.page * history.page_size >= history.total;
}

function renderAuthenticationStatistics(state) {
  const summary = state.authenticationSummary;
  document.getElementById("login-total").textContent = summary ? String(summary.total_attempts) : "—";
  document.getElementById("login-successes").textContent = summary ? String(summary.successful_attempts) : "—";
  document.getElementById("login-failures").textContent = summary ? String(summary.failed_attempts) : "—";
  document.getElementById("login-success-rate").textContent = summary
    ? `${summary.success_rate}${t("successRateSuffix")}`
    : "";
  document.getElementById("last-login-summary").textContent =
    `${t("lastLoginLabel")}: ${formatLocalDate(summary?.last_login_at)}`;
  renderOutcomeChart(summary);
  renderTimelineChart(state.authenticationTimeline);
  renderErrorsByAccess(state.loginHistory);
  renderAuthenticationHistory(state);

  const rows = document.getElementById("registration-attempt-rows");
  rows.replaceChildren();
  const attempts = state.repetitionHistory?.attempts ?? [];
  document.getElementById("registration-attempt-empty").hidden = Boolean(attempts.length);
  attempts.forEach((attempt) => {
    const row = document.createElement("tr");
    [
      String(attempt.attempt_number),
      formatLocalDate(attempt.created_at),
      attempt.is_correct ? "Acierto" : "Fallo",
      String(attempt.consecutive_successes),
    ].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    rows.appendChild(row);
  });
  const successes = attempts.filter((attempt) => attempt.is_correct).length;
  document.getElementById("registration-attempt-summary").textContent =
    `${t("registrationSummaryTotal")}: ${attempts.length} · ${t("registrationSummarySuccesses")}: ${successes} · ${t("registrationSummaryFailures")}: ${attempts.length - successes}`;
}

window.renderHome = function renderHome(state) {
  document.getElementById("home-image-name").textContent = state.image.name;
  document.getElementById("home-image").src = state.image.src;
  const pointsLayer = document.getElementById("home-image-points");
  const sequence = document.getElementById("home-sequence");
  pointsLayer.replaceChildren();
  sequence.replaceChildren();
  state.fractions.forEach((point, index) => {
    const marker = document.createElement("span");
    marker.className = "home-point-marker";
    marker.textContent = String(index + 1);
    marker.style.left = `${point.x * 100}%`;
    marker.style.top = `${point.y * 100}%`;
    pointsLayer.appendChild(marker);
    const item = document.createElement("span");
    item.className = "sequence-point";
    item.textContent = String(index + 1);
    sequence.appendChild(item);
  });
  const userName = state.user.username;
  const isSpanish = (window.PasspointsCurrentLanguage || "es") === "es";
  renderSecurityStatus(state);
  renderAuthenticationStatistics(state);
  document.getElementById("credential-description").textContent =
    state.registered
      ? isSpanish
        ? `Cuenta creada para ${userName}.`
        : `Account created for ${userName}.`
      : isSpanish
        ? `Hola, ${userName}. Tu imagen y secuencia se verificaron correctamente.`
        : `Hello, ${userName}. Your image and sequence were verified successfully.`;

  const status = document.getElementById("repetition-history-status");
  const results = document.getElementById("repetition-results");
  const history = state.repetitionHistory;
  if (!history) {
    status.hidden = false;
    status.textContent = window.PasspointsCurrentLanguage === "es"
      ? "Cargando historial de repeticiones…"
      : "Loading repetition history…";
    results.hidden = true;
    return;
  }
  if (!history.has_history) {
    status.hidden = false;
    status.textContent = window.PasspointsCurrentLanguage === "es"
      ? "No hay historial detallado para este usuario. Los intentos anteriores a este registro no se conservaron."
      : "There is no detailed history for this user. Attempts from before this registration were not retained.";
    results.hidden = true;
    return;
  }

  status.hidden = true;
  results.hidden = false;
  const goalUnavailable =
    window.PasspointsCurrentLanguage === "es" ? "No alcanzada" : "Not reached";
  document.getElementById("repetition-total").textContent = String(
    history.total_attempts,
  );
  document.getElementById("repetition-failures").textContent = String(
    history.failures,
  );
  document.getElementById("repetition-goal").textContent =
    history.attempts_to_goal === null
      ? goalUnavailable
      : String(history.attempts_to_goal);
  renderRepetitionChart(history, window.PasspointsCurrentLanguage === "es");

  const conclusion = document.getElementById("repetition-conclusion");
  const failureText =
    history.failures === 1
      ? isSpanish
        ? "1 fallo"
        : "1 failure"
      : isSpanish
        ? `${history.failures} fallos`
        : `${history.failures} failures`;
  conclusion.textContent =
    history.attempts_to_goal === null
      ? window.PasspointsCurrentLanguage === "es"
        ? "El historial disponible no muestra cuándo se alcanzó la meta. Estos datos describen únicamente la repetición durante el registro y no miden la seguridad general de tu contraseña."
        : "The available history does not show when the goal was reached. These data describe repetition during registration only and do not measure your password's overall security."
      : window.PasspointsCurrentLanguage === "es"
        ? `Alcanzaste tres aciertos consecutivos en ${history.attempts_to_goal} intentos y tuviste ${failureText}. Esto describe únicamente la repetición durante el registro; no es una medida general de la seguridad de tu contraseña.`
        : `You reached three consecutive correct attempts in ${history.attempts_to_goal} attempts, with ${failureText}. This describes repetition during registration only; it is not a general measure of your password's security.`;
};

window.showRepetitionHistoryError = function showRepetitionHistoryError() {
  const status = document.getElementById("repetition-history-status");
  status.hidden = false;
  status.textContent =
    window.PasspointsCurrentLanguage === "es"
      ? "No se pudo cargar el historial de repeticiones."
      : "The repetition history could not be loaded.";
  document.getElementById("repetition-results").hidden = true;
};
