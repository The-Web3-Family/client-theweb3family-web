const DFS = "https://api.dataforseo.com/v3";
const LOCATION = "Los Angeles,California,United States";
const CACHE_SECONDS = 7 * 24 * 60 * 60;
const PER_IP_DAILY = 3;
const SITE_DAILY = 100;
const DIRECTORIES = [
  "yelp", "facebook", "instagram", "linkedin", "guidestar", "candid", "charitynavigator",
  "wikipedia", "youtube", "google", "nextdoor", "idealist", "greatnonprofits", "twitter", "x.com",
  "tiktok", "yellowpages", "bbb.org", "mapquest", "propublica",
];

function clean(value) {
  return String(value || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 80);
}

function cleanDomain(input) {
  let d = clean(input).toLowerCase();
  d = d.replace(/^[a-z]+:\/\//, "").replace(/^www\./, "").split(/[\/?#]/)[0].split(":")[0];
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d)) return "";
  if (/^\d+(\.\d+){3}$/.test(d) || d.endsWith(".local") || d === "localhost") return "";
  return d;
}

function bareHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

function sameSite(host, domain) {
  return host === domain || host.endsWith("." + domain);
}

async function redis(command) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(command),
    });
    const j = await r.json();
    return j.result ?? null;
  } catch {
    return null;
  }
}

async function bump(key, seconds) {
  const n = await redis(["INCR", key]);
  if (n === 1) await redis(["EXPIRE", key, seconds]);
  return n;
}

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const j = await r.json();
    return Boolean(j.success);
  } catch {
    return false;
  }
}

async function dfs(path, task) {
  const auth = Buffer.from(`${process.env.DATAFORSEO_LOGIN}:${process.env.DATAFORSEO_PASSWORD}`).toString("base64");
  const r = await fetch(`${DFS}${path}`, {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify([task]),
  });
  const j = await r.json();
  const t = j && j.tasks && j.tasks[0];
  if (!t || t.status_code !== 20000) {
    const err = new Error((t && t.status_message) || j.status_message || "DataForSEO error");
    err.cost = (t && t.cost) || 0;
    throw err;
  }
  return { result: (t.result && t.result[0]) || null, cost: t.cost || 0 };
}

async function dfsRetry(path, task) {
  try {
    return await dfs(path, task);
  } catch (e) {
    const again = await dfs(path, task);
    again.cost += e.cost || 0;
    return again;
  }
}

function pageBasics(result, domain) {
  const items = (result && result.items) || [];
  const home = items.find((p) => sameSite(bareHost(p.url), domain) && /^https?:\/\/[^/]+\/?$/.test(p.url)) || items[0];
  if (!home) return null;
  const meta = home.meta || {};
  const title = meta.title || "";
  const h1s = (meta.htags && meta.htags.h1) || [];
  const seconds = home.page_timing && home.page_timing.duration_time ? home.page_timing.duration_time / 1000 : null;
  const donate = items.find((p) => /\/donate/.test(p.url || ""));
  return {
    status: home.status_code,
    https: /^https:/.test(home.url || "") || Boolean(home.checks && home.checks.is_https),
    title,
    titleOk: title.length >= 30 && title.length <= 65,
    description: meta.description || "",
    oneH1: h1s.length === 1,
    seconds,
    fast: seconds !== null ? seconds < 3 : null,
    donatePage: donate ? donate.status_code === 200 : null,
  };
}

function rankedKeywords(result) {
  const items = (result && result.items) || [];
  const list = items
    .map((it) => {
      const kw = it.keyword_data && it.keyword_data.keyword;
      const pos = it.ranked_serp_element && it.ranked_serp_element.serp_item && it.ranked_serp_element.serp_item.rank_group;
      const vol = it.keyword_data && it.keyword_data.keyword_info && it.keyword_data.keyword_info.search_volume;
      return kw ? { keyword: kw, position: pos || null, volume: vol || 0 } : null;
    })
    .filter(Boolean);
  const total = (result && result.total_count) || list.length;
  return { total, top: list.slice(0, 5) };
}

function competitors(result, domain) {
  const items = (result && result.items) || [];
  return items
    .filter((it) => {
      const size = it.full_domain_metrics && it.full_domain_metrics.organic && it.full_domain_metrics.organic.count;
      return !size || size < 200000;
    })
    .map((it) => String(it.domain || "").replace(/^www\./, ""))
    .filter((d) => d && !sameSite(d, domain) && !DIRECTORIES.some((x) => d.includes(x)) && !d.endsWith(".gov"))
    .slice(0, 5);
}

function localSearch(result, domain) {
  const items = ((result && result.items) || [])
    .filter((it) => it.type === "organic" || it.type === "local_pack")
    .sort((a, b) => (a.rank_absolute || 0) - (b.rank_absolute || 0));
  const host = (it) => String(it.domain || "").replace(/^www\./, "").toLowerCase();
  const top = items.slice(0, 5).map((it) => ({
    title: it.title || host(it),
    domain: host(it),
    maps: it.type === "local_pack",
    mine: sameSite(host(it), domain),
  }));
  const index = items.findIndex((it) => sameSite(host(it), domain));
  return { top, position: index >= 0 ? index + 1 : null };
}

function mapsListing(result, domain) {
  const it = result && result.items && result.items[0];
  if (!it) return { found: false };
  const host = it.url ? bareHost(it.url) : it.domain || "";
  const days = it.work_time && it.work_time.work_hours && it.work_time.work_hours.timetable;
  return {
    found: true,
    name: it.title,
    category: it.category || "",
    linksToSite: Boolean(host) && sameSite(host, domain),
    hasWebsite: Boolean(it.url),
    phone: Boolean(it.phone),
    hours: Boolean(days && Object.keys(days).length),
    photos: it.total_photos || 0,
    rating: it.rating && it.rating.value ? it.rating.value : null,
    reviews: it.rating && it.rating.votes_count ? it.rating.votes_count : 0,
    claimed: Boolean(it.is_claimed),
  };
}

function score(report, what, city) {
  const checks = [];
  const add = (section, ok, points, good, fix, why) => {
    if (ok === null || ok === undefined) return;
    checks.push({ section, ok: Boolean(ok), points, good, fix, why });
  };
  const m = report.maps;
  if (m) {
    add("maps", m.found, 15, "Your Google Maps listing is set up.", "Set up your free Google Maps listing", "Most people look you up on Google Maps before they call, visit, or give.");
    if (m.found) {
      add("maps", m.linksToSite, 5, "Your Google Maps listing links to your website.", "Add your website link to your Google Maps listing", "It sends people from Maps straight to your site and your donate page.");
      add("maps", m.phone, 3, "Your Google Maps listing has your phone number.", "Add your phone number to your Google Maps listing", "People can tap it to call you right away.");
      add("maps", m.hours, 4, "Your Google Maps listing shows your hours.", "Add your hours to your Google Maps listing", "People want to know when they can reach you or stop by.");
      add("maps", m.photos >= 3, 3, "Your Google Maps listing has photos.", "Add a few photos to your Google Maps listing", "Photos of your work help people trust you at a glance.");
    }
  }
  if (report.local) {
    add("local", report.local.position !== null && report.local.position <= 10, 25,
      `Your site shows up when people search "${what} ${city}".`,
      `Help Google connect your site to "${what} in ${city}"`,
      "This is how neighbors and donors find groups like yours.");
  }
  const p = report.page;
  if (p) {
    add("page", p.https, 5, "Your site is safe and secure (https).", "Turn on the lock icon (https) for your site", "Browsers warn visitors when a site has no lock icon.");
    add("page", p.titleOk, 5, "Your homepage has a clear Google title.", "Give your homepage a clear Google title", "The title is the blue line people click in Google.");
    add("page", Boolean(p.description), 5, "Your homepage has a Google description.", "Add a short Google description to your homepage", "It is the short summary people read under your name in Google.");
    add("page", p.oneH1, 5, "Your homepage has one clear main heading.", "Give your homepage one clear main heading", "It tells Google and visitors what your page is about.");
    add("page", p.fast, 5, "Your homepage loads quickly.", "Make your homepage load faster on phones", "People leave pages that take too long to open.");
  }
  if (report.keywords) {
    const n = report.keywords.total;
    const pts = n >= 10 ? 20 : n >= 5 ? 14 : n >= 1 ? 8 : 0;
    checks.push({
      section: "keywords", ok: pts === 20, points: 20, earned: pts,
      good: "Google shows your site for many searches.",
      fix: "Get your site showing up for more searches",
      why: "Each search you show up for is another way for people to find you.",
    });
  }
  const max = checks.reduce((s, c) => s + c.points, 0);
  const earned = checks.reduce((s, c) => s + (c.earned !== undefined ? c.earned : c.ok ? c.points : 0), 0);
  const total = max ? Math.round((earned / max) * 100) : 0;
  const order = (a, b) => b.points - a.points;
  return {
    score: total,
    working: checks.filter((c) => c.ok).sort(order).slice(0, 2).map((c) => c.good),
    wins: checks.filter((c) => !c.ok).sort(order).slice(0, 3).map((c) => ({ title: c.fix, why: c.why })),
  };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.status(405).json({ error: "Use the form on the checkup page." });
    return;
  }
  const body = req.body || {};
  const domain = cleanDomain(body.website);
  const org = clean(body.org);
  const city = clean(body.city);
  const what = clean(body.what).toLowerCase();
  if (!domain || !org || !city || !what) {
    res.status(400).json({ error: "Please fill in all four boxes. Your website should look like myfoodpantry.org." });
    return;
  }
  if (!process.env.DATAFORSEO_LOGIN || !process.env.DATAFORSEO_PASSWORD) {
    res.status(503).json({ error: "The checkup is resting right now. Please call us at (310) 703-6003." });
    return;
  }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const cacheKey = `checkup:${domain}:${what}:${city.toLowerCase()}`;
  const cached = await redis(["GET", cacheKey]);
  if (cached) {
    res.status(200).json({ ...JSON.parse(cached), cached: true });
    return;
  }

  if (!(await verifyTurnstile(body.turnstile, ip))) {
    res.status(403).json({ error: "We could not confirm you are a person. Please refresh the page and try again." });
    return;
  }

  const day = new Date().toISOString().slice(0, 10);
  const mine = await bump(`checkup:ip:${ip}:${day}`, 86400);
  const all = await bump(`checkup:all:${day}`, 86400);
  if ((mine !== null && mine > PER_IP_DAILY) || (all !== null && all > SITE_DAILY)) {
    res.status(429).json({ error: "You have run today's free checkups. Come back tomorrow, or call us at (310) 703-6003." });
    return;
  }

  const site = `https://${domain}`;
  const [pages, ranked, comps, serp, maps] = await Promise.allSettled([
    dfs("/on_page/instant_pages", { url: `${site}/` }).then(async (home) => {
      const extra = await Promise.allSettled([
        dfs("/on_page/instant_pages", { url: `${site}/donate` }),
      ]);
      const items = [...((home.result && home.result.items) || [])];
      let cost = home.cost;
      for (const x of extra) {
        if (x.status === "fulfilled") {
          cost += x.value.cost;
          items.push(...((x.value.result && x.value.result.items) || []));
        }
      }
      return { result: { items }, cost };
    }),
    dfs("/dataforseo_labs/google/ranked_keywords/live", {
      target: domain, location_code: 2840, language_code: "en", limit: 10,
      order_by: ["keyword_data.keyword_info.search_volume,desc"],
    }),
    dfs("/dataforseo_labs/google/competitors_domain/live", {
      target: domain, location_code: 2840, language_code: "en", limit: 10,
    }),
    dfsRetry("/serp/google/organic/live/advanced", {
      keyword: `${what} ${city}`, location_name: LOCATION, language_code: "en", device: "mobile", depth: 10,
    }),
    dfs("/business_data/google/my_business_info/live", {
      keyword: `${org} ${city}`, location_name: LOCATION, language_code: "en",
    }),
  ]);

  const ok = (x) => (x.status === "fulfilled" ? x.value : null);
  const cost = [pages, ranked, comps, serp, maps].reduce(
    (s, x) => s + (x.status === "fulfilled" ? x.value.cost : (x.reason && x.reason.cost) || 0), 0);

  const report = {
    domain, org, city, what,
    checkedOn: new Date().toISOString(),
    page: ok(pages) ? pageBasics(ok(pages).result, domain) : null,
    keywords: ok(ranked) ? rankedKeywords(ok(ranked).result) : null,
    competitors: ok(comps) ? competitors(ok(comps).result, domain) : null,
    local: ok(serp) ? localSearch(ok(serp).result, domain) : null,
    maps: ok(maps) ? mapsListing(ok(maps).result, domain) : null,
  };
  Object.assign(report, score(report, what, city));
  report.costCents = Math.max(1, Math.round(cost * 100));

  if (!report.page && !report.keywords && !report.local && !report.maps) {
    res.status(502).json({ error: "Google's data did not come back this time. Please try again in a minute." });
    return;
  }

  console.log(JSON.stringify({ checkup: domain, cost: Number(cost.toFixed(5)) }));
  await redis(["SET", cacheKey, JSON.stringify(report), "EX", CACHE_SECONDS]);
  res.status(200).json(report);
}
