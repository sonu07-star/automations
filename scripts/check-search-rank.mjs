const API_KEY = process.env.SERPAPI_API_KEY || "";
const SITE_URL = process.env.SEARCH_SITE_URL || "https://forecastwallet.com/";
const QUERY = process.env.SEARCH_QUERY || "forecast wallet";
const TARGET_HOST = new URL(SITE_URL).hostname.replace(/^www\./, "");

function hostMatches(link = "") {
  try {
    const host = new URL(link).hostname.replace(/^www\./, "");
    return host === TARGET_HOST;
  } catch {
    return false;
  }
}

async function fetchSerpApi() {
  if (!API_KEY) {
    throw new Error("SERPAPI_API_KEY is not configured. Add it as a GitHub Actions secret.");
  }

  const url = new URL("https://serpapi.com/search.json");
  url.searchParams.set("engine", "google");
  url.searchParams.set("q", QUERY);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("num", "20");
  url.searchParams.set("hl", "en");
  url.searchParams.set("gl", "us");

  const response = await fetch(url);
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `SerpAPI request failed with ${response.status}`);
  }
  return payload;
}

function summarize(payload) {
  const organic = Array.isArray(payload.organic_results) ? payload.organic_results : [];
  const match = organic.find(result => hostMatches(result.link));
  const topResults = organic.slice(0, 5).map(result => ({
    position: result.position,
    title: result.title,
    link: result.link,
  }));

  return {
    checkedAt: new Date().toISOString(),
    query: QUERY,
    targetHost: TARGET_HOST,
    found: Boolean(match),
    position: match?.position || null,
    title: match?.title || "",
    link: match?.link || "",
    topResults,
  };
}

const payload = await fetchSerpApi();
const summary = summarize(payload);

console.log(JSON.stringify(summary, null, 2));
console.log(
  summary.found
    ? `Forecast Wallet found at Google position ${summary.position} for "${QUERY}".`
    : `Forecast Wallet was not found in the top 20 Google results for "${QUERY}".`
);
