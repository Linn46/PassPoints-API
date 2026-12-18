const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const source = (relativePath) =>
  readFileSync(path.resolve(__dirname, relativePath), "utf8");
const apiSource = source("../../frontend/js/api.js");
const authSource = source("../../frontend/js/auth.js");
const imageSelectorSource = source("../../frontend/js/image-selector.js");
const selectorSource = source("../../frontend/js/point-selector.js");

const image = {
  id: "test-image",
  width: 1920,
  height: 1080,
};
const selection = [
  { x: 192, y: 108 },
  { x: 768, y: 108 },
  { x: 1344, y: 108 },
  { x: 192, y: 756 },
  { x: 1344, y: 756 },
];

function createClassList() {
  const classes = new Set();
  return {
    add(...values) {
      values.forEach((value) => classes.add(value));
    },
    remove(...values) {
      values.forEach((value) => classes.delete(value));
    },
    toggle(value, force) {
      const shouldAdd = force ?? !classes.has(value);
      if (shouldAdd) classes.add(value);
      else classes.delete(value);
      return shouldAdd;
    },
    contains(value) {
      return classes.has(value);
    },
  };
}

function createElement() {
  const listeners = new Map();
  const pointerCaptures = new Set();
  const attributes = new Map();
  let text = "";
  let className = "";
  const element = {
    children: [],
    dataset: {},
    disabled: false,
    hidden: false,
    style: {},
    value: "",
    checked: false,
    validity: { valid: true },
    classList: createClassList(),
    get className() {
      return className;
    },
    set className(value) {
      className = value;
      element.classList = createClassList();
      value.split(/\s+/).filter(Boolean).forEach((name) => {
        element.classList.add(name);
      });
    },
    get textContent() {
      return (
        text +
        this.children
          .map((child) => child.textContent)
          .join("")
      );
    },
    set textContent(value) {
      text = String(value ?? "");
      this.children = [];
    },
    addEventListener(type, listener) {
      const handlers = listeners.get(type) ?? [];
      handlers.push(listener);
      listeners.set(type, handlers);
    },
    dispatch(type, event = {}) {
      const dispatchedEvent = {
        target: this,
        preventDefault() {},
        ...event,
      };
      return (listeners.get(type) ?? []).map((listener) =>
        listener(dispatchedEvent),
      );
    },
    click(event = {}) {
      if (this.disabled) return [];
      return this.dispatch("click", event);
    },
    setAttribute(name, value) {
      attributes.set(name, String(value));
    },
    getAttribute(name) {
      return attributes.get(name);
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    append(...children) {
      this.children.push(...children);
    },
    querySelectorAll(selector) {
      if (selector === ".image-option")
        return this.children.filter((child) =>
          child.classList.contains("image-option"),
        );
      return [];
    },
    scrollIntoView() {},
    replaceChildren(...children) {
      this.children = children;
      text = "";
    },
    getBoundingClientRect() {
      return { left: 0, top: 0, width: 100, height: 100 };
    },
    setPointerCapture(pointerId) {
      pointerCaptures.add(pointerId);
    },
    hasPointerCapture(pointerId) {
      return pointerCaptures.has(pointerId);
    },
    releasePointerCapture(pointerId) {
      pointerCaptures.delete(pointerId);
    },
    focus() {},
    reset() {},
  };
  return element;
}

function createHarness({ fetchBehavior } = {}) {
  const ids = [
    "auth-view",
    "auth-form",
    "username",
    "email",
    "username-field",
    "register-tab",
    "login-tab",
    "weak-patterns",
    "tolerance-controls",
    "manual-tolerance-controls",
    "tolerance-radius",
    "tolerance-radius-value",
    "analyze-button",
    "analyze-label",
    "analyze-spinner",
    "submit-button",
    "submit-label",
    "submit-spinner",
    "analysis-feedback",
    "request-feedback",
    "selection-hint",
    "pattern-modal",
    "pattern-modal-close",
    "password-stage-status",
    "restart-password-button",
    "modal-pattern-visual",
    "pattern-modal-title",
    "pattern-modal-description",
    "pattern-modal-tip-text",
    "interactive-path",
    "image-options",
    "refresh-images",
    "image-frame",
    "image-stage",
    "stage-empty",
    "image-status",
    "sequence-section",
    "point-count",
    "points-layer",
    "clear-points",
    "undo-point",
    "selected-image",
    "point-feedback",
    "view-title",
  ];
  const elements = new Map(ids.map((id) => [id, createElement()]));
  const visualPoints = Array.from({ length: 5 }, (_, index) => {
    const point = createElement();
    point.dataset.point = String(index + 1);
    return point;
  });
  const toleranceModeInputs = [
    Object.assign(createElement(), { value: "adaptive" }),
    Object.assign(createElement(), { value: "manual" }),
  ];
  const methodInputs = [
    Object.assign(createElement(), { value: "delaunay_statistical" }),
    Object.assign(createElement(), {
      value: "mean_distance_convex_hull",
    }),
  ];
  const selectorByName = new Map([
    ['[data-i18n="createSequence"]', createElement()],
    [".analysis-method-selector", createElement()],
    [".visual-canvas", createElement()],
  ]);
  const patternModal = elements.get("pattern-modal");
  patternModal.querySelector = () => createElement();

  const documentListeners = new Map();
  const document = {
    body: { style: {} },
    getElementById(id) {
      return elements.get(id) ?? null;
    },
    querySelector(selector) {
      const visualPoint = selector.match(
        /^\.visual-point\[data-point="(\d+)"\]$/,
      );
      if (visualPoint) return visualPoints[Number(visualPoint[1]) - 1];
      return selectorByName.get(selector) ?? null;
    },
    querySelectorAll(selector) {
      if (selector === ".tolerance-mode-input") return toleranceModeInputs;
      if (selector === ".analysis-method-input") return methodInputs;
      if (selector === ".visual-point[data-point]") return visualPoints;
      return [];
    },
    createElement,
    addEventListener(type, listener) {
      const handlers = documentListeners.get(type) ?? [];
      handlers.push(listener);
      documentListeners.set(type, handlers);
    },
    dispatchEvent(event) {
      (documentListeners.get(event.type) ?? []).forEach((listener) =>
        listener(event),
      );
      return true;
    },
  };
  const calls = [];
  const logs = [];
  const sessionValues = new Map();
  const context = vm.createContext({
    document,
    window: {
      PasspointsCurrentLanguage: "es",
      PasspointsTranslations: {
        es: {
          pointFeedbackComplete: "Secuencia completa.",
          pointFeedbackWaiting: "Aún no hay puntos.",
          pointFeedbackRemainingOne: "Selecciona un punto más.",
          pointFeedbackRemainingMany: "Selecciona {count} puntos más.",
        },
      },
    },
    CustomEvent: class CustomEvent {
      constructor(type, options = {}) {
        this.type = type;
        this.detail = options.detail;
      }
    },
    t: (key, values = {}) =>
      Object.entries(values).reduce(
        (message, [name, value]) =>
          message.replace(`{${name}}`, String(value)),
        key,
      ),
    fetch: async (url, options = {}) => {
      calls.push({
        url,
        method: options.method,
        headers: options.headers,
        body: options.body ? JSON.parse(options.body) : undefined,
      });
      if (fetchBehavior) return fetchBehavior(url, options);
      return {
        ok: true,
        status: 200,
        json: async () => ({ security: { is_weak: false, patterns: [] } }),
      };
    },
    console: {
      error: (...args) => logs.push(["error", ...args]),
      log: (...args) => logs.push(["log", ...args]),
    },
    sessionStorage: {
      getItem: (key) => sessionValues.get(key) ?? null,
      setItem: (key, value) => sessionValues.set(key, String(value)),
      removeItem: (key) => sessionValues.delete(key),
    },
  });

  vm.runInContext(imageSelectorSource, context);
  vm.runInContext("initializeImageSelector()", context);
  Object.assign(context, context.window);
  vm.runInContext(selectorSource, context);
  vm.runInContext("initializePointSelector()", context);
  Object.assign(context, context.window);
  vm.runInContext(apiSource, context);
  vm.runInContext(authSource, context);
  vm.runInContext("initializeAuth({ onAuthenticated() {} })", context);

  methodInputs[0].checked = true;
  methodInputs[0].dispatch("change");

  return {
    calls,
    context,
    document,
    elements,
    logs,
    methodInputs,
    sessionValues,
    visualPoints,
  };
}

function selectPoints(harness, points = selection) {
  if (!harness.context.getImageData().id) selectImage(harness);
  const imageElement = harness.elements.get("selected-image");
  for (const point of points) {
    imageElement.click({
      clientX: (point.x / image.width) * 100,
      clientY: (point.y / image.height) * 100,
    });
  }
}

function selectImage(harness) {
  harness.elements.get("image-options").children[0].click();
  harness.elements.get("selected-image").onload();
}

function response(status, data) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  };
}

function weakAnalysisResult() {
  return {
    points: selection,
    triangles: [],
    average_perimeter: 1200,
    average_max_angle: 110,
    perimeter_test: { statistic: 2.1, critical_value: 1.96 },
    angle_test: { statistic: 0.4, critical_value: 1.64 },
    security: {
      is_weak: true,
      level: "Baja",
      title: "Contraseña no segura",
      patterns: ["Patrón agrupado"],
      pattern_details: [
        { pattern_id: "clustered", methods: ["delaunay_statistical"] },
      ],
      explanation: "Los puntos están concentrados.",
    },
  };
}

async function runAnalysis(harness) {
  await Promise.all(harness.elements.get("analyze-button").click());
}

test("RF6: el registro solicita el análisis exactamente una vez", async () => {
  const harness = createHarness();
  selectPoints(harness);

  assert.equal(harness.elements.get("analyze-button").disabled, false);
  await runAnalysis(harness);

  assert.equal(harness.calls.length, 1);
  assert.equal(
    new URL(harness.calls[0].url).pathname,
    "/api/v1/analysis",
  );
  assert.equal(harness.calls[0].method, "POST");
});

test("RF6: envía los cinco puntos ordenados y las dimensiones requeridas", async () => {
  const harness = createHarness();
  selectPoints(harness);

  await runAnalysis(harness);

  assert.deepEqual(harness.calls[0].body, {
    image_width: 1920,
    image_height: 1080,
    alpha: 0.05,
    points: selection,
    methods: ["delaunay_statistical"],
  });
  assert.equal(
    harness.calls[0].headers["Content-Type"],
    "application/json",
  );
});

test("RF6: presenta advertencia, explicación y recomendación para un patrón débil", async () => {
  const harness = createHarness({
    fetchBehavior: async () => response(200, weakAnalysisResult()),
  });
  selectPoints(harness);

  await runAnalysis(harness);

  const feedback = harness.elements.get("analysis-feedback");
  assert.equal(feedback.hidden, false);
  assert.match(feedback.className, /is-warning/);
  assert.match(feedback.textContent, /patrón débil/i);
  assert.match(feedback.textContent, /Puntos agrupados/);
  assert.match(feedback.textContent, /ocupan una zona pequeña/);
  assert.match(feedback.textContent, /Distribuye los puntos/);

  const patternCard = { dataset: { pattern: "cluster" } };
  harness.elements.get("auth-view").dispatch("click", {
    target: { closest: () => patternCard },
  });
  assert.equal(
    harness.elements.get("pattern-modal-title").textContent,
    "Patrón agrupado",
  );
  assert.match(
    harness.elements.get("pattern-modal-description").textContent,
    /muy cerca unos de otros/,
  );
  assert.match(
    harness.elements.get("pattern-modal-tip-text").textContent,
    /Distribuye los puntos/,
  );
  assert.equal(
    harness.elements.get("pattern-modal").classList.contains("is-open"),
    true,
  );
});

test("RF6: no muestra advertencia cuando no hay patrones débiles", async () => {
  const harness = createHarness({
    fetchBehavior: async () =>
      response(200, {
        security: {
          is_weak: false,
          level: "Alta",
          patterns: [],
          pattern_details: [],
          explanation: "No se detectaron patrones débiles.",
        },
      }),
  });
  selectPoints(harness);

  await runAnalysis(harness);

  const feedback = harness.elements.get("analysis-feedback");
  assert.equal(feedback.hidden, false);
  assert.match(feedback.className, /is-success/);
  assert.match(feedback.textContent, /No se detectaron patrones débiles/);
  assert.doesNotMatch(feedback.className, /is-warning/);
});

test("RF6: informa errores 422 y restablece los controles", async () => {
  const harness = createHarness({
    fetchBehavior: async () =>
      response(422, {
        error: "Request Validation Error",
        message: "Invalid request data provided.",
        errors: [
          {
            field: "body.points",
            message: "All five points must be unique.",
            type: "value_error",
          },
        ],
      }),
  });
  selectPoints(harness);

  await assert.doesNotReject(runAnalysis(harness));

  assert.equal(harness.elements.get("request-feedback").hidden, false);
  assert.match(
    harness.elements.get("request-feedback").textContent,
    /No se pudo analizar la selección/,
  );
  assert.equal(harness.elements.get("analyze-button").disabled, false);
  assert.equal(harness.elements.get("analyze-spinner").hidden, true);
  assert.equal(harness.elements.get("analysis-feedback").hidden, true);
  assert.doesNotMatch(
    harness.elements.get("analysis-feedback").className,
    /is-pending/,
  );
});

test("RF6: informa errores 400 y restablece los controles", async () => {
  const harness = createHarness({
    fetchBehavior: async () =>
      response(400, {
        error: "Validation Error",
        message: "The five points cannot be collinear.",
        type: "collinear_points",
        details: {},
      }),
  });
  selectPoints(harness);

  await assert.doesNotReject(runAnalysis(harness));

  assert.equal(harness.elements.get("request-feedback").hidden, false);
  assert.match(
    harness.elements.get("request-feedback").textContent,
    /No se pudo analizar la selección/,
  );
  assert.equal(harness.elements.get("analyze-button").disabled, false);
  assert.equal(harness.elements.get("analyze-spinner").hidden, true);
  assert.equal(harness.elements.get("analysis-feedback").hidden, true);
  assert.doesNotMatch(
    harness.elements.get("analysis-feedback").className,
    /is-pending/,
  );
});

test("RF6: informa un fallo de red sin propagar una excepción", async () => {
  const harness = createHarness({
    fetchBehavior: async () => {
      throw new Error("offline");
    },
  });
  selectPoints(harness);

  await assert.doesNotReject(runAnalysis(harness));

  assert.equal(harness.elements.get("request-feedback").hidden, false);
  assert.match(
    harness.elements.get("request-feedback").textContent,
    /No se pudo conectar/,
  );
  assert.equal(harness.elements.get("analyze-button").disabled, false);
  assert.equal(harness.elements.get("analyze-spinner").hidden, true);
  assert.equal(harness.elements.get("analysis-feedback").hidden, true);
  assert.doesNotMatch(
    harness.elements.get("analysis-feedback").className,
    /is-pending/,
  );
});

test("RF6: no solicita análisis con menos de cinco puntos", async () => {
  const harness = createHarness();
  selectPoints(harness, selection.slice(0, 4));

  assert.equal(harness.elements.get("analyze-button").disabled, true);
  await runAnalysis(harness);

  assert.equal(harness.calls.length, 0);
});

test("RF6: descarta el resultado anterior al modificar un punto", async () => {
  const harness = createHarness({
    fetchBehavior: async () => response(200, weakAnalysisResult()),
  });
  selectPoints(harness);
  await runAnalysis(harness);
  assert.equal(harness.elements.get("analysis-feedback").hidden, false);

  const firstMarker = harness.elements.get("points-layer").children[0];
  firstMarker.dispatch("pointerdown", {
    pointerId: 1,
    preventDefault() {},
  });
  firstMarker.dispatch("pointermove", {
    pointerId: 1,
    clientX: 20,
    clientY: 20,
  });
  firstMarker.dispatch("pointerup", { pointerId: 1 });

  assert.equal(harness.elements.get("analysis-feedback").hidden, true);
  assert.equal(harness.calls.length, 1);
  const savedProgress = JSON.parse(
    harness.sessionValues.get("passpoints_auth_progress"),
  );
  assert.equal(savedProgress.analysisResult, null);
});
