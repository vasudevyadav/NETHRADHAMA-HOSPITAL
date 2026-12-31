(() => {
  const q = new URLSearchParams(location.search);
  const get = (k) => (q.get(k) || "").slice(0, 120);
  const s = get("utm_source").toLowerCase(),
    m = get("utm_medium").toLowerCase();
  const paid = /^(cpc|ppc|paid|paid_social|paid_search|paid-social|cpm)$/.test(
    m,
  );
  const ref = document.referrer && new URL(document.referrer).hostname;
  const source =
    get("gclid") ||
    get("gbraid") ||
    get("wbraid") ||
    s === "google_ads" ||
    (paid && s === "google")
      ? "Google Ads"
      : s === "meta_ads" ||
          (paid && /^(fb|facebook|instagram|ig|meta)$/.test(s))
        ? "Meta Ads"
        : s === "gbp" || m === "gbp"
          ? "GBP"
          : m === "organic" ||
              (!s && /(^|\.)(google|bing|yahoo|duckduckgo)\./.test(ref))
            ? "SEO"
            : s
              ? "Other"
              : ref && ref !== location.hostname
                ? "Referral"
                : "Direct";
  try {
    if (!sessionStorage.getItem("visit") || s || m || source.endsWith(" Ads"))
      sessionStorage.setItem(
        "visit",
        JSON.stringify({
          source,
          landingPage: location.pathname,
          campaign: get("utm_campaign"),
          medium: m,
          utmSource: s,
        }),
      );
  } catch {}
})();
