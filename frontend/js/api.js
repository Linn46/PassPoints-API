const API_ORIGIN = "http://127.0.0.1:8001";
const ANALYSIS_URL = `${API_ORIGIN}/api/v1/analysis`;

class ApiError extends Error {
  constructor(status, detail) {
    super(detail);
    this.status = status;
  }
}

async function requestJson(url, payload, method = "POST", headers = {}) {
  let response;
  try {
    response = await fetch(url, {
      method,
      headers: {
        ...(payload !== undefined ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      ...(payload !== undefined ? { body: JSON.stringify(payload) } : {}),
    });
  } catch (error) {
    console.error("Passpoints API connection error:", error);
    throw new ApiError(0, "connection");
  }

  let data = {};
  if (response.status !== 204) {
    try {
      data = await response.json();
    } catch (error) {
      console.error("Passpoints API returned a non-JSON response:", error);
    }
  }
  if (!response.ok) {
    console.error("Passpoints API request failed:", response.status, data);
    const detail = Array.isArray(data.detail)
      ? data.detail.map((entry) => `${entry.loc?.[1] ?? ""}: ${entry.msg}`).join("; ")
      : (data.message ?? data.detail ?? data.error ?? "request_failed");
    throw new ApiError(response.status, detail);
  }
  return data;
}

function authPayload(image, points) {
  return {
    image_id: image.id,
    image_width: image.width,
    image_height: image.height,
    points,
  };
}

async function analyzeSelection(
  image,
  points,
  methods = ["delaunay_statistical"],
) {
  const selectedMethods =
    methods && methods.length > 0 ? methods : ["delaunay_statistical"];
  return requestJson(ANALYSIS_URL, {
    image_width: image.width,
    image_height: image.height,
    alpha: 0.05,
    points,
    methods: selectedMethods,
  });
}

async function registerAccount(
  username,
  email,
  image,
  points,
  confirmationPoints = null,
  repetitionCount = null,
  evaluateSecurity = false,
  toleranceMode = "adaptive",
  toleranceRadius = null,
) {
  const payload = {
    username,
    email,
    ...authPayload(image, points),
    evaluate_security: evaluateSecurity,
    tolerance_mode: toleranceMode,
  };
  if (confirmationPoints?.length) payload.confirmation_points = confirmationPoints;
  if (repetitionCount !== null) payload.repetition_count = repetitionCount;
  if (toleranceMode === "manual") {
    payload.tolerance_radius = toleranceRadius;
  }
  if (confirmationPoints && confirmationPoints.length > 0) {
    payload.confirmation_points = confirmationPoints;
  }
  if (repetitionCount !== null) {
    payload.repetition_count = repetitionCount;
  }
  return requestJson(`${API_ORIGIN}/auth/register`, payload);
}

async function registerRepetition(registrationId, points) {
  return requestJson(
    `${API_ORIGIN}/auth/register/${encodeURIComponent(registrationId)}/repetitions`,
    { points },
  );
}

async function cancelRegistration(registrationId) {
  return requestJson(
    `${API_ORIGIN}/auth/register/${encodeURIComponent(registrationId)}`,
    undefined,
    "DELETE",
  );
}

async function authenticate(email, image, points) {
  return requestJson(`${API_ORIGIN}/auth/login`, {
    email,
    ...authPayload(image, points),
  });
}

async function getLoginImageOptions(email, imageIds) {
  return requestJson(`${API_ORIGIN}/auth/login-images`, {
    email,
    image_ids: imageIds,
  });
}

function authenticatedRequest(url, accessToken, payload, method = "GET") {
  return requestJson(url, payload, method, {
    Authorization: `Bearer ${accessToken}`,
  });
}

async function getRepetitionHistory(accessToken) {
  return authenticatedRequest(
    `${API_ORIGIN}/auth/repetition-history`,
    accessToken,
  );
}

async function getSecurityStatus(accessToken) {
  return authenticatedRequest(`${API_ORIGIN}/auth/security-status`, accessToken);
}

async function evaluateCurrentSecurity(accessToken) {
  return authenticatedRequest(
    `${API_ORIGIN}/auth/security-evaluation`,
    accessToken,
    {},
    "POST",
  );
}

async function getAuthenticationSummary(accessToken) {
  return authenticatedRequest(
    `${API_ORIGIN}/auth/statistics/summary`,
    accessToken,
  );
}

async function getAuthenticationHistory(accessToken, page = 1, pageSize = 20) {
  const query = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
  });
  return authenticatedRequest(
    `${API_ORIGIN}/auth/statistics/history?${query}`,
    accessToken,
  );
}

async function getAuthenticationTimeline(accessToken, days = 30) {
  const query = new URLSearchParams({ days: String(days) });
  return authenticatedRequest(
    `${API_ORIGIN}/auth/statistics/timeline?${query}`,
    accessToken,
  );
}

async function getAuthenticationAccessErrors(accessToken) {
  return authenticatedRequest(
    `${API_ORIGIN}/auth/statistics/access-errors`,
    accessToken,
  );
}

async function changeGraphicalPassword(accessToken, payload) {
  return authenticatedRequest(
    `${API_ORIGIN}/auth/change-graphical-password`,
    accessToken,
    payload,
    "POST",
  );
}

async function verifyGraphicalCredential(accessToken, image, points) {
  return authenticatedRequest(
    `${API_ORIGIN}/auth/verify-graphical-credential`,
    accessToken,
    authPayload(image, points),
    "POST",
  );
}
