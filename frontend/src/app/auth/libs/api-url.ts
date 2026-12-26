export function getApiBaseUrl() {
  const apiBaseUrl = process.env.API_INTERNAL_URL;

  if (!apiBaseUrl) {
    throw new Error("API_INTERNAL_URL is not set");
  }

  return apiBaseUrl.replace(/\/$/, "");
}
