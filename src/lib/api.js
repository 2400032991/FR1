const API_BASE_URL = "http://localhost:8081";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
}

export const api = {
  login(payload) {
    return request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  register(payload) {
    return request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  createReport(payload) {
    return request("/api/reports", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  getReports(userId) {
    const query = userId ? `?userId=${userId}` : "";
    return request(`/api/reports${query}`);
  },
};
