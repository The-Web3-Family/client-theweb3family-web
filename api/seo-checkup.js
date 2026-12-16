import crypto from "node:crypto";

const DFS_BASE = "https://api.dataforseo.com/v3";
const LOCATION_NAME = "Los Angeles,California,United States";
const LOCATION_CODE = 2840;
const LANGUAGE_CODE = "en";
const REPORT_TTL_SECONDS = 7 * 24 * 60 * 60;
const IP_DAILY_CAP = 3;
const SITE_DAILY_CAP = 100;
const CALL_TIMEOUT_MS = 40000;
const RETRY_WINDOW_MS = 15000;

const DIRECTORIES = [
  "yelp", "facebook", "instagram", "linkedin", "guidestar", "candid",
  "charitynavigator", "wikipedia", "youtube", "google", "nextdoor",
  "idealist", "greatnonprofits", "reddit", "twitter", "x", "tiktok", "pinterest",
];

const BLOCKED_SUFFIXES = [
  "localhost", "local", "internal", "lan", "home", "corp", "test", "example", "invalid", "arpa",
];

export const MESSAGES = {
  input: "Please fill in all four boxes. Your website should look like myfoodpantry.org.",
  bot: "Please finish the quick check that shows you are a person, then try again.",
  cap: "You have run today's free checkups. Come back tomorrow, or call us at (310) 703-6003.",
  down: "Something went wrong on our side. Please try again in a minute, or call us at (310) 703-6003.",
};

const CHECKS = [
  {
    id: "maps_found",
    points: 15,
    section: "maps",
    win: () => "Set up your free Google Maps listing",
    pass: () => "Your Google Maps listing is set up",
    why: "Most people look for local help on Google Maps first, and a free listing puts you there.",
  },
  {
    id: "maps_website",
    points: 5,
    section: "maps",
    needsListing: true,
    win: () => "Add your website link to your Google Maps listing",
    pass: () => "Your Google Maps listing links to your website",
    why: "A website link on your listing sends people straight to your full story and your donation page.",
  },
  {
    id: "maps_phone",
    points: 3,
    section: "maps",
    needsListing: true,
    win: () => "Add your phone number to your Google Maps listing",
    pass: () => "Your Google Maps listing shows your phone number",
    why: "A phone number on your listing lets people call you with one tap.",
  },
  {
    id: "maps_hours",
    points: 4,
    section: "maps",
    needsListing: true,
    win: () => "Add your hours to your Google Maps listing",
    pass: () => "Your Google Maps listing shows your hours",
    why: "Hours on your listing tell people when they can reach you or stop by.",
  },
  {
    id: "maps_photos",
    points: 3,
    section: "maps",
    needsListing: true,
    win: () => "Add a few photos to your Google Maps listing",
    pass: () => "Your Google Maps listing has photos",
    why: "Photos show people your work is real before they ever visit.",
  },
  {
    id: "local_top10",
    points: 25,
    section: "local",
    win: (i) => `Help Google connect your site to “${i.what} in ${i.city}”`,
    pass: (i) => `Your site shows up when people search “${i.what} in ${i.city}”`,
    why: "This is the search people in your city use when they need help like yours.",
  },
  {
    id: "https",
    points: 5,
    section: "page",
    win: () => "Turn on the lock icon (https) for your site",
    pass: () => "Your site uses the lock icon (https)",
    why: "The lock icon tells visitors and Google that your site is safe to use.",
  },
  {
    id: "title",
    points: 5,
    section: "page",
    win: () => "Give your homepage a clear Google title",
    pass: () => "Your homepage has a clear Google title",
    why: "The title is the blue line people tap on Google, so it should say who you are.",
  },
  {
    id: "description",
    points: 5,
    section: "page",
    win: () => "Add a short Google description to your homepage",
    pass: () => "Your homepage has a Google description",
    why: "The description is the short line under your name on Google that helps people choose you.",
  },
  {
    id: "heading",
    points: 5,
    section: "page",
    win: () => "Give your homepage one clear main heading",
    pass: () => "Your homepage has one clear main heading",
    why: "One clear heading tells Google and visitors what your page is about.",
  },
  {
    id: "speed",
    points: 5,
    section: "page",
    win: () => "Make your homepage load faster on phones",
    pass: () => "Your homepage loads quickly",
    why: "Most visitors are on phones, and they leave pages that load slowly.",
  },
  {
    id: "keywords",
    points: 20,
    section: "keywords",
    win: () => "Get your site showing up for more searches",
    pass: () => "Your site already shows up for many Google searches",
    why: "Each search where you show up is one more way for people to find you.",
  },
];

export function cleanText(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

export function normalizeDomain(value) {
  let s = String(value ?? "").trim().toLowerCase();
  if (!s || s.length > 300) return null;
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, "");
  s = s.split(/[/?#\\]/)[0];
  s = s.replace(/^.*@/, "");
  s = s.replace(/:\d*$/, "");
  s = s.replace(/^www\./, "");
  s = s.replace(/\.+$/, "");
  if (!s || s.length > 253 || !s.includes(".")) return null;
  if (s.includes(":") || s.includes("[") || /^[\d.]+$/.test(s)) return null;
  const labels = s.split(".");
  if (BLOCKED_SUFFIXES.includes(labels[labels.length - 1])) return null;
  const labelOk = (label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label);
  if (!labels.every(labelOk)) return null;
  if (!/^[a-z]{2,63}$/.test(labels[labels.length - 1])) return null;
  return s;
}

export function readInput(body) {
  const domain = normalizeDomain(body?.website);
  const org = cleanText(body?.org);
  const city = cleanText(body?.city);
  const what = cleanText(body?.what);
  if (!domain || !org || !city || !what) return { ok: false };
  return { ok: true, domain, org, city, what };
}

function bareHost(host) {
  return String(host ?? "").toLowerCase().replace(/^www\./, "").replace(/\.+$/, "");
}

function sameSite(host, domain) {
  const h = bareHost(host);
  return h === domain || h.endsWith(`.${domain}`);
}

function hostOf(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

function nameWords(text) {
  const stop = new Set(["the", "of", "and", "a", "an", "for", "in", "inc", "org", "foundation", "&"]);
  return String(text ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9& ]+/g, " ")
    .split(/\s+/)
    .filter((w) => w && !stop.has(w));
}

function namesMatch(listingName, orgName) {
  const want = nameWords(orgName);
  if (!want.length) return false;
  const have = new Set(nameWords(listingName));
  const hits = want.filter((w) => have.has(w)).length;
  return hits / want.length >= 0.5;
}

function isDirectory(domain) {
  return bareHost(domain).split(".").some((label) => DIRECTORIES.includes(label));
}

function taskOf(response) {
  return response?.tasks?.[0] ?? null;
}

function taskOk(response, extraCodes = []) {
  const task = taskOf(response);
  if (!response || response.status_code !== 20000 || !task) return false;
  return task.status_code === 20000 || extraCodes.includes(task.status_code);
}

export function buildTasks(input) {
  const base = `https://${input.domain}`;
  return {
    page: {
      path: "/on_page/instant_pages",
      body: [{ url: `${base}/` }, { url: `${base}/donate` }],
    },
    keywords: {
      path: "/dataforseo_labs/google/ranked_keywords/live",
      body: [{
        target: input.domain,
        location_code: LOCATION_CODE,
        language_code: LANGUAGE_CODE,
        limit: 10,
        filters: ["ranked_serp_element.serp_item.rank_group", "<=", 20],
        order_by: ["keyword_data.keyword_info.search_volume,desc"],
      }],
    },
    competitors: {
      path: "/dataforseo_labs/google/competitors_domain/live",
      body: [{ target: input.domain, location_code: LOCATION_CODE, language_code: LANGUAGE_CODE, limit: 10 }],
    },
    local: {
      path: "/serp/google/organic/live/advanced",
      retry: true,
      body: [{
        keyword: `${input.what} ${input.city}`,
        location_name: LOCATION_NAME,
        language_code: LANGUAGE_CODE,
        device: "mobile",
        depth: 10,
      }],
    },
    maps: {
      path: "/business_data/google/my_business_info/live",
      body: [{ keyword: `${input.org} ${input.city}`, location_name: LOCATION_NAME, language_code: LANGUAGE_CODE }],
    },
  };
}

function readPage(response, input) {
  if (!taskOk(response)) return { ok: false };
  const home = response.tasks[0]?.result?.[0]?.items?.[0];
  if (!home || !(home.status_code >= 200 && home.status_code < 400)) return { ok: false };
  const donate = response.tasks[1]?.result?.[0]?.items?.[0];
  const meta = home.meta ?? {};
  const titleLength = typeof meta.title_length === "number" ? meta.title_length : String(meta.title ?? "").length;
  const duration = home.page_timing?.duration_time;
  return {
    ok: true,
    https: home.checks?.is_https === true || String(home.url ?? "").startsWith("https://"),
    title: titleLength >= 30 && titleLength <= 65,
    description: String(meta.description ?? "").trim().length > 0,
    heading: (meta.htags?.h1 ?? []).length === 1,
    speed: typeof duration === "number" && duration < 3000,
    donatePage: Boolean(donate && donate.status_code === 200 && sameSite(hostOf(donate.url), input.domain)),
  };
}

function readKeywords(response) {
  if (!taskOk(response)) return { ok: false };
  const result = taskOf(response)?.result?.[0] ?? {};
  const items = (result.items ?? [])
    .map((item) => {
      const rank = item?.ranked_serp_element?.serp_item?.rank_group;
      return { keyword: cleanText(item?.keyword_data?.keyword), page: rank <= 10 ? 1 : 2, rank };
    })
    .filter((item) => item.keyword && typeof item.rank === "number" && item.rank <= 20)
    .slice(0, 5)
    .map(({ keyword, page }) => ({ keyword, page }));
  const total = typeof result.total_count === "number" ? result.total_count : items.length;
  return { ok: true, total, items };
}

function readCompetitors(response, input) {
  if (!taskOk(response)) return { ok: false };
  const items = (taskOf(response)?.result?.[0]?.items ?? [])
    .map((item) => bareHost(item?.domain))
    .filter((domain) => domain && !sameSite(domain, input.domain) && !isDirectory(domain));
  return { ok: true, items: [...new Set(items)].slice(0, 5) };
}

function readLocal(response, input) {
  if (!taskOk(response)) return { ok: false };
  const items = taskOf(response)?.result?.[0]?.items ?? [];
  const rows = [];
  let inTopTen = false;
  for (const item of [...items].sort((a, b) => (a.rank_absolute ?? 0) - (b.rank_absolute ?? 0))) {
    if (item.type === "local_pack") {
      const domain = bareHost(item.domain || hostOf(item.url));
      const isYou = (domain && sameSite(domain, input.domain)) || namesMatch(item.title, input.org);
      if (isYou) inTopTen = true;
      rows.push({ title: cleanText(item.title) || domain, domain, kind: "maps", isYou });
    } else if (item.type === "organic") {
      const domain = bareHost(item.domain || hostOf(item.url));
      const isYou = Boolean(domain) && sameSite(domain, input.domain);
      if (isYou && (item.rank_group ?? 99) <= 10) inTopTen = true;
      rows.push({ title: cleanText(item.title) || domain, domain, kind: "web", isYou });
    }
  }
  return { ok: true, query: `${input.what} in ${input.city}`, inTopTen, items: rows.slice(0, 5) };
}

function readMaps(response, input) {
  if (!taskOk(response, [40102])) return { ok: false };
  const item = (taskOf(response)?.result?.[0]?.items ?? []).find((i) => i && i.type === "google_business_info");
  const listingDomain = item ? bareHost(item.domain || hostOf(item.url)) : "";
  const matches = item && ((listingDomain && sameSite(listingDomain, input.domain)) || namesMatch(item.title, input.org));
  if (!matches) return { ok: true, found: false };
  const hours = item.work_time?.work_hours?.timetable;
  return {
    ok: true,
    found: true,
    name: cleanText(item.title),
    phone: Boolean(item.phone),
    website: Boolean(item.url || item.domain),
    hours: Boolean(hours && Object.values(hours).some((day) => Array.isArray(day) && day.length)),
    photos: typeof item.total_photos === "number" ? item.total_photos : 0,
    rating: typeof item.rating?.value === "number" ? item.rating.value : null,
    reviews: typeof item.rating?.votes_count === "number" ? item.rating.votes_count : 0,
  };
}

function keywordPoints(total) {
  if (total >= 10) return 20;
  if (total >= 5) return 14;
  if (total >= 1) return 8;
  return 0;
}

export function scoreReport(input, parts) {
  const results = [];
  for (const check of CHECKS) {
    const part = parts[check.section];
    if (!part?.ok) continue;
    let earned = 0;
    if (check.section === "maps") {
      if (check.id === "maps_found") earned = part.found ? check.points : 0;
      else if (part.found) {
        const value = { maps_website: part.website, maps_phone: part.phone, maps_hours: part.hours, maps_photos: part.photos >= 3 }[check.id];
        earned = value ? check.points : 0;
      }
    } else if (check.id === "local_top10") {
      earned = part.inTopTen ? check.points : 0;
    } else if (check.section === "page") {
      earned = part[check.id] ? check.points : 0;
    } else if (check.id === "keywords") {
      earned = keywordPoints(part.total);
    }
    const hiddenWin = check.needsListing && !parts.maps.found;
    results.push({ check, earned, passed: earned === check.points, hiddenWin });
  }
  const available = results.reduce((sum, r) => sum + r.check.points, 0);
  const earned = results.reduce((sum, r) => sum + r.earned, 0);
  const score = available ? Math.round((earned / available) * 100) : null;
  const byPoints = (a, b) => b.check.points - a.check.points;
  const working = results
    .filter((r) => r.passed)
    .sort(byPoints)
    .slice(0, 2)
    .map((r) => ({ title: r.check.pass(input) }));
  const wins = results
    .filter((r) => !r.passed && !r.hiddenWin)
    .sort(byPoints)
    .slice(0, 3)
    .map((r) => ({ title: r.check.win(input), why: r.check.why }));
  return { score, available, earned, working, wins };
}

export function buildReport(input, responses, now = new Date()) {
  const parts = {
    page: readPage(responses.page, input),
    keywords: readKeywords(responses.keywords),
    competitors: readCompetitors(responses.competitors, input),
    local: readLocal(responses.local, input),
    maps: readMaps(responses.maps, input),
  };
  const scored = scoreReport(input, parts);
  if (scored.score === null) return null;
  const cost = Object.values(responses).reduce((sum, r) => sum + (r?.__cost ?? 0), 0);
  return {
    version: 1,
    org: input.org,
    city: input.city,
    what: input.what,
    domain: input.domain,
    checkedAt: now.toISOString(),
    score: scored.score,
    working: scored.working,
    wins: scored.wins,
    local: parts.local.ok ? { query: parts.local.query, items: parts.local.items } : null,
    maps: parts.maps.ok ? parts.maps : null,
    keywords: parts.keywords.ok ? { total: parts.keywords.total, items: parts.keywords.items } : null,
    competitors: parts.competitors.ok && parts.competitors.items.length ? parts.competitors.items : null,
    donatePage: parts.page.ok ? parts.page.donatePage : null,
    costCents: Math.max(1, Math.ceil(cost * 100)),
    cost,
  };
}

async function callDataForSEO(path, body, auth) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);
  try {
    const response = await fetch(`${DFS_BASE}${path}`, {
      method: "POST",
      headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const json = await response.json();
    json.__cost = typeof json.cost === "number" ? json.cost : 0;
    return json;
  } finally {
    clearTimeout(timer);
  }
}

export async function runCalls(input, auth, call = callDataForSEO) {
  const tasks = buildTasks(input);
  const started = Date.now();
  const names = Object.keys(tasks);
  const settled = await Promise.allSettled(names.map(async (name) => {
    const task = tasks[name];
    let spent = 0;
    try {
      const first = await call(task.path, task.body, auth);
      spent += first?.__cost ?? 0;
      if (!task.retry || taskOk(first) || Date.now() - started > RETRY_WINDOW_MS) return { ...first, __cost: spent };
    } catch (err) {
      if (!task.retry || Date.now() - started > RETRY_WINDOW_MS) throw err;
    }
    const second = await call(task.path, task.body, auth);
    return { ...second, __cost: spent + (second?.__cost ?? 0) };
  }));
  const responses = {};
  names.forEach((name, i) => {
    responses[name] = settled[i].status === "fulfilled" ? settled[i].value : null;
  });
  return responses;
}

function redisClient() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return async (commands) => {
    const response = await fetch(`${url.replace(/\/+$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
    });
    if (!response.ok) throw new Error(`redis ${response.status}`);
    const json = await response.json();
    return json.map((entry) => entry.result);
  };
}

function sha(value) {
  return crypto.createHash("sha256").update(value).digest("hex").slice(0, 40);
}

export function reportKey(input) {
  return `checkup:report:v1:${sha([input.domain, input.what.toLowerCase(), input.city.toLowerCase()].join("|"))}`;
}

function clientIp(req) {
  const forwarded = String(req.headers?.["x-forwarded-for"] ?? "").split(",")[0].trim();
  return forwarded || String(req.headers?.["x-real-ip"] ?? "") || "unknown";
}

async function verifyTurnstile(token, ip) {
  if (!token) return false;
  try {
    const form = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: String(token) });
    if (ip && ip !== "unknown") form.set("remoteip", ip);
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const json = await response.json();
    return json.success === true;
  } catch {
    return false;
  }
}

function parseBody(body) {
  if (body && typeof body === "object") return body;
  try {
    return JSON.parse(String(body ?? ""));
  } catch {
    return {};
  }
}

function publicReport(report, cached) {
  const { cost, ...rest } = report;
  return { ...rest, cached };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.status(405).json({ error: "method", message: MESSAGES.down });
    return;
  }

  const body = parseBody(req.body);
  const input = readInput(body);
  if (!input.ok) {
    res.status(400).json({ error: "input", message: MESSAGES.input });
    return;
  }

  const ip = clientIp(req);
  if (process.env.TURNSTILE_SECRET_KEY) {
    const human = await verifyTurnstile(body.token, ip);
    if (!human) {
      res.status(403).json({ error: "bot", message: MESSAGES.bot });
      return;
    }
  }

  const redis = redisClient();
  const key = reportKey(input);
  if (redis) {
    try {
      const [saved] = await redis([["GET", key]]);
      if (saved) {
        res.status(200).json(publicReport(JSON.parse(saved), true));
        return;
      }
    } catch (err) {
      console.error("checkup redis read failed", err.message);
    }
  }

  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;
  if (!login || !password) {
    console.error("checkup missing DataForSEO settings");
    res.status(503).json({ error: "config", message: MESSAGES.down });
    return;
  }

  if (redis) {
    try {
      const day = new Date().toISOString().slice(0, 10);
      const ipKey = `checkup:ip:${day}:${sha(ip)}`;
      const siteKey = `checkup:site:${day}`;
      const [ipCount, , siteCount] = await redis([
        ["INCR", ipKey], ["EXPIRE", ipKey, "172800"],
        ["INCR", siteKey], ["EXPIRE", siteKey, "172800"],
      ]);
      if (ipCount > IP_DAILY_CAP || siteCount > SITE_DAILY_CAP) {
        res.status(429).json({ error: "cap", message: MESSAGES.cap });
        return;
      }
    } catch (err) {
      console.error("checkup redis cap failed", err.message);
    }
  }

  const auth = Buffer.from(`${login}:${password}`).toString("base64");
  const responses = await runCalls(input, auth);
  const report = buildReport(input, responses);
  const failed = Object.keys(responses).filter((name) => !responses[name] || !taskOk(responses[name], name === "maps" ? [40102] : []));
  console.log(JSON.stringify({ event: "seo_checkup", cost: report ? report.cost : 0, failed }));

  if (!report) {
    res.status(502).json({ error: "data", message: MESSAGES.down });
    return;
  }

  if (redis) {
    try {
      await redis([["SET", key, JSON.stringify(report), "EX", String(REPORT_TTL_SECONDS)]]);
    } catch (err) {
      console.error("checkup redis save failed", err.message);
    }
  }

  res.status(200).json(publicReport(report, false));
}
