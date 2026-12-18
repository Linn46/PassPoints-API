const LANGUAGE_STORAGE_KEY = "passpoints-language";

window.PasspointsTranslations = {
  es: {
    headerSubtitle: "Autenticación gráfica",
    footerSubtitle: "Proyecto de investigación en seguridad gráfica",
    authViewTitle: "Una contraseña que se dibuja.",
    authViewTitleLogin: "Vuelve a tu imagen.",
    authIntro:
      "Utiliza una imagen y una secuencia de cinco puntos que solo tú conozcas.",
    registerTab: "Crear cuenta",
    loginTab: "Iniciar sesión",
    userAccess: "Acceso",
    usernameLabel: "Nombre de usuario",
    usernamePlaceholder: "Tu nombre",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "nombre@ejemplo.com",
    chooseImage: "Elige tu imagen",
    chooseImageHint: "Selecciona una escena que puedas recordar.",
    refreshImages: "Cambiar imágenes",
    imageStatus: "Sin seleccionar",
    createSequence: "Crea tu secuencia",
    repeatSequence: "Repite tu secuencia",
    sequencePrompt: "Selecciona exactamente cinco puntos.",
    toleranceMethod: "Método de tolerancia",
    toleranceMethodHint:
      "Elige si quieres ajustar la tolerancia automáticamente o definirla tú.",
    adaptiveTolerance: "Automática",
    manualTolerance: "Manual",
    toleranceRadius: "Radio de tolerancia",
    toleranceRadiusHint:
      "Selecciona un radio entre 5 y 30 píxeles. Los puntos deben estar separados por más del doble del radio.",
    selectionHint:
      "Primero selecciona una imagen y después marca cinco lugares en el orden que prefieras.",
    repeatSequenceHint:
      "Selecciona los mismos cinco puntos en el mismo orden.",
    passwordConfirmationProgress: "Repeticiones restantes: {n}.",
    passwordConfirmedTitle: "Contraseña confirmada",
    passwordConfirmedHint: "Ya puedes crear tu cuenta.",
    passwordConfirmed: "La secuencia se confirmó correctamente.",
    pickImageStage: "Selecciona una imagen",
    imageStageHint: "Aquí aparecerá tu escena",
    resetPoints: "Reiniciar",
    undoPoint: "Deshacer el último punto",
    analysisMethods: "Métodos de análisis",
    analysisMethodsHint:
      "Opcional: selecciona uno o varios métodos si quieres analizar tu contraseña.",
    detectedBy: "Detectado por",
    unknownPattern: "Patrón detectado",
    delaunayMethodLabel: "Delaunay",
    distanceHullMethodLabel: "Distancia media + convex hull",
    analyzeSelection: "Analizar selección",
    analyzingSelection: "Analizando",
    savePassword: "Guardar contraseña",
    repeatPassword: "Repetir contraseña",
    restartPassword: "Guardar otra contraseña",
    passwordMismatch: "La secuencia no coincide. Inténtalo de nuevo.",
    passwordMismatchPersistent:
      "La secuencia sigue sin coincidir. ¿Quieres guardar una contraseña nueva? Puedes reintentar o cambiar la contraseña inicial.",
    createAccount: "Crear cuenta",
    creatingAccount: "Creando cuenta",
    signIn: "Iniciar sesión",
    authenticating: "Autenticando",
    weakPatternModalLabel: "PATRÓN DÉBIL",
    weakPatternModalTip:
      "Distribuye los puntos por diferentes zonas de la imagen.",
    patternModalClose: "Cerrar explicación",
    patternModalTipLabel: "Consejo",
    panelInfoAriaLabel: "Información sobre Passpoints",
    pointFeedbackWaiting: "Aún no hay puntos seleccionados.",
    pointFeedbackComplete: "Secuencia completa. Ya puedes analizarla.",
    pointFeedbackRemainingOne: "Selecciona 1 punto más.",
    pointFeedbackRemainingMany: "Selecciona {count} puntos más.",
    pointFeedbackAccepted:
      "Selección aceptada por el análisis. Ya puedes guardar la contraseña.",
    securitySection: "SEGURIDAD",
    securityHeading: "Una contraseña más difícil de predecir",
    securityIntro:
      "El análisis comprueba si tus cinco puntos forman patrones demasiado fáciles de anticipar.",
    patternGrouped: "Agrupado",
    patternGroupDescription: "Puntos demasiado concentrados.",
    patternLine: "Line / Diag",
    patternLineDescription: "Puntos alineados en línea o diagonal.",
    patternRegular: "Regular",
    patternRegularDescription: "Puntos separados de forma uniforme.",
    patternAngular: "Angular",
    patternAngularDescription: "Una estructura geométrica ordenada.",
    patternDescription: "Ver más",
    visualBadge: "SEGURIDAD GRÁFICA",
    homeSpace: "ESPACIO PERSONAL",
    feedTabMain: "Feed principal",
    feedTabStatistics: "Estadísticas",
    statisticsSummary: "Resumen de autenticación",
    statisticsTotal: "Intentos totales",
    statisticsSuccesses: "Aciertos",
    statisticsFailures: "Fallos",
    statisticsOutcomes: "Aciertos y fallos",
    statisticsTimeline: "Evolución temporal",
    statisticsErrorsPerAccess: "Fallos antes de cada acceso",
    statisticsNoAttempts: "Aún no hay intentos registrados.",
    statisticsNoAccesses: "Aún no hay accesos exitosos.",
    registrationAttemptsTitle: "Intentos de registro",
    registrationAttemptsEmpty: "No hay intentos de registro detallados disponibles.",
    loginHistoryTitle: "Historial de inicios de sesión",
    loginHistoryEmpty: "No hay intentos de autenticación registrados.",
    loginHistoryMore: "Ver historial completo",
    previousPage: "Anterior",
    nextPage: "Siguiente",
    securityPending: "Pendiente de evaluación",
    securityStrong: "Contraseña aprobada y segura",
    securityWeak: "Se recomienda cambiar la contraseña",
    evaluateSecurity: "Evaluar seguridad",
    viewSecurityAnalysis: "Ver análisis de seguridad",
    lastLoginLabel: "Último inicio de sesión",
    successRateSuffix: "% de éxito",
    loginSuccess: "Acceso exitoso",
    loginFailed: "Fallido",
    pageLabel: "Página",
    pageOf: "de",
    registrationSummaryTotal: "Total",
    registrationSummarySuccesses: "Aciertos",
    registrationSummaryFailures: "Fallos",
    homeTitle: "Tu espacio de seguridad gráfica.",
    homeIntro:
      "Explora información, recursos y novedades sobre autenticación gráfica.",
    homeConceptIndex: "01 / CONCEPTO",
    homeConceptTitle: "¿Qué es una contraseña gráfica?",
    homeConceptText:
      "En lugar de recordar una cadena de caracteres, reconoces una imagen y reproduces una secuencia de puntos que elegiste sobre ella.",
    homeSequenceIndex: "02 / TU SECUENCIA",
    homeSequenceTitle: "Una imagen, cinco puntos",
    homeSequenceText:
      "La imagen sirve como referencia visual. El orden de los cinco puntos forma parte de tu credencial.",
    homeAnalysisIndex: "03 / ANÁLISIS",
    homeAnalysisTitle: "¿Por qué analizamos tus puntos?",
    homeAnalysisText:
      "El análisis busca patrones geométricos conocidos que podrían volver una selección más predecible.",
    passpointLabel: "TU PASSPOINT",
    credentialProtected: "Contraseña protegida",
    sequenceLabel: "SECUENCIA DE CINCO PUNTOS",
    securityDetails: "Revisar información de seguridad",
    knowPasspoints: "CONOCE PASSPOINTS",
    securityRemember: "Seguridad que puedes recordar",
    continueExploring: "PARA SEGUIR EXPLORANDO",
    resourcesTitle: "Recursos",
    researchLabel: "Investigación",
    researchDescription: "Principios y contexto de autenticación gráfica",
    videosLabel: "Videos",
    videosDescription: "Material audiovisual sobre seguridad digital",
    readingLabel: "Lecturas",
    readingDescription: "Conceptos para entender el análisis de patrones",
    resourcesNote: "Recursos informativos del proyecto Passpoints.",
    accountSecurity: "SEGURIDAD DE TU CUENTA",
    graphicalAccess: "Acceso gráfico activo",
    sessionAuthenticated: "Tu sesión está autenticada",
    graphicalAuth: "Autenticación gráfica",
    validatedMessage:
      "Tu imagen y la secuencia de puntos se validaron correctamente.",
    didYouKnow: "¿SABÍAS QUE...?",
    pointOrder: "El orden de los puntos es tan importante como su posición.",
    pointsInSequence: "puntos en secuencia",
    repetitionHistoryTitle: "Tu práctica durante el registro",
    repetitionHistoryIntro:
      "El gráfico resume cómo avanzó tu racha al repetir la secuencia para crear la cuenta.",
    repetitionHistoryLoading: "Cargando historial de repeticiones…",
    repetitionHistoryUnavailable:
      "No hay historial detallado para este usuario. Los intentos anteriores a este registro no se conservaron.",
    repetitionHistoryError: "No se pudo cargar el historial de repeticiones.",
    repetitionAttempts: "Intentos totales",
    repetitionFailures: "Fallos",
    repetitionGoal: "Intentos hasta la meta",
    repetitionGoalUnavailable: "No alcanzada",
    repetitionChartTitle: "Intentos y racha consecutiva",
    repetitionChartDescription:
      "Cada punto muestra la racha consecutiva después de un intento. Los puntos verdes son aciertos y los rojos son fallos. La línea superior marca la meta de tres.",
    repetitionCorrect: "Acierto",
    repetitionFailure: "Fallo",
    repetitionGoalLine: "Meta: 3 aciertos consecutivos",
    repetitionConclusionTitle: "Conclusión",
    repetitionConclusionReached:
      "Alcanzaste tres aciertos consecutivos en {n} intentos y tuviste {failures} fallos. Esto describe únicamente la repetición durante el registro; no es una medida general de la seguridad de tu contraseña.",
    repetitionConclusionNoGoal:
      "El historial disponible no muestra cuándo se alcanzó la meta. Estos datos describen únicamente la repetición durante el registro y no miden la seguridad general de tu contraseña.",
    repetitionAxisAttempts: "Intento",
    repetitionAxisStreak: "Racha",
    theProject: "EL PROYECTO",
    projectDescription:
      "Proyecto de investigación sobre autenticación gráfica y evaluación de patrones.",
    myAccount: "Mi cuenta",
    accountMenu: "Mi cuenta",
    passwordConfirmationTitle: "¡Secuencia aceptada!",
    passwordConfirmationHint: "Repite la secuencia. Te faltan {n} veces.",
    passwordConfirmationLast: "Repite la secuencia una última vez.",
    passwordConfirmationWrongTitle: "La secuencia no coincide",
    passwordConfirmationWrongHint: "La racha se reinició. Repite correctamente {n} veces seguidas.",
    passwordConfirmationAdaptiveStart: "Secuencia guardada. Repítela dos veces para adaptar automáticamente la tolerancia.",
    passwordConfirmationAdaptiveProgress: "Bien. Repítela {n} veces más; la tolerancia se está ajustando a tus puntos.",
    passwordConfirmationAdaptiveRetry: "La secuencia no coincidió y la racha se reinició. Repítela correctamente {n} veces; la tolerancia se ajustará durante las confirmaciones.",
    passwordConfirmationManualProgress:
      "Bien. Repítela {n} veces más; se conservará el radio de tolerancia que elegiste.",
    passwordConfirmationManualRetry:
      "La secuencia no coincidió y la racha se reinició. Repítela correctamente {n} veces; se mantendrá el radio que elegiste.",
    changePassword: "Cambiar contraseña",
    passwordConfirmationButton: "Continuar",
    pointsTooClose: "Los puntos están demasiado cerca. Sepáralos más para que sus zonas de tolerancia no se superpongan.",
    profile: "Mi perfil",
    security: "Seguridad",
    appearance: "Apariencia",
    about: "Acerca de Passpoints",
    logout: "Cerrar sesión",
    viewProfile: "Mi perfil",
    viewSecurity: "Seguridad",
    viewAbout: "Acerca de Passpoints",
    languageSwitch: "Cambiar idioma",
    themeLight: "Claro",
    themeDark: "Oscuro",
    themeToggleLight: "Cambiar a modo claro",
    themeToggleDark: "Cambiar a modo oscuro",
    profileNameLabel: "Nombre",
    profileEmailLabel: "Correo electrónico",
    profileCopy:
      "Tu cuenta utiliza autenticación gráfica con una imagen y cinco puntos en un orden específico.",
    securityCopy:
      "La selección utilizada se conserva solo durante esta sesión en la aplicación.",
    aboutCopy:
      "Passpoints es un proyecto de investigación sobre autenticación gráfica y análisis de patrones de selección.",
    visualPassword: "Tu contraseña",
    visualSequenceTitle: "Una secuencia visual",
    rememberPath: "Recuerda el camino, no la contraseña.",
    sequenceProtected: "Secuencia protegida",
    howItWorks: "¿Cómo funciona?",
    howItWorksText:
      "Elige una imagen, selecciona cinco puntos y utiliza la misma secuencia cada vez que quieras acceder.",
    visualFeature: "Visual",
    personalFeature: "Personal",
    analyticalFeature: "Analizada",
    easyToRemember: "Fácil de recordar",
    ownSequence: "Tu propia secuencia",
    detectPatterns: "Detectamos patrones",
    passpointsHint: "Passpoints, home",
    brandTitle: "Passpoints, home",
    sectionTitle: "Autenticación",
    homeSection: "Home",
    footerBrand: "PASSPOINTS",
    accountSummary: "Mi cuenta",
    noSelection: "Sin seleccionar",
    notSelected: "Sin seleccionar",
    accountThemeLabelLight: "Claro",
    accountThemeLabelDark: "Oscuro",
  },
  en: {
    headerSubtitle: "Secure graphical authentication",
    footerSubtitle: "Research project on graphical security",
    authViewTitle: "A password you draw.",
    authViewTitleLogin: "Back to your image.",
    authIntro: "Use an image and a sequence of five points that only you know.",
    registerTab: "Create account",
    loginTab: "Sign in",
    userAccess: "Access",
    usernameLabel: "Username",
    usernamePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "name@example.com",
    chooseImage: "Choose your image",
    chooseImageHint: "Select a scene you can remember.",
    refreshImages: "Randomize images",
    imageStatus: "Not selected",
    createSequence: "Create your sequence",
    repeatSequence: "Repeat your sequence",
    sequencePrompt: "Select exactly five points.",
    toleranceMethod: "Tolerance method",
    toleranceMethodHint:
      "Choose whether to adjust tolerance automatically or set it yourself.",
    adaptiveTolerance: "Automatic",
    manualTolerance: "Manual",
    toleranceRadius: "Tolerance radius",
    toleranceRadiusHint:
      "Choose a radius between 5 and 30 pixels. Points must be farther apart than twice the radius.",
    selectionHint:
      "First select an image and then mark five places in the order you prefer.",
    repeatSequenceHint: "Select the same five points in the same order.",
    passwordConfirmationProgress: "Confirmations remaining: {n}.",
    passwordConfirmedTitle: "Password confirmed",
    passwordConfirmedHint: "You can now create your account.",
    passwordConfirmed: "The sequence was confirmed successfully.",
    pickImageStage: "Select an image",
    imageStageHint: "Your scene will appear here",
    resetPoints: "Reset",
    undoPoint: "Undo the last point",
    analysisMethods: "Analysis methods",
    analysisMethodsHint:
      "Optional: select one or more methods if you want to analyze your password.",
    detectedBy: "Detected by",
    unknownPattern: "Detected pattern",
    delaunayMethodLabel: "Delaunay",
    distanceHullMethodLabel: "Mean distance + convex hull",
    analyzeSelection: "Analyze selection",
    analyzingSelection: "Analyzing",
    savePassword: "Save password",
    repeatPassword: "Repeat password",
    restartPassword: "Save a different password",
    passwordMismatch: "The sequence does not match. Please try again.",
    passwordMismatchPersistent:
      "The sequence still does not match. Would you like to save a new password? You can retry or change the initial password.",
    createAccount: "Create account",
    creatingAccount: "Creating account",
    signIn: "Sign in",
    authenticating: "Authenticating",
    weakPatternModalLabel: "WEAK PATTERN",
    weakPatternModalTip:
      "Spread the points across different areas of the image.",
    patternModalClose: "Close explanation",
    patternModalTipLabel: "Tip",
    panelInfoAriaLabel: "Information about Passpoints",
    pointFeedbackWaiting: "No points selected yet.",
    pointFeedbackComplete: "Sequence complete. You can analyze it.",
    pointFeedbackRemainingOne: "Select 1 more point.",
    pointFeedbackRemainingMany: "Select {count} more points.",
    pointFeedbackAccepted:
      "Selection accepted by the analysis. You can now save your password.",
    securitySection: "SECURITY",
    securityHeading: "A password that is harder to predict",
    securityIntro:
      "The analysis checks whether your five points form patterns that are too easy to anticipate.",
    patternGrouped: "Grouped",
    patternGroupDescription: "Points clustered too closely.",
    patternLine: "Line / Diag",
    patternLineDescription: "Points aligned in a line or diagonal.",
    patternRegular: "Regular",
    patternRegularDescription: "Points spaced too evenly.",
    patternAngular: "Angular",
    patternAngularDescription: "A highly ordered geometric structure.",
    patternDescription: "See explanation",
    visualBadge: "GRAPHICAL SECURITY",
    visualSummary: "5 points",
    visualSequence: "1 sequence",
    homeSpace: "PERSONAL SPACE",
    feedTabMain: "Main feed",
    feedTabStatistics: "Statistics",
    statisticsSummary: "Authentication summary",
    statisticsTotal: "Total attempts",
    statisticsSuccesses: "Successful",
    statisticsFailures: "Failed",
    statisticsOutcomes: "Successful and failed",
    statisticsTimeline: "Activity over time",
    statisticsErrorsPerAccess: "Failures before each access",
    statisticsNoAttempts: "No authentication attempts recorded yet.",
    statisticsNoAccesses: "There are no successful accesses yet.",
    registrationAttemptsTitle: "Registration attempts",
    registrationAttemptsEmpty: "No detailed registration attempts are available.",
    loginHistoryTitle: "Sign-in history",
    loginHistoryEmpty: "No authentication attempts recorded.",
    loginHistoryMore: "View full history",
    previousPage: "Previous",
    nextPage: "Next",
    securityPending: "Security evaluation pending",
    securityStrong: "Password approved and secure",
    securityWeak: "Changing your password is recommended",
    evaluateSecurity: "Evaluate security",
    viewSecurityAnalysis: "View security analysis",
    lastLoginLabel: "Last sign-in",
    successRateSuffix: "% success rate",
    loginSuccess: "Successful",
    loginFailed: "Failed",
    pageLabel: "Page",
    pageOf: "of",
    registrationSummaryTotal: "Total",
    registrationSummarySuccesses: "Successful",
    registrationSummaryFailures: "Failed",
    homeTitle: "Your graphical security space.",
    homeIntro:
      "Explore information, resources, and updates about graphical authentication.",
    homeConceptIndex: "01 / CONCEPT",
    homeConceptTitle: "What is a graphical password?",
    homeConceptText:
      "Instead of remembering a string of characters, you recognize an image and reproduce a sequence of points you chose on it.",
    homeSequenceIndex: "02 / YOUR SEQUENCE",
    homeSequenceTitle: "One image, five points",
    homeSequenceText:
      "The image acts as a visual reference. The order of the five points is part of your credential.",
    homeAnalysisIndex: "03 / ANALYSIS",
    homeAnalysisTitle: "Why do we analyze your points?",
    homeAnalysisText:
      "The analysis looks for known geometric patterns that could make a selection more predictable.",
    passpointLabel: "YOUR PASSPOINT",
    credentialProtected: "Protected password",
    sequenceLabel: "SEQUENCE OF FIVE POINTS",
    securityDetails: "Review security information",
    knowPasspoints: "DISCOVER PASSPOINTS",
    securityRemember: "Security you can remember",
    continueExploring: "KEEP EXPLORING",
    resourcesTitle: "Resources",
    researchLabel: "Research",
    researchDescription: "Principles and context of graphical authentication",
    videosLabel: "Videos",
    videosDescription: "Audio-visual material on digital security",
    readingLabel: "Readings",
    readingDescription: "Concepts to understand pattern analysis",
    resourcesNote: "Informative resources from the Passpoints project.",
    accountSecurity: "YOUR ACCOUNT SECURITY",
    graphicalAccess: "Active graphical access",
    sessionAuthenticated: "Your session is authenticated",
    graphicalAuth: "Graphical authentication",
    validatedMessage:
      "Your image and point sequence were validated successfully.",
    didYouKnow: "DID YOU KNOW...?",
    pointOrder: "The order of the points matters as much as their position.",
    pointsInSequence: "points in sequence",
    repetitionHistoryTitle: "Your registration practice",
    repetitionHistoryIntro:
      "This chart summarizes how your streak progressed while repeating the sequence to create your account.",
    repetitionHistoryLoading: "Loading repetition history…",
    repetitionHistoryUnavailable:
      "There is no detailed history for this user. Attempts from before this registration were not retained.",
    repetitionHistoryError: "The repetition history could not be loaded.",
    repetitionAttempts: "Total attempts",
    repetitionFailures: "Failures",
    repetitionGoal: "Attempts to reach goal",
    repetitionGoalUnavailable: "Not reached",
    repetitionChartTitle: "Attempts and consecutive streak",
    repetitionChartDescription:
      "Each point shows the consecutive streak after an attempt. Green points are correct and red points are failures. The top line marks the goal of three.",
    repetitionCorrect: "Correct",
    repetitionFailure: "Failure",
    repetitionGoalLine: "Goal: 3 consecutive correct attempts",
    repetitionConclusionTitle: "Conclusion",
    repetitionConclusionReached:
      "You reached three consecutive correct attempts in {n} attempts, with {failures} failures. This describes repetition during registration only; it is not a general measure of your password's security.",
    repetitionConclusionNoGoal:
      "The available history does not show when the goal was reached. These data describe repetition during registration only and do not measure your password's overall security.",
    repetitionAxisAttempts: "Attempt",
    repetitionAxisStreak: "Streak",
    theProject: "THE PROJECT",
    projectDescription:
      "Research project on graphical authentication and pattern evaluation.",
    myAccount: "My account",
    accountMenu: "My account",
    profile: "My profile",
    security: "Security",
    appearance: "Appearance",
    about: "About Passpoints",
    logout: "Log out",
    viewProfile: "My profile",
    viewSecurity: "Security",
    viewAbout: "About Passpoints",
    languageSwitch: "Change language",
    themeLight: "Light",
    themeDark: "Dark",
    themeToggleLight: "Switch to light mode",
    themeToggleDark: "Switch to dark mode",
    profileNameLabel: "Name",
    profileEmailLabel: "Email",
    profileCopy:
      "Your account uses graphical authentication with one image and five points in a specific order.",
    securityCopy:
      "The selected pattern is only kept during this session in the app.",
    aboutCopy:
      "Passpoints is a research project on graphical authentication and selection pattern analysis.",
    visualPassword: "Your password",
    visualSequenceTitle: "A visual sequence",
    rememberPath: "Remember the path, not the password.",
    sequenceProtected: "Protected sequence",
    howItWorks: "How it works",
    howItWorksText:
      "Choose an image, select five points, and use the same sequence every time you access the app.",
    visualFeature: "Visual",
    personalFeature: "Personal",
    analyticalFeature: "Analyzed",
    easyToRemember: "Easy to remember",
    ownSequence: "Your own sequence",
    detectPatterns: "We detect patterns",
    passpointsHint: "Passpoints, home",
    brandTitle: "Passpoints, home",
    sectionTitle: "Authentication",
    homeSection: "Home",
    footerBrand: "PASSPOINTS",
    accountSummary: "My account",
    noSelection: "No selection",
    notSelected: "Not selected",
    accountThemeLabelLight: "Light",
    accountThemeLabelDark: "Dark",
    passwordConfirmationTitle: "Sequence accepted!",
    passwordConfirmationHint: "Repeat the sequence. You have {n} times left.",
    passwordConfirmationLast: "Repeat the sequence one last time.",
    passwordConfirmationWrongTitle: "The sequence does not match",
    passwordConfirmationWrongHint: "Your streak was reset. Repeat the sequence correctly {n} times in a row.",
    passwordConfirmationAdaptiveStart: "Sequence saved. Repeat it twice to automatically adapt the tolerance.",
    passwordConfirmationAdaptiveProgress: "Good. Repeat it {n} more times; the tolerance is adapting to your points.",
    passwordConfirmationAdaptiveRetry: "The sequence did not match and the streak was reset. Repeat it correctly {n} times; the tolerance will adapt during confirmation.",
    passwordConfirmationManualProgress:
      "Good. Repeat it {n} more times; your chosen tolerance radius will stay fixed.",
    passwordConfirmationManualRetry:
      "The sequence did not match and the streak was reset. Repeat it correctly {n} times; your chosen radius will stay fixed.",
    changePassword: "Change password",
    passwordConfirmationButton: "Continue",
    pointsTooClose: "The points are too close. Move them farther apart so their tolerance areas do not overlap.",
  },
};

window.PasspointsCurrentLanguage =
  localStorage.getItem(LANGUAGE_STORAGE_KEY) || "es";

function t(key, params = {}) {
  const language = window.PasspointsCurrentLanguage || "es";
  let translation = window.PasspointsTranslations?.[language]?.[key] || key;

  Object.entries(params).forEach(([key, value]) => {
    translation = translation.replace(`{${key}}`, value);
  });

  return translation;
}

function applyLanguageStrings() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key && t(key) !== key) {
      element.textContent = t(key);
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (key && t(key) !== key) {
      element.placeholder = t(key);
    }
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (key && t(key) !== key) {
      element.setAttribute("aria-label", t(key));
    }
  });
  const languageToggle = document.getElementById("language-toggle");
  if (languageToggle) {
    languageToggle.textContent =
      window.PasspointsCurrentLanguage === "es" ? "EN" : "ES";
    languageToggle.setAttribute(
      "aria-label",
      window.PasspointsCurrentLanguage === "es"
        ? "Switch language to English"
        : "Cambiar idioma a español",
    );
    languageToggle.title =
      window.PasspointsCurrentLanguage === "es" ? "English" : "Español";
  }
}

function setLanguage(language) {
  const nextLanguage = language === "en" ? "en" : "es";
  window.PasspointsCurrentLanguage = nextLanguage;
  localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
  document.documentElement.lang = nextLanguage;
  applyLanguageStrings();
  document.dispatchEvent(new CustomEvent("language-changed"));
  if (typeof window.refreshLanguageUI === "function") {
    window.refreshLanguageUI();
  }
}

window.refreshLanguageUI = function refreshLanguageUI() {
  if (typeof window.renderHome === "function") {
    const current = window.currentUserState || null;
    if (current) {
      window.renderHome(current);
      if (typeof window.updateAccountUser === "function") {
        window.updateAccountUser(current.user);
      }
    }
  }
};

let currentUser = null;

const AUTHENTICATED_STATE_KEY = "passpoints_authenticated_state";

function showView(viewName, { scroll = true } = {}) {
  const authView = document.getElementById("auth-view");
  const homeView = document.getElementById("home-view");
  const authenticated = viewName === "home";
  authView.hidden = authenticated;
  homeView.hidden = !authenticated;
  if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadView(viewName) {
  const target = document.getElementById(`${viewName}-view`);
  const response = await fetch(`views/${viewName}.html`);
  if (!response.ok) throw new Error(`No se pudo cargar la vista ${viewName}.`);
  target.innerHTML = await response.text();
  applyLanguageStrings();
}

function handleAuthenticated(userState) {
  currentUser = userState;
  window.currentUserState = userState;
  try {
    sessionStorage.setItem(
      AUTHENTICATED_STATE_KEY,
      JSON.stringify({
        user: userState.user,
        imageId: userState.image.id,
        fractions: userState.fractions,
        registered: userState.registered,
      }),
    );
  } catch (error) {
    console.error("Could not preserve the authenticated feed state:", error);
  }
  renderHome(currentUser);
  updateAccountUser(currentUser.user);
  showView("home");
  loadRepetitionHistory();
}

async function loadRepetitionHistory() {
  const token = sessionStorage.getItem("passpoints_access_token");
  if (!token || !currentUser) return;
  try {
    const [history, securityStatus, authenticationSummary, authenticationTimeline, loginHistory, accessErrors] =
      await Promise.all([
        getRepetitionHistory(token),
        getSecurityStatus(token),
        getAuthenticationSummary(token),
        getAuthenticationTimeline(token),
        getAuthenticationHistory(token, 1, 20),
        getAuthenticationAccessErrors(token),
      ]);
    if (sessionStorage.getItem("passpoints_access_token") !== token) return;
    currentUser.repetitionHistory = history;
    currentUser.securityStatus = securityStatus;
    currentUser.authenticationSummary = authenticationSummary;
    currentUser.authenticationTimeline = authenticationTimeline;
    currentUser.loginHistory = loginHistory;
    currentUser.accessErrors = accessErrors.failed_attempts_before_access;
    window.currentUserState = currentUser;
    renderHome(currentUser);
  } catch (error) {
    console.error("Could not load repetition history:", error);
    if (
      sessionStorage.getItem("passpoints_access_token") === token &&
      typeof window.showRepetitionHistoryError === "function"
    ) {
      window.showRepetitionHistoryError();
    }
  }
}

async function loadLoginHistoryPage(page) {
  const token = sessionStorage.getItem("passpoints_access_token");
  if (!token || !currentUser) return;
  try {
    currentUser.loginHistory = await getAuthenticationHistory(token, page, 20);
    currentUser.accessErrors = (
      await getAuthenticationAccessErrors(token)
    ).failed_attempts_before_access;
    if (sessionStorage.getItem("passpoints_access_token") !== token) return;
    window.currentUserState = currentUser;
    renderHome(currentUser);
  } catch (error) {
    console.error("Could not load authentication history page:", error);
  }
}

async function evaluateCurrentCredential() {
  const token = sessionStorage.getItem("passpoints_access_token");
  if (!token || !currentUser) return;
  try {
    currentUser.securityStatus = await evaluateCurrentSecurity(token);
    if (sessionStorage.getItem("passpoints_access_token") !== token) return;
    window.currentUserState = currentUser;
    renderHome(currentUser);
  } catch (error) {
    console.error("Could not evaluate graphical-password security:", error);
    const message = document.getElementById("credential-security-explanation");
    if (message) message.textContent =
      window.PasspointsCurrentLanguage === "es"
        ? "No se pudo completar la evaluación. Inténtalo de nuevo."
        : "The evaluation could not be completed. Please try again.";
  }
}

function logout() {
  sessionStorage.removeItem("passpoints_access_token");
  sessionStorage.removeItem(AUTHENTICATED_STATE_KEY);
  sessionStorage.removeItem("passpoints_auth_progress");
  sessionStorage.removeItem("passpoints-feed-tab");
  currentUser = null;
  window.currentUserState = null;
  closeAccountMenu();
  resetAuth();
  sessionStorage.removeItem("passpoints_auth_progress");
  showView("auth");
}

function restoreAuthenticatedState() {
  const token = sessionStorage.getItem("passpoints_access_token");
  const saved = sessionStorage.getItem(AUTHENTICATED_STATE_KEY);
  if (!token || !saved) {
    if (saved && !token) sessionStorage.removeItem(AUTHENTICATED_STATE_KEY);
    return false;
  }

  try {
    const state = JSON.parse(saved);
    const image = getCatalogImage(state.imageId);
    const fractionsAreValid =
      Array.isArray(state.fractions) &&
      state.fractions.length === 5 &&
      state.fractions.every(
        ({ x, y } = {}) =>
          Number.isFinite(x) &&
          Number.isFinite(y) &&
          x >= 0 &&
          x <= 1 &&
          y >= 0 &&
          y <= 1,
      );
    if (
      !image ||
      !fractionsAreValid ||
      typeof state.user?.id !== "string" ||
      typeof state.user?.username !== "string" ||
      (state.user?.email !== null && typeof state.user?.email !== "string") ||
      typeof state.registered !== "boolean"
    )
      throw new Error("Saved authenticated state is incomplete.");

    currentUser = {
      user: state.user,
      image,
      fractions: state.fractions,
      security: null,
      registered: state.registered,
    };
    window.currentUserState = currentUser;
    renderHome(currentUser);
    updateAccountUser(currentUser.user);
    showView("home", { scroll: false });
    loadRepetitionHistory();
    return true;
  } catch (error) {
    console.error("Could not restore the authenticated feed state:", error);
    sessionStorage.removeItem(AUTHENTICATED_STATE_KEY);
    sessionStorage.removeItem("passpoints_access_token");
    return false;
  }
}

async function initializeApp() {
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

  const languageToggle = document.getElementById("language-toggle");
  if (languageToggle) {
    languageToggle.addEventListener("click", () => {
      setLanguage(window.PasspointsCurrentLanguage === "es" ? "en" : "es");
      if (typeof window.refreshLanguageUI === "function")
        window.refreshLanguageUI();
    });
  }

  setLanguage(window.PasspointsCurrentLanguage);

  await Promise.all([loadView("auth"), loadView("home")]);
  const accountMount = document.getElementById("account-mount");
  const accountResponse = await fetch("views/account.html");
  if (!accountResponse.ok)
    throw new Error("No se pudo cargar la vista account.");
  accountMount.innerHTML = await accountResponse.text();

  initializeImageSelector();
  initializePointSelector();
  const restoreForm = initializeAuth({
    onAuthenticated: handleAuthenticated,
    onCredentialChanged: () => logout(),
  });
  initializeHome();
  window.loadLoginHistoryPage = loadLoginHistoryPage;
  window.evaluateSecurityFromFeed = evaluateCurrentCredential;
  window.startCredentialChange = () => window.beginCredentialChange?.();
  window.showAuthForCredentialChange = () => showView("auth");
  window.showAuthenticatedHome = () => showView("home");
  initializeAccount({
    onLogout: logout,
    onThemeChange: applyTheme,
    onEvaluateSecurity: evaluateCurrentCredential,
    onChangePassword: () => window.beginCredentialChange?.(),
  });
  applyLanguageStrings();
  if (restoreAuthenticatedState()) return;
  await restoreForm();
  showView("auth", { scroll: false });
}

document.getElementById("theme-switch").addEventListener("change", (event) => {
  applyTheme(event.currentTarget.checked ? "dark" : "light");
});

document.addEventListener("DOMContentLoaded", initializeApp, { once: true });
