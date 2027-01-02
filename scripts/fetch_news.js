/**
 * ═══════════════════════════════════════════════════════════════════
 * BUILD VERSION: v1.10.0
 * BUILD DATE:    2026-11-20, 15:00 IST
 * ───────────────────────────────────────────────────────────────────
 * This header is bumped EVERY time this file is edited — version AND
 * date/time together, in the same edit as the code change itself. This
 * is how you tell which build you're looking at / have deployed:
 * compare this line against whatever you last pushed to GitHub Actions.
 *
 * Versioning: MAJOR.MINOR.PATCH
 *   MAJOR — a source/endpoint is added or removed (e.g. adding Nifty,
 *           dropping a news source)
 *   MINOR — new field(s) written to db3, or new fetch logic for an
 *           existing source
 *   PATCH — bug fix, wording/comment change, no new data written
 *
 * v1.16.0 (2027-01-02) — MINOR (user: Markets page of the Davan app): new field `marketDays` {nifty, bankNifty, sensex: [[day, open, high, low, close], ...]},
 *                        the last 23 trading days, oldest first. Yahoo fills the past days once a day; today's line comes from the index answer itself
 *                        (0 = not known). When Yahoo does not answer, the kept days stay and today's is added. About 3 KB more in widgetConfig/news.
 * v1.15.0 (2026-12-30) — FIX (user: "market is missing"): BharatStock refuses all day (429) and each run then wrote blanks. Nifty 50, Nifty Bank and now
 *                        Sensex come from Moneycontrol, then NSE, then Yahoo; the last good figure is kept when none answers. New field `markets`.
 * v1.14.0 (2026-12-30) — MINOR (user: news with pictures and links in the new Davan app): also saves the story's own page of each headline as
 *                        indiaLink / worldLink / bollywoodLink / sandalwoodLink (same order as *Headlines, '' = none; https only). No new reads. Pairs with Davan 10.
 * v1.13.0 (2026-12-12) — FIX: today's IBJA rate is read from the page's separate TODAY table (Purity / AM / PM, no date); the "Previous 30 Days" list gets today's row only after midnight, so every rate was one day late and the staff / student 12:45 "Gold & silver today" notification (needs goldSilverAsOf = today) never came (user, 12-Dec-2026). ibjaDebug.today shows what was read.
 * v1.12.2 (2026-11-27) — PATCH: retail silver is shown only when both agreeing sites have a silver value within 3% of each other (a lone 1,65,000 reading looked high).
 * v1.12.1 (2026-11-26) — PATCH: retail silver must be within 7% of IBJA silver moved by 1.5 x gold's change (a 1,32,000 reading was ~10% too low next to MCX / Open Press ~1,44,000-1,47,000 and is now refused; the silver row hides instead of showing a doubtful number).
 * v1.12.0 (2026-11-26) — MINOR (user: "check properly"): the retail rate is used only when two sites agree within 2% (or one site is within 5% of the previous reading); a single misread (1,14,400 vs 1,23,270 on Groww / Kotak Neo) is no longer shown. liveDebug lists each site's reading.
 * v1.11.2 (2026-11-26) — PATCH: writes a small debug note of what the IBJA page looked like (newsSourceConfig/ibjaDebug) to find out why no new IBJA row was read for 3 days.
 * v1.11.1 (2026-11-25) — PATCH (user: silver missing): the retail silver number is checked against IBJA silver moved by gold's own change (tolerance 12%), not against the stale IBJA value; the debug note says why a silver number was refused.
 * v1.11.0 (2026-11-24) — MINOR (user: live rate while IBJA is late): news.liveRate = {g24, g22, skg|null, at, basis, src?}. IBJA posted today -> spot x ratio
 *                        (A); IBJA late -> Indian retail pages (B: Goodreturns, Groww, Kotak Neo; each number checked against the last IBJA rate);
 *                        then A with an older ratio, else null. The spot is logged each run (newsSourceConfig/spotLog) so a late IBJA row is matched to the
 *                        spot of its own publish time. Sources / limits editable in newsSourceConfig/liveCfg. Debug: newsSourceConfig/liveDebug.
 * v1.10.1 (2026-11-23) — PATCH: after 6 pm the note says "IBJA has not published a new rate today (holiday or not posted)" (it cannot know it is a holiday).
 * v1.10.0 (2026-11-20) — MINOR (user: "present rate not showing ... build the live indicator"): new field news.liveRate = {g24, g22, skg, at, basis, cal}
 *                        = live international price (goldprice.dev) x a ratio that is re-measured against IBJA on the first run after each new
 *                        IBJA publication (DB3 widgetConfig/newsSourceConfig/liveCal). Shown by rates.html as "Live indicative"; hidden until a
 *                        calibration exists and when older than 12 h. Also news.ratesJobVer. No extra reads for the apps.
 * v1.9.1 (2026-11-20) — PATCH (user: present rate not showing): on a weekday before 6 pm IST with no newer IBJA rate the note says
 *                        "Today's rate is not published yet" instead of "No new rates today (holiday)".
 * v1.8.0 (2026-10-19) — MINOR (user: "can we show the picture of the news in the widget"): also saves the picture URL of each
 *                        headline (RSS media:content / media:thumbnail / enclosure / first <img>) as indiaImg / worldImg / bollywoodImg /
 *                        sandalwoodImg (same order as *Headlines, '' = none). A few bytes per headline; no new reads. Pairs with student widget w2xx.
 * v1.7.0 (2026-10-11) — MINOR (user: "I have 4 India feeds but don't know which news comes from NDTV or Times"):
 *                        each section now takes turns between its ticked sources (TOI, NDTV, TOI, ...) instead of
 *                        filling "Max shown" from the first source, and writes indiaSrc / worldSrc / bollywoodSrc /
 *                        sandalwoodSrc = the source key of each headline (same order as *Headlines, which stay plain
 *                        strings so older widgets keep working). Student widget build 213+ / staff 263+ / portal v11.59 show them.
 * v1.6.2 (2026-10-05) — PATCH: fxList / fxCatalog live under widgetConfig/newsSourceConfig (the staff app got 401 on new
 *                        widgetConfig children - the database rules allow only the existing ones).
 * v1.6.1 (2026-10-04) — PATCH: no weekly change until an older day is in the history (it compared the day with itself).
 * v1.9.0 (2026-10-31) — MINOR: one-year gold/silver analysis (widgetConfig/newsSourceConfig/ratesInsight, public read): chart series, amount + % changes, buy/wait/sell zone,
 *                        step plan; limits in newsSourceConfig/ratesCfg; written only when the rates change; rateHistory older than 400 days is removed.
 * v1.6.0 (2026-10-04) — MINOR: any currencies the admin picks (widgetConfig/fxList, default
 *                        USD, AED, THB) -> fx [{c, n, k, f, r}] + widgetConfig/fxCatalog; daily
 *                        rate history (widgetConfig/rateHistory/{IST date}); changes since the
 *                        previous rate day and over 7 days (ratesChg, ratesWeekChg) and the 1%
 *                        big-move flag (goldBigMove) for the widgets' notifications.
 * v1.5.0 (2026-10-04) — MINOR: gold/silver are now India's benchmark IBJA rates
 *                        (ibjarates.com, 999/916/750 gold, 999 silver, without 3%
 *                        GST and making) instead of the international spot price
 *                        (goldprice.dev, kept as the fallback). New fields:
 *                        gold18Rate, aedInrRate (Dubai dirham), ratesSource,
 *                        goldSilverSession, ratesAsOfText, ratesNote, fxAsOfText.
 *                        IBJA publishes nothing on Sat/Sun and Govt holidays, so
 *                        the last published day is shown "as of" that day.
 * v1.4.1 (2026-10-01) — PATCH: gold/silver no longer go blank when
 *                        goldprice.dev is slow (25 s timeout, 3 tries) and a
 *                        failed run keeps the previous rates with
 *                        goldSilverAsOf / goldSilverError.
 * v1.4.0 (2026-09-09) — MINOR, two changes.
 *   1. roeStocks' price field switched from toLocaleString('en-IN') back
 *      to plain toFixed(2) (no comma grouping) — confirmed on a real
 *      device that comma punctuation breaks the widget's fixed-width
 *      monospace table alignment (some Android "monospace" font
 *      fallbacks don't render commas at the same width as digits).
 *      Comma-formatting stays correct on the standalone Nifty/Bank
 *      Nifty lines (StudentWidgetRenderer.kt's own
 *      formatIndianRupeesDecimal), which aren't inside a fixed-width
 *      table.
 *   2. New roeComputedDate field: the actual date roeStocks was
 *      computed (from the first row's own computed_at), separate from
 *      the top-level fetchedAt timestamp — fetchedAt is Date.now() on
 *      EVERY run including 45-min news-only cycles, so it always said
 *      "today" even on a day the once-daily stock fetch didn't run.
 *      roeComputedDate only changes when roeStocks itself actually
 *      changes, carried forward on non-stock runs the same way
 *      bankNiftyClose/roeStocks already are.
 * v1.3.2 (2026-09-08) — confirmed via live curl testing: the
 *                        /v1/screener filters= query param has NO
 *                        effect on this endpoint (3 encodings tested,
 *                        all identical unfiltered results). Switched to
 *                        client-side filtering: page_size=100 sorted by
 *                        market_cap desc, then market_cap>=20000Cr +
 *                        debt_to_equity<=1 + 0<=ROE<=100% filtering and
 *                        ROE-desc sorting done entirely in JS.
 * v1.3.1 (2026-09-08) — PATCH fix for the ROE screener (superseded by
 *                        v1.3.2 above — the market_cap/debt_to_equity
 *                        filters= param added here turned out to not
 *                        actually work; kept for changelog continuity).
 *                        Confirmed Bank Nifty's index name IS "NIFTY
 *                        BANK" (still correct, unaffected by this).
 * v1.3.0 (2026-09-08) — Bank Nifty + top-5-by-ROE fundamentals
 *                        screener added, on a NEW once-daily
 *                        post-market-close trigger (STOCK_FETCH env var)
 *                        separate from the 45-min news cycle — the
 *                        45-min cycle now preserves yesterday's stock
 *                        fields unchanged instead of fetching or wiping
 *                        them, to stay inside BharatStock's free-tier 50
 *                        req/day quota. See isStockFetchRun's own
 *                        comment in runFetchCycle() and fetch-news.yml
 *                        for the full mechanism.
 * v1.2.0 (2026-09-07) — BharatStock Nifty + CosmyDay horoscope (12 signs)
 *                        added.
 * v1.1.0 (2026-09-06) — NEWS_SOURCES multi-source-per-section rework
 *                        (bollywood/sandalwood added, per-section admin
 *                        source picker support).
 * v1.0.0 (2026-08-30) — original India/World/rate/weather/quote/gold/
 *                        silver GitHub Actions build (this header did
 *                        not exist yet at the time — v1.0.0 assigned
 *                        retroactively as the baseline this changelog
 *                        starts counting from).
 * ═══════════════════════════════════════════════════════════════════
 */

/**
 * Davan Student Widget — Page 6 "News & Rates" data fetcher.
 *
 * Runs as a scheduled GITHUB ACTIONS workflow (see
 * .github/workflows/fetch-news.yml in this repo), NOT Google Cloud
 * Functions — that path was dropped because it requires the Blaze
 * billing plan on Firebase, which was explicitly declined (2026-08-30).
 * GitHub Actions needs no billing account and no Google Cloud project at
 * all; it only needs a Firebase SERVICE ACCOUNT KEY, stored as an
 * encrypted GitHub Secret (see AUTH section below), to get write access
 * to db3 (davan-student-news RTDB). Same fetch logic as the original
 * Cloud Function draft — only the trigger mechanism and the Firebase
 * auth method changed.
 *
 * Fetches India/World RSS headlines + USD/INR rate + weather + a daily
 * quote ONCE per run, server-side (GitHub's runners, not any student's
 * phone), and writes clean JSON to db3. Every student widget then does a
 * plain Firebase read — NO device ever hits a publisher's RSS/HTML page
 * directly. See SESSION_MEMORY.md w67 handoff and the 2026-08-30 design
 * conversation for why (300 devices hitting the same RSS URLs directly
 * is fragile + looks like abuse to the publisher's CDN).
 *
 * Sources (deliberately picked for machine-readable JSON/XML, not scraped
 * HTML — see 2026-08-30 conversation re: MCX/GoodReturns scraping being
 * ruled out):
 *   - India headlines : The Hindu National RSS (XML)
 *   - World headlines : BBC World RSS (XML)
 *   - USD/INR rate    : Frankfurter API (JSON, free, no key, no quota —
 *                        NOTE: this replaces an earlier "RBI RSS" plan,
 *                        which was factually wrong: RBI stopped computing
 *                        the reference rate in 2018 (FBIL does it now),
 *                        and neither publishes a public rate feed)
 *   - Weather         : Open-Meteo (JSON, free, no key) — Davangere coords
 *   - Daily quote      : ZenQuotes (JSON, free, no key)
 *
 * Every fetch below is wrapped so ONE source failing (bad XML, feed down,
 * timeout) never blocks the others — partial data still gets written
 * rather than the whole run failing. This mirrors the same
 * "safe-failure" principle already built into StudentNewsConfig.kt /
 * renderPageNews() on the widget side.
 *
 * Admin override + lock (student_portal.html v9.01, Student Widget
 * Control tab): before doing any fetching, runFetchCycle() checks
 * widgetConfig/newsOverride for `locked: true`. If locked, this run is
 * skipped entirely — the admin's manually-entered values in
 * widgetConfig/news are left exactly as the portal wrote them. Unlocking
 * (clearing the override, or saving with Lock unchecked) resumes normal
 * auto-fetch on the next scheduled run.
 */

const fetch = require('node-fetch');
const xml2js = require('xml2js');
const admin = require('firebase-admin');

// ── db3 config — davan-student-news (same project StudentNewsConfig.kt
//    points at). Uses a service account for admin write access, NOT the
//    public web apiKey the widget uses for reads.
const DB3_DATABASE_URL = 'https://davan-student-news-default-rtdb.asia-southeast1.firebasedatabase.app';

let appInitialized = false;
function ensureFirebaseApp() {
  if (appInitialized) return;
  // GITHUB ACTIONS AUTH: unlike the original Cloud Functions draft
  // (applicationDefault(), which only works INSIDE Google Cloud's own
  // infrastructure), a GitHub Actions runner is a generic machine with no
  // built-in Google identity. It authenticates using a real service
  // account KEY FILE instead, whose JSON contents are stored as the
  // GitHub Secret FIREBASE_SERVICE_ACCOUNT_KEY (see workflow YAML +
  // SETUP NOTES at the bottom of this file for exactly how to create and
  // add that secret). The key is read from an env var at runtime — it is
  // NEVER written to disk or committed to the repo, even though this
  // repo is public.
  const keyJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!keyJson) {
    throw new Error(
      'FIREBASE_SERVICE_ACCOUNT_KEY env var is not set. This must be provided ' +
      'as a GitHub Actions secret — see SETUP NOTES at the bottom of this file.'
    );
  }
  const serviceAccount = JSON.parse(keyJson);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: DB3_DATABASE_URL,
  });
  appInitialized = true;
}

// NEWS_SOURCES (2026-09-06): per-section, per-key RSS URL lookup —
// replaces the old flat indiaRss/worldRss constants now that sections
// support multiple admin-checkable sources (student_portal.html's new
// "News & Rates" tab, widgetConfig/newsSourceConfig). Keys here MUST
// match the data-source values used in that portal's checkboxes exactly.
//
// Verification status (2026-09-06 session):
//   thehindu, bbcworld            — ALREADY confirmed working, live in
//                                    production before this change.
//   bollywoodhungama, filmibeatkannada — fetched directly this session,
//                                    confirmed real XML, current headlines.
//   toi, ndtv                     — confirmed working by Harsha directly
//                                    in a browser (2026-09-06) — Claude's
//                                    own sandbox couldn't reach these
//                                    domains to verify independently, but
//                                    Harsha's direct check settles it.
//   indianexpress                 — fetched directly this session (Harsha
//                                    uploaded the raw response), confirmed
//                                    real XML, current headlines.
//   hindustantimes                — confirmed by Harsha uploading the raw
//                                    XML response this session; note the
//                                    real path is /feeds/rss/india-news/
//                                    rssfeed.xml, NOT /rss/topnews/... or
//                                    /rss/india-news/... (both wrong
//                                    guesses tried first — HT's actual
//                                    feed picker page at /rss confirmed
//                                    the correct pattern).
//   bbcindia                      — real, well-documented URL, still not
//                                    tested by anyone yet. Left in as a
//                                    real option since fetchRssHeadlines()'s
//                                    existing safe-failure design means a
//                                    bad URL just yields zero headlines for
//                                    that one source, not a broken run —
//                                    but treat this one specifically as
//                                    unconfirmed until tested.
const NEWS_SOURCES = {
  india: {
    thehindu: 'https://www.thehindu.com/news/national/?service=rss',
    toi: 'https://timesofindia.indiatimes.com/rssfeedstopstories.cms',
    ndtv: 'https://feeds.feedburner.com/ndtvnews-top-stories',
    indianexpress: 'https://indianexpress.com/section/india/feed/',
    hindustantimes: 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml',
  },
  world: {
    bbcworld: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    bbcindia: 'https://feeds.bbci.co.uk/news/world/asia/india/rss.xml',
  },
  bollywood: {
    bollywoodhungama: 'https://www.bollywoodhungama.com/rss/news.xml',
  },
  sandalwood: {
    filmibeatkannada: 'https://kannada.filmibeat.com/rss/feeds/filmibeat-kannada-fb.xml',
  },
};

const SOURCES = {
  rateApi: 'https://api.frankfurter.dev/v2/rate/USD/INR',
  // v1.5.0 — Dubai dirham, same API (checked from Actions 2026-10-04: {"rate":26.186})
  aedRateApi: 'https://api.frankfurter.dev/v2/rate/AED/INR',
  // v1.5.0 — India Bullion & Jewellers Association benchmark rates (what Indian
  // jewellers quote, before 3% GST and making). Plain HTML page, no key. Its
  // "Previous 30 Days" block lists AM (opening) then PM (closing) rows:
  // DD/MM/YYYY 999 995 916 750 585 Silver999(kg) Platinum999 (gold per 10 g).
  ibjaPage: 'https://ibjarates.com/',
  // Davangere, Karnataka coordinates (matches Harsha's meter.html location context)
  weatherApi: 'https://api.open-meteo.com/v1/forecast?latitude=14.4644&longitude=75.9218&current=temperature_2m,weather_code&timezone=Asia%2FKolkata',
  quoteApi: 'https://zenquotes.io/api/today',
  // goldprice.dev — free, no-key, documented, verified live 2026-09-06
  // (api.gold-api.com was the original choice but every route on that
  // domain returned "Symbol not found"/plain-text 404s when tested
  // directly in a browser — it appears to no longer serve XAU/XAG the
  // way earlier notes assumed. See W68 gold/silver debugging session).
  // /v1/carat returns 24k/22k per-gram price directly in the requested
  // currency — no manual troy-ounce/FX math needed on our side.
  goldCaratApi: 'https://api.goldprice.dev/v1/carat?currency=INR',
  // /v1/convert does XAG -> INR per-gram directly; we ask for 10 grams
  // so the result is already "per 10g" without further math.
  silverConvertApi: 'https://api.goldprice.dev/v1/convert?from=XAG&to=INR&amount=10&unit=gram',
  // 2026-09-07 — Page 7 horoscope. CosmyDay: free, no key, no account.
  // GET /content/daily/{sign}, sign lowercase (aries..pisces).
  // WARNING: NOT independently fetch-verified — api.cosmyday.com was
  // unreachable from the environment this was written in. Evidence it is
  // real and keyless is strong (listed in the public-apis directory; an
  // actively-maintained WordPress plugin by the same operator; the
  // reference implementation Harsha supplied calls exactly this URL) —
  // but that is evidence, not proof. Verify with:
  //   curl "https://api.cosmyday.com/content/daily/aries"
  // before trusting the output. Attribution is REQUIRED by the API's own
  // terms — the portal's horoscope card credits CosmyDay, keep that.
  horoscopeApi: 'https://api.cosmyday.com/content/daily',
  // Fallback, confirmed live 2026-09-06. Sun-sign text only, no chart.
  horoscopeFallbackApi: 'https://newastro.vercel.app',
  // 2026-09-07 — Nifty. Endpoint confirmed from BharatStock's own
  // published API reference: GET /v1/indices/{name}/prices returns
  // { trade_date, open, high, low, close }. NOTE there is no change_pct
  // field — the % move is computed from the previous row below.
  // END-OF-DAY DATA, NOT LIVE. BharatStock states plainly it is not a
  // tick-level streaming feed; prices are ingested after market close
  // each trading day. The widget labels this a "Close" for exactly that
  // reason — do not relabel it as a live price.
  niftyApi: 'https://bharatstockapi.com/v1/indices/NIFTY%2050/prices',
  // 2026-09-08 — Bank Nifty. Same endpoint shape as niftyApi, different
  // index name. NAME CONFIRMED via a live GET /v1/indices call
  // (2026-09-08): {"name":"NIFTY BANK","category":"INDICES ELIGIBLE IN
  // DERIVATIVES"} — sits in a different category than plain "NIFTY 50"
  // (also "INDICES ELIGIBLE IN DERIVATIVES", not "BROAD MARKET INDICES"
  // as first assumed), which is why an earlier check against the wrong
  // category came back empty before this was verified.
  bankNiftyApi: 'https://bharatstockapi.com/v1/indices/NIFTY%20BANK/prices',
  // 2026-09-08 — Top-by-ROE fundamentals screener, quality-filtered.
  // Sector-unrestricted (explicit admin choice — the screener has no "is
  // this a Nifty 50 constituent" field, only financial metrics), but
  // NOT filter-unrestricted: an earlier unfiltered "just sort_by=roe"
  // version surfaced nonsensical results (a live test run returned ROE
  // values of 2509%, 604%, 336% — distorted ratios from tiny/near-
  // worthless-equity companies, not genuinely excellent businesses).
  // Filters added by explicit instruction to match the quality bar of
  // the original scanner screenshot this feature was modeled on
  // (Bajaj Auto/Titan/Eicher-style large caps): market_cap > 20,000 Cr,
  // debt_to_equity < 1.0.
  //
  // FILTER PARAM CONFIRMED NON-FUNCTIONAL (2026-09-08, live testing).
  // All three encodings the OFFICIAL bharatstock Python client's docs
  // could plausibly translate to were tested directly with curl against
  // a live key, using IDENTICAL market_cap.gt.20000 /
  // debt_to_equity.lt.1 filter values each time:
  //   1. ?filters=market_cap.gt.20000&filters=debt_to_equity.lt.1
  //   2. ?filters[]=market_cap.gt.20000&filters[]=debt_to_equity.lt.1
  //   3. ?filters=%5B%22market_cap.gt.20000%22%2C%22debt_to_equity.lt.1%22%5D
  //      (URL-encoded JSON array, exactly mirroring the Python client's
  //      own input shape)
  // All three returned the IDENTICAL unfiltered result set (same 5 junk
  // symbols each time — SUPREMEINF/MBECL/GAYAPROJ/ROML/ROLLT, market_cap
  // in the hundreds of Crores, debt_to_equity as high as 11.86 — nowhere
  // near the requested filters), and total_items was unchanged at 2571
  // across all three, versus 5262 for a completely bare call — meaning
  // the filters= param has NO effect on the raw REST endpoint in any
  // tested form. The Python client's filters=[...] array must be doing
  // something the client library handles itself (client-side filtering
  // after fetch, or an entirely different wire parameter this project
  // hasn't found) rather than something the bare REST endpoint honours.
  //
  // FIX: filter and sort CLIENT-SIDE in fetchTopROEStocks() instead of
  // trusting any server-side filters= param. sort_by=market_cap (NOT
  // roe) pulls the biggest companies first — a live bare-call sample
  // confirmed real large caps (RELIANCE, TCS, HDFCBANK, TITAN, etc.) all
  // have clean, sane ROE (8-45% range) once you're actually looking at
  // real companies rather than an unsorted, unfiltered universe — so
  // sorting by market_cap first, THEN filtering/sorting the page by ROE
  // ourselves, reliably surfaces exactly the kind of results the
  // now-nonfunctional filters= param was meant to produce.
  // page_size=100 is comfortably enough large-cap names (NSE's market
  // cap distribution is steep — the top ~100 by market_cap already
  // covers everything above roughly ₹20,000 Cr with room to spare) to
  // find 5 that also pass the debt_to_equity < 1 check without needing
  // pagination.
  // market_cap filter THRESHOLD (used client-side now, not as a query
  // param) is in CRORES per the client docs' explicit note (20000 =
  // 20,000 Cr) AND confirmed directly from a live sample (RELIANCE's
  // market_cap field read 1752388.17, i.e. ~₹17.5 lakh Cr, matching its
  // real-world market cap) — do not multiply by 1e7 in the JS filter.
  screenerApi: 'https://bharatstockapi.com/v1/screener?sort_by=market_cap&sort_order=desc&exchange=NSE&page_size=100',
};

// The 12 Sun signs, lowercase. These keys MUST match what
// StudentFetchWorker.zodiacSignFromDob() and student_portal.html's
// ASTRO_SIGNS table both produce, or the widget will look up a sign that
// isn't in the map and silently show its "hasn't arrived yet" state.
const ZODIAC_SIGNS = [
  'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces',
];

const FETCH_TIMEOUT_MS = 10000;

// Small delay helper — used by fetchWithRetryOn429() and to stagger the
// gold/silver calls in fetchGoldSilverRates() below.
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


async function fetchWithTimeout(url, opts = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...opts, signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}

// Retries a single fetchWithTimeout call on HTTP 429 specifically
// (rate-limited), waiting `delayMs` before each retry. Any other error
// (network failure, timeout, non-429 HTTP error) is NOT retried — it
// rethrows immediately, since a retry wouldn't help those cases. Used
// only by fetchGoldSilverRates(), which found api.gold-api.com's free
// tier rejects requests spaced even 1.5s apart (HTTP 429, confirmed via
// GitHub Actions runs #47 and #48, 2026-09-06) — retrying once with a
// longer wait covers the case where the limit is a short rolling
// window rather than a same-instant burst check.
async function fetchWithRetryOn429(url, opts = {}, maxRetries = 2, delayMs = 5000) {
  let lastErr;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fetchWithTimeout(url, opts);
    } catch (e) {
      lastErr = e;
      const is429 = /HTTP 429/.test(e.message);
      if (!is429 || attempt === maxRetries) throw e;
      console.log(`fetchWithRetryOn429: got 429 for ${url}, retry ${attempt + 1}/${maxRetries} after ${delayMs}ms`);
      await sleep(delayMs);
    }
  }
  throw lastErr;
}

// Parses a standard RSS 2.0 <channel><item><title> feed into a plain
// string array of headline titles, newest first, capped at `max`. Any
// single malformed <item> is skipped rather than failing the whole feed —
// publishers occasionally emit a malformed entry without the whole feed
// being broken.
// v1.8.0: picture of each headline (RSS enclosure / media:content / media:thumbnail / first <img> of the description), by headline text.
const NEWS_IMG = new Map();
const NEWS_LINK = new Map();   // v1.14.0: headline -> the story's own page
function rssItemImage(item) {
  const pick = (x) => { if (Array.isArray(x)) x = x[0]; return x && x.$ && x.$.url ? String(x.$.url) : ''; };
  let u = pick(item['media:content']) || pick(item['media:thumbnail']);
  if (!u && item.enclosure && /image|jpe?g|png|webp/i.test(((Array.isArray(item.enclosure) ? item.enclosure[0] : item.enclosure).$ || {}).type || '')) u = pick(item.enclosure);
  if (!u) {
    const d = typeof item.description === 'string' ? item.description : (item['content:encoded'] && typeof item['content:encoded'] === 'string' ? item['content:encoded'] : '');
    const m = d.match(/<img[^>]+src=["']([^"']+)["']/i); if (m) u = m[1];
  }
  return /^https:\/\//i.test(u) ? u : '';
}
// v1.14.0: https link of a feed item ('' = none)
function rssItemLink(item) {
  const g = item.guid && (item.guid._ || item.guid);
  for (const x of [Array.isArray(item.link) ? item.link[0] : item.link, g]) {
    const u = typeof x === 'string' ? x.trim().replace(/^http:/i, 'https:') : '';
    if (/^https:\/\/[^\s"'<>]+$/i.test(u)) return u;
  }
  return '';
}
async function fetchRssHeadlines(url, max) {
  const res = await fetchWithTimeout(url, {
    headers: { 'User-Agent': 'DavanStudentWidget-NewsFetcher/1.0' },
  });
  const xml = await res.text();
  const parsed = await xml2js.parseStringPromise(xml, { explicitArray: false, trim: true });

  const items = parsed && parsed.rss && parsed.rss.channel && parsed.rss.channel.item;
  if (!items) return [];
  const itemList = Array.isArray(items) ? items : [items];

  const headlines = [];
  for (const item of itemList) {
    try {
      const title = typeof item.title === 'string' ? item.title : (item.title && item.title._);
      if (title && title.trim()) { headlines.push(title.trim()); const im = rssItemImage(item); if (im) NEWS_IMG.set(title.trim(), im); const ln = rssItemLink(item); if (ln) NEWS_LINK.set(title.trim(), ln); }
    } catch (e) {
      // skip malformed single item, keep going
    }
    if (headlines.length >= max) break;
  }
  return headlines;
}

// Generic multi-source section fetcher (2026-09-06) — replaces the old
// fetchIndiaHeadlines()/fetchWorldHeadlines() pair now that any section
// can have 1+ admin-checked sources (see NEWS_SOURCES + portal's News &
// Rates tab). Fetches every enabled source for the section in parallel,
// merges results, de-dupes by exact title match (multiple sources
// covering the same story is common — e.g. a shared wire report), then
// returns the top `maxCount` headlines. A single source failing (bad
// URL, feed down, malformed XML) never blocks the others — each
// individual fetch is wrapped, same safe-failure principle as
// fetchRssHeadlines()'s own per-item handling.
//
// Order after merging is "whichever source's headlines came first in
// enabledSources order" rather than a true cross-source chronological
// sort — RSS feeds don't reliably expose comparable timestamps across
// different publishers' formats, so a naive date-sort risked being
// wrong in a way that's hard to notice. Good enough for a widget
// headline strip; not presented as a strict global timeline.
async function fetchSectionHeadlines(sectionKey, enabledSourceKeys, maxCount = 4) {
  const sectionSources = NEWS_SOURCES[sectionKey] || {};
  const keys = enabledSourceKeys.filter((key) => sectionSources[key]);

  if (keys.length === 0) return { list: [], src: [], img: [], link: [] };

  const perSourceMax = maxCount; // fetch up to maxCount from EACH source, then trim the merged/deduped result down to maxCount overall
  const results = await Promise.all(
    keys.map((key) =>
      fetchRssHeadlines(sectionSources[key], perSourceMax).catch((e) => {
        console.error(`fetchSectionHeadlines(${sectionKey}) source FAILED: ${key} —`, e.message);
        return [];
      })
    )
  );

  // v1.7.0: take turns between the sources (1st of each, then 2nd of each, ...) so every ticked source shows up,
  // and remember which source each headline came from (src[i] belongs to list[i]).
  const seen = new Set();
  const list = [], src = [], img = [], link = [];
  for (let i = 0; i < perSourceMax && list.length < maxCount; i++) {
    for (let k = 0; k < results.length && list.length < maxCount; k++) {
      const headline = results[k][i];
      if (!headline) continue;
      const key = headline.trim().toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(headline);
      src.push(keys[k]);
      img.push(NEWS_IMG.get(headline) || '');   // v1.8.0
      link.push(NEWS_LINK.get(headline) || '');   // v1.14.0
    }
  }
  return { list, src, img, link };
}

// Frankfurter returns { amount, base, date, rate }. Rounds to 2 decimals
// for widget display (e.g. "83.12") — full precision isn't meaningful on
// a small home-screen widget face.
async function fetchUsdInrRate(url = SOURCES.rateApi) {
  try {
    const res = await fetchWithTimeout(url);
    const data = await res.json();
    if (typeof data.rate !== 'number') throw new Error('missing rate field');
    return data.rate.toFixed(2);
  } catch (e) {
    console.error('fetchUsdInrRate FAILED:', url, e.message);
    return '';
  }
}

// v1.6.0 — the currencies the admin can pick (staff app 💱 Rates page writes widgetConfig/fxList).
// Code -> [name, country, flag]. Each picked code is one frankfurter call: /v2/rate/{CODE}/INR.
const FX_CATALOG = {
  USD: ['US Dollar', 'United States', '🇺🇸'], AED: ['Dirham', 'Dubai (UAE)', '🇦🇪'], THB: ['Baht', 'Thailand', '🇹🇭'],
  SAR: ['Riyal', 'Saudi Arabia', '🇸🇦'], QAR: ['Riyal', 'Qatar', '🇶🇦'], KWD: ['Dinar', 'Kuwait', '🇰🇼'], OMR: ['Rial', 'Oman', '🇴🇲'],
  BHD: ['Dinar', 'Bahrain', '🇧🇭'], EUR: ['Euro', 'Europe', '🇪🇺'], GBP: ['Pound', 'United Kingdom', '🇬🇧'], CAD: ['Dollar', 'Canada', '🇨🇦'],
  AUD: ['Dollar', 'Australia', '🇦🇺'], NZD: ['Dollar', 'New Zealand', '🇳🇿'], SGD: ['Dollar', 'Singapore', '🇸🇬'], MYR: ['Ringgit', 'Malaysia', '🇲🇾'],
  JPY: ['Yen', 'Japan', '🇯🇵'], CNY: ['Yuan', 'China', '🇨🇳'], HKD: ['Dollar', 'Hong Kong', '🇭🇰'], KRW: ['Won', 'South Korea', '🇰🇷'],
  CHF: ['Franc', 'Switzerland', '🇨🇭'], SEK: ['Krona', 'Sweden', '🇸🇪'], NOK: ['Krone', 'Norway', '🇳🇴'], DKK: ['Krone', 'Denmark', '🇩🇰'],
  RUB: ['Rouble', 'Russia', '🇷🇺'], ZAR: ['Rand', 'South Africa', '🇿🇦'], NPR: ['Rupee', 'Nepal', '🇳🇵'], LKR: ['Rupee', 'Sri Lanka', '🇱🇰'],
  BDT: ['Taka', 'Bangladesh', '🇧🇩'], PKR: ['Rupee', 'Pakistan', '🇵🇰'], IDR: ['Rupiah', 'Indonesia', '🇮🇩'], PHP: ['Peso', 'Philippines', '🇵🇭'],
  VND: ['Dong', 'Vietnam', '🇻🇳'], TRY: ['Lira', 'Turkey', '🇹🇷'], BRL: ['Real', 'Brazil', '🇧🇷'], MXN: ['Peso', 'Mexico', '🇲🇽'],
};
const FX_DEFAULT = ['USD', 'AED', 'THB'];
async function fetchFxList(codes) {
  const out = await Promise.all(codes.map(async (c) => {
    const r = c === 'USD' ? null : await fetchUsdInrRate(`https://api.frankfurter.dev/v2/rate/${c}/INR`);
    return { c, r };
  }));
  return out;
}
// Change since the previous rate day (metals: the IBJA day before; currencies / Nifty: the run day before) and over 7 days.
function rateDiff(cur, old) {
  const a = parseFloat(cur), b = parseFloat(old);
  if (!Number.isFinite(a) || !Number.isFinite(b) || !b) return null;
  return { d: Math.round((a - b) * 100) / 100, p: Math.round(((a - b) * 10000) / b) / 100 };
}

// v1.9.0 — one-year rate analysis for the apps' Rates page (newsSourceConfig/ratesInsight, public read, written only when the rates change).
// Numbers and short English lines only: the apps and widgets draw the chart and cards from it. Written by code, so no AI mark.
const INSIGHT_DEFAULT_CFG = { buyPct: 30, sellPct: 70, dipWeekPct: 4, hotAvgPct: 15, keepDays: 400, planAmount: 50000, planSteps: [30, 20, 20, 30], dipSteps: [5, 10] };
// Public silver prices (Rs per kg, approximate, mixed sources) used ONLY before our own daily log reaches back that far.
const PUBLIC_SILVER_SEED = [['2026-03-01', 311000], ['2026-04-30', 266000], ['2026-07-31', 235000], ['2026-08-19', 245220], ['2026-08-27', 240860], ['2026-10-01', 225210]];
function inrFmt(n) { return Math.round(n).toLocaleString('en-IN'); }
function dayDiff(a, b) { return Math.round((Date.parse(a + 'T00:00:00Z') - Date.parse(b + 'T00:00:00Z')) / 864e5); }
function insightChange(pts, asOf, n) {
  const cur = pts[pts.length - 1];
  if (n === 1) { const o = pts.length > 1 ? pts[pts.length - 2] : null; return o ? Object.assign(rateDiff(cur.v, o.v) || {}, { from: o.d, pub: !!o.p }) : null; }
  let o = null;
  for (let i = pts.length - 1; i >= 0; i--) { if (dayDiff(asOf, pts[i].d) >= n) { o = pts[i]; break; } }
  return o ? Object.assign(rateDiff(cur.v, o.v) || {}, { from: o.d, pub: !!o.p }) : null;
}
// pts: [{d:'YYYY-MM-DD', v:number, p?:1}] oldest first. unit: 'kg' | '10g'.
function analyseRates(pts, cfg, name, unit) {
  if (!pts || pts.length < 2) return null;
  const cur = pts[pts.length - 1], asOf = cur.d;
  const year = pts.filter((x) => dayDiff(asOf, x.d) <= 366);
  let lo = year[0], hi = year[0];
  year.forEach((x) => { if (x.v < lo.v) lo = x; if (x.v > hi.v) hi = x; });
  const range = hi.v - lo.v || 1;
  const pos = Math.round(((cur.v - lo.v) * 1000) / range) / 10;
  const buyBelow = Math.round(lo.v + (cfg.buyPct / 100) * range), sellFrom = Math.round(lo.v + (cfg.sellPct / 100) * range);
  const avgOf = (n) => { const a = pts.filter((x) => dayDiff(asOf, x.d) <= n && !x.p); return a.length >= 3 ? a.reduce((t, x) => t + x.v, 0) / a.length : null; };
  const avg30 = avgOf(30), avg90 = avgOf(90);
  const ch = { day: insightChange(pts, asOf, 1), week: insightChange(pts, asOf, 7), month: insightChange(pts, asOf, 30), m3: insightChange(pts, asOf, 90), y1: insightChange(pts, asOf, 365) };
  const vsHi = rateDiff(cur.v, hi.v), vsLo = rateDiff(cur.v, lo.v);
  const falling = !!(ch.week && ch.week.p <= -cfg.dipWeekPct);
  const hot = !!(avg90 && cur.v >= avg90 * (1 + cfg.hotAvgPct / 100));
  let zone = pos <= cfg.buyPct ? 'buy' : pos >= cfg.sellPct ? 'sell' : 'wait';
  let verdict, tone, icon;
  if (zone === 'buy') { verdict = falling ? 'BUY SLOWLY, IN PARTS' : 'GOOD TIME TO BUY'; tone = falling ? 'warn' : 'ok'; icon = falling ? '🟡' : '🟢'; }
  else if (zone === 'sell') { verdict = hot ? 'GOOD TIME TO SELL A PART' : 'HIGH - THINK ABOUT SELLING A PART'; tone = 'danger'; icon = '🔴'; }
  else { verdict = 'WAIT - BUY ONLY WHAT YOU NEED'; tone = 'warn'; icon = '🟡'; }
  const plan = [];
  if (zone === 'buy') {
    const A = cfg.planAmount, st = cfg.planSteps;
    const part = (pc) => Math.round((A * pc) / 100);
    const gramsAt = (amt, price) => (unit === 'kg' ? (amt / price) * 1000 : (amt / price) * 10);
    plan.push({ k: 'NOW', t: 'Buy Rs ' + inrFmt(part(st[0])) + ' (about ' + gramsAt(part(st[0]), cur.v).toFixed(1) + ' g at today\'s rate)', at: Math.round(cur.v) });
    cfg.dipSteps.forEach((dp, i) => { const at = Math.round(cur.v * (1 - dp / 100)); plan.push({ k: 'IF -' + dp + '%', t: 'Add Rs ' + inrFmt(part(st[i + 1])) + ' when it falls Rs ' + inrFmt(cur.v - at) + ' more', at }); });
    plan.push({ k: 'STEADY', t: 'Add the last Rs ' + inrFmt(part(st[3])) + ' after 4 sessions with no new low', at: 0 });
  }
  const lines = [];
  if (vsHi && cur.d !== hi.d) lines.push(name + ' is Rs ' + inrFmt(Math.abs(vsHi.d)) + ' (' + Math.abs(vsHi.p) + '%) ' + (vsHi.d < 0 ? 'below' : 'above') + ' its highest point (Rs ' + inrFmt(hi.v) + ' on ' + hi.d + ').');
  if (ch.week) lines.push('This week it ' + (ch.week.d < 0 ? 'fell Rs ' : 'rose Rs ') + inrFmt(Math.abs(ch.week.d)) + ' (' + Math.abs(ch.week.p) + '%)' + (falling ? ', so it may still go lower.' : '.'));
  if (zone === 'sell') lines.push('It is in the top part of its range. If you hold ' + name.toLowerCase() + ' and need money, selling a part now books a good price.');
  else lines.push('A sell signal starts at about Rs ' + inrFmt(sellFrom) + ' per ' + unit + ', which is Rs ' + inrFmt(Math.max(0, sellFrom - cur.v)) + ' (' + (Math.round(Math.max(0, sellFrom - cur.v) * 1000 / cur.v) / 10) + '%) above today.');
  // series for the chart: oldest first, [date, value, 1 if public]
  const series = year.map((x) => (x.p ? [x.d, Math.round(x.v), 1] : [x.d, Math.round(x.v)]));
  return { unit, cur: Math.round(cur.v), asOf, n: pts.length, ownDays: pts.filter((x) => !x.p).length, hi: { d: hi.d, v: Math.round(hi.v) }, lo: { d: lo.d, v: Math.round(lo.v) },
    pos, zone, verdict, tone, icon, buyBelow, sellFrom, avg30: avg30 && Math.round(avg30), avg90: avg90 && Math.round(avg90), ch, vsHi, vsLo, falling, hot, plan, lines, series };
}

// v1.5.0 — India time helpers for the "as of" lines.
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function istNow() { return new Date(Date.now() + 5.5 * 3600 * 1000); }   // read with getUTC*()
function istIso(d) { return d.toISOString().slice(0, 10); }
function dayText(iso) {   // '2026-10-01' -> 'Thu 1 Oct'
  const d = new Date(iso + 'T00:00:00Z');
  return DAY_NAMES[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTH_NAMES[d.getUTCMonth()];
}
// Currency markets are shut on Sat/Sun: the weekend shows Friday's rate.
function fxDayIso() {
  const d = istNow(); const wd = d.getUTCDay();
  if (wd === 6) d.setUTCDate(d.getUTCDate() - 1); else if (wd === 0) d.setUTCDate(d.getUTCDate() - 2);
  return istIso(d);
}

// v1.5.0 — IBJA benchmark rates. Returns the newest published row (PM when the
// closing rate of that day is out, else AM), or null when the page can't be read
// or the numbers look wrong (then the caller falls back to goldprice.dev).
async function fetchIbjaRates() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    let html;
    try {
      const res = await fetch(SOURCES.ibjaPage, { signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0 (DavanNewsBot; +https://github.com/harshgujjar/davan-student-news)' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      html = await res.text();
    } finally { clearTimeout(timer); }
    const text = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ');
    const rows = [];
    const re = /(\d{2})\/(\d{2})\/(\d{4}) (\d{4,7}) (\d{4,7}) (\d{4,7}) (\d{4,7}) (\d{4,7}) (\d{4,8}) (\d{3,7})/g;
    let m;
    while ((m = re.exec(text))) rows.push({ iso: `${m[3]}-${m[2]}-${m[1]}`, g999: +m[4], g916: +m[6], g750: +m[7], silverKg: +m[9] });
    // v1.11.2 — debug: what the IBJA page looked like on this run (read it in DB3 newsSourceConfig/ibjaDebug)
    try {
      const dts = (text.match(/\d{2}\/\d{2}\/\d{4}/g) || []);
      const i0 = text.search(/\d{2}\/\d{2}\/\d{4}/);
      await admin.database().ref('widgetConfig/newsSourceConfig/ibjaDebug').set({ at: Date.now(), htmlLen: html.length, rows: rows.length, dates: dts.slice(0, 14), newestRow: rows.length ? rows.reduce((a, r) => (r.iso > a ? r.iso : a), '') : '',
        sample: text.slice(Math.max(0, i0 - 60), Math.max(0, i0) + 420) });
    } catch (e) { /* debug only */ }
    // v1.13.0 — today's rates sit in their own table (Purity | AM | PM, no date) between "Purity AM PM" and "Previous 30 Days";
    // the dated list gets today's row only after midnight. Read today's table on Mon-Fri (IST) and add it as today's row.
    let todayDbg = null;
    try {
      const a = text.search(/Purity AM PM/i), b = text.search(/Previous 30 Days/i);
      const seg = a >= 0 && b > a ? text.slice(a + 12, b) : '';
      const ist = istNow(), wd = ist.getUTCDay(), todayIso = istIso(ist);
      const num = (x) => (x && /^\d+$/.test(x) ? +x : 0);
      let sv = null; const segG = seg.replace(/Silver\s*(?:999)?\s+(\d{4,8}|NA|-)(?:\s+(\d{4,8}|NA|-))?/i, (all, x, y) => { sv = [num(x), num(y)]; return ' '; });
      const g = {}; let mm; const gre = /\b(999|995|916|750|585)\b(?:\s*Purity)?\s+(\d{4,7}|NA|-)(?:\s+(\d{4,7}|NA|-))?/g;
      while ((mm = gre.exec(segG))) if (!g[mm[1]]) g[mm[1]] = [num(mm[2]), num(mm[3])];
      todayDbg = { seg: seg.slice(0, 300), g, sv, wd };
      if (wd >= 1 && wd <= 5 && g['999'] && g['916'] && g['750'] && sv) {
        const k = g['999'][1] && g['916'][1] && g['750'][1] && sv[1] ? 1 : 0;   // PM column filled -> closing rate
        const t = { iso: todayIso, g999: g['999'][k], g916: g['916'][k], g750: g['750'][k], silverKg: sv[k] };
        const prevBest = rows.reduce((x, r) => (!x || r.iso > x.iso ? r : x), null);
        const near = !prevBest || Math.abs(t.g999 / prevBest.g999 - 1) < 0.1;
        if (t.g999 && t.silverKg && near && !rows.some((r) => r.iso === todayIso)) { t.today = k ? 'PM' : 'AM'; todayDbg.used = t; }
        else todayDbg.skip = !near ? 'more than 10% from the last dated row' : 'empty or already listed';
      }
    } catch (e) { todayDbg = { err: e.message }; }
    if (!rows.length && !(todayDbg && todayDbg.used)) throw new Error('no rate rows found on the page');
    // The AM block comes first; the PM block starts where the dates run back to the top.
    const am = [], pm = [];
    for (const r of rows) { if (!pm.length && (!am.length || r.iso < am[am.length - 1].iso)) am.push(r); else pm.push(r); }
    try { await admin.database().ref('widgetConfig/newsSourceConfig/ibjaDebug/today').set(todayDbg || null); } catch (e) { /* debug only */ }
    const tu = todayDbg && todayDbg.used;
    const newest = [...am, ...pm].reduce((a, r) => (r.iso > a ? r.iso : a), '');
    const pmRow = tu ? null : pm.find((r) => r.iso === newest);
    const row = tu || pmRow || am.find((r) => r.iso === newest);
    const session = tu ? tu.today : (pmRow ? 'PM' : 'AM');
    const ok = row.g999 > 30000 && row.g999 < 1000000 && row.g916 / row.g999 > 0.88 && row.g916 / row.g999 < 0.95
      && row.g750 / row.g999 > 0.70 && row.g750 / row.g999 < 0.80 && row.silverKg > 20000 && row.silverKg < 2000000;
    if (!ok) throw new Error('numbers out of range: ' + JSON.stringify(row));
    return {
      gold24Rate: String(row.g999), gold22Rate: String(row.g916), gold18Rate: String(row.g750),
      silverRate: (row.silverKg / 100).toFixed(0), silverRateKg: String(row.silverKg),
      date: row.iso, session,
    };
  } catch (e) {
    console.error('fetchIbjaRates FAILED:', e.message);
    return null;
  }
}

// v1.11.0 — live indicative rate. Two ways, tried in this order:
//  A) IBJA published TODAY and a ratio is stored: international spot (INR) x ratio measured against IBJA (the ratio absorbs duty / premium).
//  B) IBJA is late: the Indian retail rate pages (the same numbers Google shows), read as text and checked against the last IBJA rate.
//  Then A with an older ratio (up to 4 days), else nothing - the page hides the line. Sources and limits live in DB3 newsSourceConfig/liveCfg.
const LIVE_DEFAULT = { tolPct: 12, silverTolPct: 7, sources: [
  { id: 'goodreturns', name: 'Goodreturns', gold: 'https://www.goodreturns.in/gold-rates/', silver: 'https://www.goodreturns.in/silver-rates/' },
  { id: 'groww', name: 'Groww', gold: 'https://groww.in/gold-rates', silver: 'https://groww.in/silver-rates' },
  { id: 'kotakneo', name: 'Kotak Neo', gold: 'https://www.kotakneo.com/gold-rates/', silver: 'https://www.kotakneo.com/silver-rates/' } ] };

async function liveSpot() {
  try {
    const caratData = await fetchJsonPatient(SOURCES.goldCaratApi, 2);
    await sleep(1000);
    const silverData = await fetchJsonPatient(SOURCES.silverConvertApi, 2);
    const s24 = parseFloat(caratData && caratData.price_gram_24k) * 10, s22 = parseFloat(caratData && caratData.price_gram_22k) * 10, sKg = parseFloat(silverData && silverData.result) * 100;
    return [s24, s22, sKg].every((x) => Number.isFinite(x) && x > 0) ? { s24, s22, sKg } : null;
  } catch (e) { console.warn('liveSpot failed:', e.message); return null; }
}

async function livePageText(url) {
  const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(url, { signal: controller.signal, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36', 'Accept-Language': 'en-IN,en;q=0.9' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return (await res.text()).replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#8377;|&rupee;/gi, ' ').replace(/\s+/g, ' ');
  } finally { clearTimeout(timer); }
}

// every number written after the label (within 260 characters) that, as per gram / 10 g / kg, lands within tol % of the reference
function liveCandidates(text, labelRe, ref, tolPct, mults) {
  const out = []; const re = new RegExp(labelRe.source, 'gi'); let m, guard = 0;
  while ((m = re.exec(text)) && guard++ < 40) {
    const seg = text.slice(m.index, m.index + 260);
    for (const n of (seg.match(/\d{1,3}(?:,\d{2,3})+(?:\.\d+)?|\d{4,9}(?:\.\d+)?/g) || [])) {
      const v = parseFloat(n.replace(/,/g, ''));
      for (const k of mults) { const x = v * k; if (Math.abs(x - ref) / ref <= tolPct / 100) { out.push(Math.round(x)); break; } }
    }
  }
  return out;
}

async function liveRetail(payload, cfg, dbg, prev) {
  const ref24 = +payload.gold24Rate, ref22 = +payload.gold22Rate, refS = +payload.silverRateKg;
  const got = [];
  for (const src of cfg.sources) {
    try {
      const gt = await livePageText(src.gold);
      const c24 = liveCandidates(gt, /24\s*(?:k\b|kt\b|karat|carat|ct\b)/, ref24, cfg.tolPct, [1, 10]);
      const c22 = liveCandidates(gt, /22\s*(?:k\b|kt\b|karat|carat|ct\b)/, ref22, cfg.tolPct, [1, 10]);
      let g24 = 0, g22 = 0;
      for (const a of c24) { const b = c22.find((y) => y / a > 0.909 && y / a < 0.925); if (b) { g24 = a; g22 = b; break; } }   // 22K / 24K = 0.916 / 0.999
      if (!g24) { dbg[src.id] = 'gold: no 24K+22K pair (24K ' + c24.slice(0, 4) + ' | 22K ' + c22.slice(0, 4) + ') len ' + gt.length; continue; }
      let skg = 0;
      try {
        const st = await livePageText(src.silver);
        // silver is expected to move at least like gold since the last IBJA row, so check against IBJA silver moved by gold's own change
        const refS2 = refS * (1 + 1.5 * (g24 / ref24 - 1));   // silver moves about 1.5 x gold
        const cs = liveCandidates(st, /silver/, refS2, cfg.silverTolPct, [1, 10, 100, 1000]);
        if (cs.length) skg = cs.reduce((a, v) => (Math.abs(v - refS2) < Math.abs(a - refS2) ? v : a));
        else dbg[src.id + '_silver'] = 'no silver number within ' + cfg.silverTolPct + '% of ' + Math.round(refS2);
        if (skg) {   // debug: the words around the silver number the job took
          const forms = [skg.toLocaleString('en-IN'), skg.toLocaleString('en-US'), String(skg)].map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
          const mm = st.match(new RegExp('(.{0,90})(?:' + forms.join('|') + ')(.{0,40})'));
          dbg[src.id + '_silverCtx'] = mm ? mm[0].slice(0, 190) : 'number not found as written';
        }
      } catch (e) { dbg[src.id + '_silver'] = e.message; }
      dbg[src.id] = 'read ' + g24 + ' / ' + g22 + ' / ' + skg + ' (24K list ' + c24.slice(0, 4) + ')';
      got.push({ g24, g22, skg: skg || null, src: src.name });
    } catch (e) { dbg[src.id] = 'failed: ' + e.message; }
  }
  if (!got.length) return null;
  // v1.12.0 — one site can be misread (user, 26-Nov: 1,14,400 shown while Groww / Kotak said 1,23,270): use the numbers only when two sites agree within 2%,
  // or when a single site is within 5% of the previous live reading (less than 12 h old).
  for (let i = 0; i < got.length; i++) for (let j = i + 1; j < got.length; j++) {
    if (Math.abs(got[i].g24 - got[j].g24) / got[i].g24 <= 0.02) {
      // silver only when BOTH sites have it and agree within 3% (a single silver reading was wrong before)
      const sk = (got[i].skg && got[j].skg && Math.abs(got[i].skg - got[j].skg) / got[i].skg <= 0.03) ? [got[i].skg, got[j].skg] : [];
      dbg.pick = 'agree ' + got[i].src + ' + ' + got[j].src;
      return { g24: Math.round((got[i].g24 + got[j].g24) / 2), g22: Math.round((got[i].g22 + got[j].g22) / 2), skg: sk.length ? Math.round(sk.reduce((x, y) => x + y, 0) / sk.length) : null, src: got[i].src + ' + ' + got[j].src };
    }
  }
  if (prev && prev.g24 && Date.now() - prev.at < 12 * 36e5) {
    const near = got.find((x) => Math.abs(x.g24 - prev.g24) / prev.g24 <= 0.05);
    if (near) { dbg.pick = 'single, near the last reading: ' + near.src; return near; }
  }
  dbg.pick = 'no agreement: ' + got.map((x) => x.src + ' ' + x.g24).join(', ');
  return null;
}

async function liveIndicative(payload) {
  if (payload.ratesSource !== 'IBJA' || !payload.gold24Rate || !payload.silverRateKg) return null;
  const db = admin.database(); const todayIso = istIso(istNow()); const dbg = {};
  let cfg = LIVE_DEFAULT;
  try { const c = (await db.ref('widgetConfig/newsSourceConfig/liveCfg').once('value')).val(); if (c && Array.isArray(c.sources) && c.sources.length) cfg = { ...LIVE_DEFAULT, ...c }; } catch (e) { /* keep defaults */ }
  const spot = await liveSpot();
  // A) the spot log (one small sample per run) and the ratio against IBJA
  const calRef = db.ref('widgetConfig/newsSourceConfig/liveCal'), logRef = db.ref('widgetConfig/newsSourceConfig/spotLog');
  let cal = (await calRef.once('value')).val() || null;
  let log = (await logRef.once('value')).val() || []; if (!Array.isArray(log)) log = Object.values(log);
  const now = Date.now();
  if (spot) { log.push({ t: now, a: Math.round(spot.s24), b: Math.round(spot.s22), c: Math.round(spot.sKg) }); log = log.filter((x) => x && now - x.t < 3 * 864e5).slice(-40); await logRef.set(log); }
  const key = [payload.goldSilverAsOf, payload.goldSilverSession].join('|');
  if ((!cal || cal.k !== key) && log.length) {
    // when was this IBJA row published? AM about 11:30, PM about 17:30 IST of its own day - use the sample nearest to that time (max 2.5 h away)
    const pubAt = Date.parse(payload.goldSilverAsOf + 'T' + (payload.goldSilverSession === 'PM' ? '17:30' : '11:30') + ':00+05:30');
    let best = null; for (const x of log) { const d = Math.abs(x.t - pubAt); if (d <= 2.5 * 36e5 && (!best || d < best.d)) best = { x, d }; }
    if (!best && payload.goldSilverAsOf === todayIso && spot) best = { x: { a: spot.s24, b: spot.s22, c: spot.sKg } };   // published today, caught fresh
    if (best) {
      const n = { k: key, at: now, r24: +payload.gold24Rate / best.x.a, r22: +payload.gold22Rate / best.x.b, rs: +payload.silverRateKg / best.x.c, txt: payload.ratesAsOfText || '' };
      if ([n.r24, n.r22, n.rs].every((v) => v > 0.5 && v < 2)) { cal = n; await calRef.set(cal); } else dbg.cal = 'ratio out of range';
    }
  }
  const fromSpot = () => (spot && cal && now - cal.at < 4 * 864e5)
    ? { g24: Math.round(spot.s24 * cal.r24), g22: Math.round(spot.s22 * cal.r22), skg: Math.round(spot.sKg * cal.rs), at: now, basis: 'live international price matched to ' + (cal.txt || 'IBJA') } : null;
  let out = null;
  if (payload.goldSilverAsOf === todayIso) out = fromSpot();                       // IBJA came today: A
  let prevLive = null; try { prevLive = (await db.ref('widgetConfig/news/liveRate').once('value')).val(); } catch (e) { /* none */ }
  if (!out) { const r = await liveRetail(payload, cfg, dbg, prevLive); if (r) out = { g24: r.g24, g22: r.g22, skg: r.skg, at: now, src: r.src, basis: 'retail' }; }   // IBJA late: B
  if (!out) out = fromSpot();                                                       // B failed: A with the older ratio
  if (out && out.src && !out.skg) { const f = fromSpot(); if (f) out.skg = f.skg; }   // silver from A when the retail page had none
  try { await db.ref('widgetConfig/newsSourceConfig/liveDebug').set({ at: now, dbg, used: out ? (out.src || 'spot') : 'none', spot: !!spot, cal: cal ? cal.k : '' }); } catch (e) { /* debug only */ }
  return out;
}

// Open-Meteo weather_code -> short human label. Minimal mapping covering
// the common cases; unmapped codes fall back to a generic "Clear"-style
// default rather than showing a raw numeric code to a student.
const WEATHER_CODE_LABELS = {
  0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Fog', 48: 'Fog',
  51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
  61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
  80: 'Rain showers', 81: 'Rain showers', 82: 'Heavy showers',
  95: 'Thunderstorm', 96: 'Thunderstorm', 99: 'Thunderstorm',
};

async function fetchWeatherLine() {
  try {
    const res = await fetchWithTimeout(SOURCES.weatherApi);
    const data = await res.json();
    const temp = data && data.current && data.current.temperature_2m;
    const code = data && data.current && data.current.weather_code;
    if (typeof temp !== 'number') throw new Error('missing temperature');
    const label = WEATHER_CODE_LABELS[code] || '';
    return label ? `Davangere ${Math.round(temp)}°C, ${label}` : `Davangere ${Math.round(temp)}°C`;
  } catch (e) {
    console.error('fetchWeatherLine FAILED:', e.message);
    return '';
  }
}

// ZenQuotes /api/today returns [{ q: quote, a: author, ... }]. Free-tier
// rate limit is ~5 req/min per IP — a non-issue here since this function
// calls it once per scheduled run (every 45-60 min), not per-device.
async function fetchQuoteText() {
  try {
    const res = await fetchWithTimeout(SOURCES.quoteApi);
    const data = await res.json();
    const entry = Array.isArray(data) ? data[0] : null;
    if (!entry || !entry.q) throw new Error('missing quote field');
    return entry.a ? `${entry.q} — ${entry.a}` : entry.q;
  } catch (e) {
    console.error('fetchQuoteText FAILED:', e.message);
    return '';
  }
}

// Gold/Silver rates via goldprice.dev (free, no key, verified live and
// documented 2026-09-06 — see SOURCES comment above for why this
// replaced api.gold-api.com, which turned out to no longer serve
// XAU/XAG despite earlier notes assuming it did).
//
// /v1/carat already returns per-gram 24k/22k prices in whatever
// ?currency= is requested — no manual troy-ounce or FX math needed on
// our side, unlike the old api.gold-api.com approach. Multiplied by 10
// here for "per 10 grams" to match the widget's existing display unit.
// /v1/convert does the same for silver: asking for amount=10, unit=gram
// returns silver's INR value for exactly 10 grams directly.
// Both are documented "No auth required · Free+" — genuinely no API key.
//
// Silver shown as BOTH per-10g (to match gold's unit on a small widget
// face — Harsha's original 2026-09-01 choice) AND per-kg (Harsha's
// 2026-09-06 request, alongside the per-10g figure, not replacing it).
// silverRateKg is derived as silverPer10g * 100 rather than a third API
// call — 10g -> 1000g is a clean x100 multiply, no separate /v1/convert
// call needed (same "reuse what we already fetched" principle as
// usdInrRate not needing a second FX call elsewhere in this file).
// AUTO-FETCH ONLY: unlike India/World/quote/weather, there is no admin
// override path for these fields — Harsha's explicit choice.
// Whole block hides on the widget unless the 3 core values (24K/22K/
// silver-per-10g) are present, so on ANY failure here this returns
// empty strings for all four rather than partial data (partial data
// reads as more confusing than none). silverRateKg specifically is
// still derived even on a "success" path — it can never be non-empty
// while silverRate is empty, since it's computed directly from it.
//
// Sequential with a short gap (not the api.gold-api.com 429 issue, but
// keeping the pattern defensive since this is still a free-tier API run
// from a shared GitHub Actions IP).
// v1.4.1 (2026-10-01): goldprice.dev sometimes answers slower than the
// 10 s FETCH_TIMEOUT_MS ("The user aborted a request", Actions run #249),
// and the run then wrote EMPTY rates over the good ones. Each call now
// gets a 25 s timeout and up to 3 tries; if it still fails, runFetchCycle
// keeps the previous run's rates (see goldSilverAsOf there).
async function fetchJsonPatient(url, tries = 3) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      console.log(`fetchJsonPatient: try ${i + 1}/${tries} failed for ${url}: ${e.message}`);
      if (i < tries - 1) await sleep(3000 * (i + 1));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

async function fetchGoldSilverRates() {
  const empty = { gold24Rate: '', gold22Rate: '', silverRate: '', silverRateKg: '' };
  // v1.5.0 — India's IBJA rate first; the international spot price only when IBJA fails.
  const ibja = await fetchIbjaRates();
  if (ibja) return { ...ibja, source: 'IBJA' };
  try {
    const caratData = await fetchJsonPatient(SOURCES.goldCaratApi);
    await sleep(1000);
    const silverData = await fetchJsonPatient(SOURCES.silverConvertApi);

    const gold24PerGram = caratData && parseFloat(caratData.price_gram_24k);
    const gold22PerGram = caratData && parseFloat(caratData.price_gram_22k);
    const silverPer10g = silverData && parseFloat(silverData.result);

    if (!Number.isFinite(gold24PerGram) || !Number.isFinite(gold22PerGram) || !Number.isFinite(silverPer10g)) {
      throw new Error('missing/invalid price field in goldprice.dev response');
    }

    return {
      gold24Rate: (gold24PerGram * 10).toFixed(0),
      gold22Rate: (gold22PerGram * 10).toFixed(0),
      silverRate: silverPer10g.toFixed(0),
      silverRateKg: (silverPer10g * 100).toFixed(0),
      gold18Rate: caratData.price_gram_18k ? (parseFloat(caratData.price_gram_18k) * 10).toFixed(0) : '',
      source: 'spot',
    };
  } catch (e) {
    console.error('fetchGoldSilverRates FAILED:', e.message);
    return empty;
  }
}

// Defensive text extraction — the CosmyDay response shape is NOT
// confirmed, so this tries several plausible field names rather than
// assuming one fixed schema. Mirrors the findDeep()/positionInfo()
// approach in Harsha's own reference implementation, whose author
// clearly wrote those helpers against a moving target.
function pickHoroscopeText(obj) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj.trim();
  const keys = ['horoscope', 'description', 'text', 'content', 'daily',
                'prediction', 'overview', 'body', 'message'];
  for (const k of keys) {
    if (typeof obj[k] === 'string' && obj[k].trim()) return obj[k].trim();
  }
  for (const k of keys) {
    if (obj[k] && typeof obj[k] === 'object') {
      const nested = pickHoroscopeText(obj[k]);
      if (nested) return nested;
    }
  }
  if (obj.data) return pickHoroscopeText(obj.data);
  if (obj.result) return pickHoroscopeText(obj.result);
  return '';
}

// All 12 signs fetched ONCE per run, server-side, then written to db3 as
// a { sign: text } map. Every student widget reads that single node and
// picks its own sign locally — no device ever calls an astrology API,
// and one run covers all ~400 students regardless of how their birthdays
// happen to split across signs.
//
// Sequential with a small gap rather than Promise.all: 12 rapid-fire
// calls to a free, no-key API from one shared GitHub Actions IP is
// exactly the pattern that got rate-limited on api.gold-api.com (see
// fetchWithRetryOn429's own comment above). A missing sign is not fatal
// — the widget shows its "hasn't arrived yet" state for that sign only.
async function fetchHoroscopes() {
  const out = {};
  for (const sign of ZODIAC_SIGNS) {
    let text = '';
    try {
      const res = await fetchWithTimeout(`${SOURCES.horoscopeApi}/${sign}`);
      text = pickHoroscopeText(await res.json());
    } catch (e) {
      console.error(`fetchHoroscopes(${sign}) primary FAILED:`, e.message);
    }
    if (!text) {
      try {
        const res2 = await fetchWithTimeout(`${SOURCES.horoscopeFallbackApi}/${sign}`);
        text = pickHoroscopeText(await res2.json());
      } catch (e) {
        console.error(`fetchHoroscopes(${sign}) fallback FAILED:`, e.message);
      }
    }
    if (text) out[sign] = text;
    await sleep(400);
  }
  console.log(`fetchHoroscopes: got ${Object.keys(out).length}/12 signs`);
  return out;
}

// Nifty 50 EOD close + % change against the previous session.
//
// THE API KEY NEVER APPEARS IN THIS FILE. It is read from the
// BHARATSTOCK_API_KEY env var, injected by GitHub Actions from an
// encrypted repository secret — exactly the way
// FIREBASE_SERVICE_ACCOUNT_KEY already works in ensureFirebaseApp()
// above. This repo is public; a key committed here would be burned the
// moment it was pushed.
//
// If the secret is absent this returns empty values and logs a plain
// message rather than throwing. The widget hides the entire Nifty block
// when niftyClose is empty, so an unconfigured key degrades to "section
// simply not shown" — never to a broken run, and never to a placeholder
// number, which on a home screen would read as real market data.
//
// 2026-09-08 — extracted the shared "fetch one index's EOD close + %
// change" logic into fetchIndexEodChange() below, so Nifty 50 and Bank
// Nifty don't duplicate the same date-window/sort/prev-close-diff logic
// twice. fetchNiftyData() itself is now a thin wrapper kept for its
// existing call site + log-message wording; fetchBankNiftyData() is the
// same shape with a different SOURCES key and result field names.
async function fetchIndexEodChange(apiUrl, apiKey, label) {
  const empty = { close: '', changePct: '', date: '' };
  try {
    // Ask for a short window rather than a single day: markets are closed
    // on weekends and holidays, so "yesterday" is frequently not a
    // trading day at all. Ten days always contains at least two real
    // sessions, which is what the % change needs.
    const from = new Date(Date.now() - 10 * 86400000).toISOString().slice(0, 10);
    const res = await fetchWithTimeout(`${apiUrl}?from=${from}`, {
      headers: { 'X-API-Key': apiKey },
    });
    const json = await res.json();
    // BharatStock's reference documents a { data, pagination } envelope on
    // list endpoints but shows a bare row for this particular one — accept
    // either shape rather than betting on which it really returns.
    const rows = Array.isArray(json) ? json : (json && Array.isArray(json.data) ? json.data : []);
    if (!rows.length) throw new Error('no index price rows returned');
    // Sort newest-first ourselves; do not rely on the API's ordering.
    rows.sort((a, b) => String(b.trade_date).localeCompare(String(a.trade_date)));
    const latest = rows[0];
    const prev = rows[1];
    const close = Number(latest && latest.close);
    if (!Number.isFinite(close)) throw new Error('missing/invalid close field');
    let changePct = '';
    const prevClose = Number(prev && prev.close);
    if (Number.isFinite(prevClose) && prevClose > 0) {
      const pct = ((close - prevClose) / prevClose) * 100;
      // Sign is baked in here so the widget does no arithmetic at all —
      // it only reads the leading character to pick a colour.
      changePct = (pct >= 0 ? '+' : '') + pct.toFixed(2);
    }
    return {
      close: close.toFixed(2),
      changePct,
      date: String((latest && latest.trade_date) || ''),
    };
  } catch (e) {
    console.error(`fetchIndexEodChange(${label}) FAILED:`, e.message);
    return empty;
  }
}

// v1.15.0 — Nifty 50, Nifty Bank and Sensex from Moneycontrol, then NSE, then Yahoo (BharatStock answered 429 "too many requests" all day and
// each run then wrote blanks). -> [{ k, n, v, c, p, d, t, open, src }]; an index nobody answers for is left out (the last good one is kept below).
const MKT = [{ k: 'nifty', n: 'Nifty 50', mc: 'in%3BNSX', nse: 'NIFTY 50', y: '%5ENSEI' }, { k: 'bankNifty', n: 'Nifty Bank', mc: 'in%3Bnbx', nse: 'NIFTY BANK', y: '%5ENSEBANK' }, { k: 'sensex', n: 'Sensex', mc: 'in%3BSEN', y: '%5EBSESN' }];
const mktUa = { headers: { 'User-Agent': 'Mozilla/5.0' } };
// Moneycontrol answers curl but refuses node's own fetch (davan-scraper money/CAN-DO.md)
const curlText = (u) => new Promise((ok, no) => require('child_process').execFile('curl', ['-sf', '-m', '12', '-A', 'Mozilla/5.0', u], (e, o) => (e ? no(new Error('curl ' + e.code)) : ok(o))));
function mktRow(m, v, prev, ms, src, ohl) {
  v = Number(v); prev = Number(prev); if (!(v > 0) || !(prev > 0) || Math.abs(v / prev - 1) > 0.25 || !(ms > 0)) throw new Error('odd answer');
  const i = new Date(ms + 19800000), min = i.getUTCHours() * 60 + i.getUTCMinutes(), day = i.toISOString().slice(0, 10), c = v - prev, p = (c / prev) * 100;
  return { k: m.k, n: m.n, v: v.toFixed(2), c: (c >= 0 ? '+' : '') + c.toFixed(2), p: (p >= 0 ? '+' : '') + p.toFixed(2), d: day, t: ms, open: min < 930, src, ohl: (ohl || []).map((x) => Number(x) || 0) };
}
async function fetchMarkets() {
  const out = []; let nse = null;
  for (const m of MKT) {
    const ways = [
      async () => { const d = JSON.parse(await curlText('https://priceapi.moneycontrol.com/pricefeed/notapplicable/inidicesindia/' + m.mc)).data; return mktRow(m, d.pricecurrent, d.priceprevclose, Number(d.lastupd_epoch) * 1000, 'moneycontrol', [d.OPEN, d.HIGH, d.LOW]); },
      async () => { if (!m.nse) throw new Error('not on NSE'); if (!nse) nse = await (await fetchWithTimeout('https://www.nseindia.com/api/allIndices', mktUa)).json(); const d = nse.data.find((x) => x.index === m.nse); return mktRow(m, d.last, d.previousClose, Date.parse(nse.timestamp + ' GMT+0530'), 'nse', [d.open, d.high, d.low]); },
      async () => { const d = (await (await fetchWithTimeout('https://query1.finance.yahoo.com/v8/finance/chart/' + m.y + '?range=1d&interval=1d', mktUa)).json()).chart.result[0].meta; const q = Number(d.regularMarketChangePercent); return mktRow(m, d.regularMarketPrice, d.regularMarketChangePercent != null && Math.abs(q) < 25 ? d.regularMarketPrice / (1 + q / 100) : d.chartPreviousClose || d.previousClose, d.regularMarketTime * 1000, 'yahoo'); },
    ];
    for (const w of ways) { try { out.push(await w()); break; } catch (e) { console.warn('fetchMarkets ' + m.n + ':', e.message); } }
  }
  return out;
}

// v1.16.0 — the last 23 trading days of each index: [day, open, high, low, close], oldest first. old = what is stored now, rows = today's answers.
// The past is asked from Yahoo once a day (or again while it is short); the index answer writes its own day, so the page is never behind.
const DAYS_KEPT = 23;
function mergeDays(old, hist, row) {
  const by = {}; for (const a of [old, hist]) for (const x of Array.isArray(a) ? a : []) if (x && /^\d{4}-\d\d-\d\d$/.test(x[0]) && Number(x[4]) > 0) by[x[0]] = x;
  if (row && Number(row.v) > 0) { const was = by[row.d] || [], o = row.ohl || []; by[row.d] = [row.d, o[0] || was[1] || 0, o[1] || was[2] || 0, o[2] || was[3] || 0, Number(row.v)]; }
  return Object.keys(by).sort().slice(-DAYS_KEPT).map((d) => by[d]);
}
async function fetchMarketDays(old, oldAt, rows) {
  const out = {}, today = new Date(Date.now() + 19800000).toISOString().slice(0, 10); let ok = true;
  for (const m of MKT) {
    const was = (old || {})[m.k] || []; let hist = [];
    if (oldAt !== today || was.length < 15) {
      try {
        const r = JSON.parse(await curlText('https://query1.finance.yahoo.com/v8/finance/chart/' + m.y + '?range=2mo&interval=1d')).chart.result[0], q = r.indicators.quote[0], f = (x) => Math.round((Number(x) || 0) * 100) / 100;
        hist = r.timestamp.map((t, i) => [new Date((t + 19800) * 1000).toISOString().slice(0, 10), f(q.open[i]), f(q.high[i]), f(q.low[i]), f(q.close[i])]).filter((x) => x[4] > 0);
      } catch (e) { ok = false; console.warn('fetchMarketDays ' + m.n + ':', e.message); }
    }
    const l = mergeDays(was, hist, rows.find((x) => x.k === m.k)); if (l.length) out[m.k] = l;
  }
  return { days: out, at: ok ? today : oldAt || '' };
}

async function fetchNiftyData() {
  const empty = { niftyClose: '', niftyChangePct: '', niftyDate: '' };
  const apiKey = process.env.BHARATSTOCK_API_KEY;
  if (!apiKey) {
    console.log('fetchNiftyData: SKIPPED — BHARATSTOCK_API_KEY not set (Nifty section stays hidden)');
    return empty;
  }
  const r = await fetchIndexEodChange(SOURCES.niftyApi, apiKey, 'NIFTY 50');
  return { niftyClose: r.close, niftyChangePct: r.changePct, niftyDate: r.date };
}

// 2026-09-08 — Bank Nifty. Same key-gating and empty-on-failure contract
// as fetchNiftyData() above. ONLY CALLED from the once-daily post-market
// stock-fetch trigger (see runFetchCycle()'s isStockFetchRun gate below),
// never the 45-min news cycle — free BharatStock tier is 50 requests/day,
// and 45-min x 2 index calls alone would be ~96/day, already over budget
// before the screener call is even counted.
async function fetchBankNiftyData() {
  const empty = { bankNiftyClose: '', bankNiftyChangePct: '', bankNiftyDate: '' };
  const apiKey = process.env.BHARATSTOCK_API_KEY;
  if (!apiKey) {
    console.log('fetchBankNiftyData: SKIPPED — BHARATSTOCK_API_KEY not set (Bank Nifty section stays hidden)');
    return empty;
  }
  const r = await fetchIndexEodChange(SOURCES.bankNiftyApi, apiKey, 'NIFTY BANK');
  return { bankNiftyClose: r.close, bankNiftyChangePct: r.changePct, bankNiftyDate: r.date };
}

// 2026-09-08 — Top-5-by-ROE fundamentals screener, quality-filtered
// CLIENT-SIDE (see SOURCES.screenerApi's own comment for why: the
// server-side filters= query param was live-tested in three different
// encodings and confirmed to have NO effect on this endpoint). Same
// key-gating/fail-closed contract as the index fetchers above. ONLY
// CALLED from the once-daily post-market stock-fetch trigger, same
// quota reasoning as fetchBankNiftyData() — this is still exactly ONE
// API call, just page_size=100 instead of 5, so the quota math is
// unchanged.
const ROE_MIN_MARKET_CAP_CRORES = 20000;
const ROE_MAX_DEBT_TO_EQUITY = 1;

async function fetchTopROEStocks() {
  const apiKey = process.env.BHARATSTOCK_API_KEY;
  if (!apiKey) {
    console.log('fetchTopROEStocks: SKIPPED — BHARATSTOCK_API_KEY not set (ROE table stays hidden)');
    return [];
  }
  try {
    const res = await fetchWithTimeout(SOURCES.screenerApi, {
      headers: { 'X-API-Key': apiKey },
    });
    const json = await res.json();
    // /v1/screener documents a { data, pagination } envelope — same
    // defensive either-shape handling as the index endpoints above, in
    // case that ever changes.
    const rows = Array.isArray(json) ? json : (json && Array.isArray(json.data) ? json.data : []);
    const qualified = rows.filter(r => {
      // ALL THREE filtering conditions applied here in JS, since the
      // server-side filters= param does nothing (see SOURCES.screenerApi
      // comment for the live-test evidence): market cap floor and
      // debt/equity ceiling (the two quality filters explicitly
      // requested), PLUS the >100% ROE sanity guard kept as a second
      // layer of protection — a real going concern with a market cap in
      // the tens of thousands of Crores essentially never has triple or
      // quadruple digit ROE, so this also catches any data-quality
      // oddity the market_cap/debt_to_equity filters alone might miss.
      const mcap = Number(r.market_cap);
      const dte = Number(r.debt_to_equity);
      const roeNum = Number(r.roe);
      return (
        Number.isFinite(mcap) && mcap >= ROE_MIN_MARKET_CAP_CRORES &&
        Number.isFinite(dte) && dte >= 0 && dte <= ROE_MAX_DEBT_TO_EQUITY &&
        Number.isFinite(roeNum) && roeNum >= 0 && roeNum <= 100
      );
    });
    // sort_by=market_cap in the query gave us the page sorted by size,
    // not by ROE — re-sort the QUALIFIED subset by ROE desc ourselves,
    // since ROE is what "Top by ROE" is supposed to mean.
    qualified.sort((a, b) => Number(b.roe) - Number(a.roe));
    const result = qualified
      .slice(0, 5)
      .map(r => ({
        symbol: String(r.symbol || ''),
        // price/roe/pe_ratio are plain numbers in the API response — format
        // once here so the widget does zero number-formatting of its own,
        // same "format server-side, display client-side" contract as every
        // other numeric field in this file.
        // w78 — plain toFixed(2), NOT toLocaleString('en-IN'). The comma
        // grouping toLocaleString adds looked correct in isolation but
        // broke the widget's fixed-width monospace table alignment on a
        // real device — some Android "monospace" font fallbacks don't
        // render punctuation (commas) at the same fixed width as digits,
        // even though the typeface otherwise claims to be monospace, so
        // a comma-containing value silently threw off column alignment
        // for that one row. Comma-formatting is still used correctly on
        // the standalone Nifty/Bank Nifty lines (formatIndianRupeesDecimal
        // in StudentWidgetRenderer.kt), which aren't inside a fixed-width
        // table and don't have this constraint.
        price: Number.isFinite(Number(r.price)) ? Number(r.price).toFixed(2) : '',
        roe: Number.isFinite(Number(r.roe)) ? Number(r.roe).toFixed(1) : '',
        peRatio: Number.isFinite(Number(r.pe_ratio)) ? Number(r.pe_ratio).toFixed(1) : '',
        // w78 — carried through so runFetchCycle() can read
        // roeStocks[0].computedAt for the top-level roeComputedDate
        // field (see that field's own comment in the payload). Not
        // rendered per-row by the widget — it's the same date across
        // all 5 rows, shown once in the shared "Fundamentals as of"
        // line instead.
        computedAt: String(r.computed_at || ''),
      }))
      .filter(r => r.symbol); // drop any row missing even a symbol — never show a blank row
    if (rows.length && !result.length) {
      // Every row came back but none passed the market_cap/debt_to_equity/
      // ROE checks above — with page_size=100 sorted by market_cap desc,
      // this would mean even the 100 biggest NSE companies failed the
      // debt/equity < 1 bar, which is surprising enough to be worth a
      // loud log line rather than a silently empty table. Could mean the
      // debt/equity threshold is too strict for current market
      // conditions, or that market_cap/debt_to_equity field names or
      // units have changed server-side.
      console.warn(`fetchTopROEStocks: got ${rows.length} rows (page_size=100, sorted by market_cap) but NONE passed market_cap>=${ROE_MIN_MARKET_CAP_CRORES}Cr + debt_to_equity<=${ROE_MAX_DEBT_TO_EQUITY} + ROE 0-100% — check whether the debt/equity threshold is too strict, or whether field names/units changed`);
    }
    return result;
  } catch (e) {
    console.error('fetchTopROEStocks FAILED:', e.message);
    return [];
  }
}

async function runFetchCycle() {
  ensureFirebaseApp();

  // Portal-side admin control (student_portal.html v9.01, Student Widget
  // Control tab) writes widgetConfig/newsOverride with a `locked` flag
  // when the admin wants their manually-entered values to stick instead
  // of being replaced by the next auto-fetch. Check that FIRST, before
  // doing any of the 5 network fetches below — if it's locked, there is
  // no point spending those API calls just to discard the result.
  const overrideSnap = await admin.database().ref('widgetConfig/newsOverride').once('value');
  const override = overrideSnap.val();
  if (override && override.locked === true) {
    console.log('runFetchCycle: SKIPPED — widgetConfig/newsOverride is locked, admin values left untouched');
    return { skipped: true, reason: 'locked_override' };
  }

  // Max-count config (2026-09-06): portal-side chip selector at
  // widgetConfig/newsMaxCount lets the admin choose 1-7 headlines per
  // section, independently per section. Absent (never set, or an older
  // portal build) => 4, same "absent means the old default" convention
  // as pageEnabled/newsOverride elsewhere in this file.
  const maxCountSnap = await admin.database().ref('widgetConfig/newsMaxCount').once('value');
  const maxCountConfig = maxCountSnap.val() || {};
  const indiaMaxCount = Number(maxCountConfig.india) || 4;
  const worldMaxCount = Number(maxCountConfig.world) || 4;
  const bollywoodMaxCount = Number(maxCountConfig.bollywood) || 4;
  const sandalwoodMaxCount = Number(maxCountConfig.sandalwood) || 4;

  // Source config (2026-09-06): widgetConfig/newsSourceConfig, written by
  // the portal's News & Rates tab checkboxes — which RSS source(s) feed
  // each section. Absent (never configured, or an older portal build)
  // falls back to the single source each section had before this feature
  // existed, so an admin who never opens this new UI keeps getting
  // exactly the same India/World/Bollywood/Sandalwood behavior as before.
  const sourceConfigSnap = await admin.database().ref('widgetConfig/newsSourceConfig').once('value');
  const sourceConfig = sourceConfigSnap.val() || {};
  const defaultSources = {
    india: ['thehindu'],
    world: ['bbcworld'],
    bollywood: ['bollywoodhungama'],
    sandalwood: ['filmibeatkannada'],
  };
  const indiaSources = (sourceConfig.india && sourceConfig.india.enabledSources) || defaultSources.india;
  const worldSources = (sourceConfig.world && sourceConfig.world.enabledSources) || defaultSources.world;
  const bollywoodSources = (sourceConfig.bollywood && sourceConfig.bollywood.enabledSources) || defaultSources.bollywood;
  const sandalwoodSources = (sourceConfig.sandalwood && sourceConfig.sandalwood.enabledSources) || defaultSources.sandalwood;

  // All eight fetches now run fully in parallel — fetchGoldSilverRates()
  // no longer needs usdInrRate as an input (goldprice.dev converts to
  // INR itself via ?currency=/?to=), so the earlier "fetch usdInrRate
  // first, then the rest" ordering is no longer necessary. All fetch*()
  // functions here are failure-isolated (they catch internally and
  // return a safe empty value), so Promise.all is safe: none of them
  // ever reject.
  //
  // 2026-09-08 — Bank Nifty / ROE screener are DELIBERATELY NOT in this
  // Promise.all. They only run on the once-daily post-market-close
  // trigger (isStockFetchRun below), never the 45-min news cycle — see
  // that flag's own comment for the full BharatStock-quota reasoning.
  const [indiaSec, worldSec, bollywoodSec, sandalwoodSec, usdInrRate, weatherLine, quoteText, goldSilver, horoscopeBySign, markets, aedInrRate] = await Promise.all([
    fetchSectionHeadlines('india', indiaSources, indiaMaxCount),
    fetchSectionHeadlines('world', worldSources, worldMaxCount),
    fetchSectionHeadlines('bollywood', bollywoodSources, bollywoodMaxCount),
    fetchSectionHeadlines('sandalwood', sandalwoodSources, sandalwoodMaxCount),
    fetchUsdInrRate(),
    fetchWeatherLine(),
    fetchQuoteText(),
    fetchGoldSilverRates(),
    // 2026-09-07 — both are failure-isolated exactly like every other
    // fetch here (they catch internally and return an empty value), so
    // adding them to Promise.all cannot make it reject.
    fetchHoroscopes(),
    fetchMarkets(),   // v1.15.0
    fetchUsdInrRate(SOURCES.aedRateApi),   // v1.5.0 — Dubai dirham
  ]);
  // v1.7.0: each section = { list: headlines, src: the source key of each one }
  const indiaHeadlines = indiaSec.list, worldHeadlines = worldSec.list, bollywoodHeadlines = bollywoodSec.list, sandalwoodHeadlines = sandalwoodSec.list;
  // v1.6.0 — the picked currencies (USD and AED come from the calls above)
  let fxCodes = FX_DEFAULT;
  try {
    // v1.6.2: under newsSourceConfig (the apps may read / write only the existing widgetConfig children); old place as fallback
    let v = (await admin.database().ref('widgetConfig/newsSourceConfig/fxList').once('value')).val();
    if (!v) v = (await admin.database().ref('widgetConfig/fxList').once('value')).val();
    const list = (Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.values(v) : [])).map((x) => String(x).toUpperCase()).filter((x) => FX_CATALOG[x]);
    if (list.length) fxCodes = [...new Set(list)].slice(0, 12);
  } catch (e) { console.warn('runFetchCycle: fxList read failed, using the default:', e.message); }
  const fxRaw = await fetchFxList(fxCodes.filter((c) => c !== 'AED'));

  // 2026-09-08 — is this the once-daily stock-data run? Driven by the
  // second cron trigger in the workflow YAML (see setup notes at the
  // bottom of this file), which passes STOCK_FETCH=true as an env var.
  // Also allow a manual workflow_dispatch override via the same env var,
  // so Harsha can force a stock refresh on demand without waiting for
  // the schedule (useful right after adding/rotating the BharatStock
  // key, or after fixing the Bank Nifty index name below).
  const isStockFetchRun = process.env.STOCK_FETCH === 'true';

  // CRITICAL: this whole ref is .set() (full overwrite), not .update() —
  // see the write a few lines below. On a plain 45-min NEWS run,
  // bankNiftyClose/roeStocks are never fetched (empty by default), and a
  // naive .set() would WIPE OUT that day's stock data within 45 minutes
  // of the stock run having written it — the exact same "silently
  // discarded every cycle" failure class documented all over this
  // widget's Kotlin side (StudentWidgetPrefs.kt), just on the write side
  // instead of the cache side this time. FIX: on a non-stock run, read
  // the EXISTING node first and carry its bankNifty*/roeStocks fields
  // forward unchanged, so only the stock-fetch run ever actually changes
  // them.
  let bankNifty = { bankNiftyClose: '', bankNiftyChangePct: '', bankNiftyDate: '' };
  let roeStocks = [];
  // w78 — see roeComputedDate's own comment in the payload below for why
  // this needs the same fresh-on-stock-run / preserved-otherwise
  // treatment as roeStocks itself.
  let roeComputedDate = '';
  if (isStockFetchRun) {
    [bankNifty, roeStocks] = await Promise.all([
      { bankNiftyClose: '', bankNiftyChangePct: '', bankNiftyDate: '' },   // v1.15.0: comes from fetchMarkets
      fetchTopROEStocks(),
    ]);
    roeComputedDate = (roeStocks[0] && roeStocks[0].computedAt) || '';
  } else {
    try {
      const existingSnap = await admin.database().ref('widgetConfig/news').once('value');
      const existing = existingSnap.val() || {};
      bankNifty = {
        bankNiftyClose: existing.bankNiftyClose || '',
        bankNiftyChangePct: existing.bankNiftyChangePct || '',
        bankNiftyDate: existing.bankNiftyDate || '',
      };
      roeStocks = Array.isArray(existing.roeStocks) ? existing.roeStocks : [];
      roeComputedDate = existing.roeComputedDate || '';
    } catch (e) {
      // Read failure here just means this cycle's stock fields go blank
      // for one run (same fail-safe-empty contract as every fetch*()
      // function above) rather than blocking the whole news write —
      // headlines/gold/silver/horoscope are far more time-sensitive than
      // a once-a-day stock table staying visible for one extra 45-min
      // cycle.
      console.warn('runFetchCycle: could not read existing stock fields to preserve them:', e.message);
    }
  }

  const payload = {
    indiaHeadlines,
    worldHeadlines,
    bollywoodHeadlines,
    sandalwoodHeadlines,
    // v1.7.0: source key per headline (same order), e.g. ['toi', 'ndtv', 'toi']
    indiaSrc: indiaSec.src,
    worldSrc: worldSec.src,
    bollywoodSrc: bollywoodSec.src,
    sandalwoodSrc: sandalwoodSec.src,
    // v1.8.0: picture URL per headline (same order, '' = none) for the student widget's thumbnails
    indiaImg: indiaSec.img, worldImg: worldSec.img, bollywoodImg: bollywoodSec.img, sandalwoodImg: sandalwoodSec.img,
    // v1.14.0: the story's own page per headline (same order, '' = none) for the News page of the Davan app
    indiaLink: indiaSec.link, worldLink: worldSec.link, bollywoodLink: bollywoodSec.link, sandalwoodLink: sandalwoodSec.link,
    usdInrRate,
    weatherLine,
    quoteText,
    gold24Rate: goldSilver.gold24Rate,
    gold22Rate: goldSilver.gold22Rate,
    silverRate: goldSilver.silverRate,
    silverRateKg: goldSilver.silverRateKg,
    // v1.5.0 — 18K gold, Dubai dirham, and where / which day the rates are from
    gold18Rate: goldSilver.gold18Rate || '',
    aedInrRate,
    ratesSource: goldSilver.source || '',
    goldSilverSession: goldSilver.session || '',
    fxAsOfText: dayText(fxDayIso()),
    fx: fxCodes.map((c) => {
      const r = c === 'USD' ? usdInrRate : c === 'AED' ? aedInrRate : ((fxRaw.find((x) => x.c === c) || {}).r || '');
      return { c, n: FX_CATALOG[c][0], k: FX_CATALOG[c][1], f: FX_CATALOG[c][2], r };
    }),
    // 2026-09-07 — Page 7. These field names must match
    // StudentNewsConfig.parseSnapshot() EXACTLY. That function is the
    // first point db3 data enters the widget, so a name mismatch here is
    // invisible everywhere downstream — precisely how the gold/silver
    // fields were silently dropped once before (see w69).
    horoscopeBySign,
    horoscopeDate: new Date().toISOString().slice(0, 10),
    niftyClose: '', niftyChangePct: '', niftyDate: '',   // v1.15.0: filled below (closing figures only)
    markets,
    // 2026-09-08 — Bank Nifty / ROE screener. See isStockFetchRun above:
    // freshly fetched on the once-daily stock run, carried forward
    // unchanged on every other run in between.
    bankNiftyClose: bankNifty.bankNiftyClose,
    bankNiftyChangePct: bankNifty.bankNiftyChangePct,
    bankNiftyDate: bankNifty.bankNiftyDate,
    // 2026-09-08 — roeStocks: NOTE that RTDB (unlike a real JSON store)
    // has no first-class empty-array representation — writing a bare []
    // here collapses to "no node written" rather than "an empty node",
    // confirmed via a live comparison (this function's own "wrote to
    // db3" log correctly showed roeStocks: [] in memory, but a direct
    // db3Get read of the actual written node moments later showed the
    // key fully ABSENT). This is expected/harmless, NOT a bug: both
    // StudentNewsConfig.parseSnapshot() (widget) and the portal's
    // db3Get-based Nifty tab already treat "key missing" identically to
    // "key present with an empty array" — see parseSnapshot()'s
    // `for (c in snapshot.child("roeStocks").children)` loop, which
    // simply iterates zero times over a missing/empty node either way.
    // So an empty roeStocks write looking "absent" in the Firebase
    // console is the correct, harmless outcome of this write — the
    // REAL question when the table is empty is always "why did
    // fetchTopROEStocks() return zero rows", not "why didn't the key
    // get written" (see that function's own >100% ROE guard comment and
    // the FAILED/ALL-filtered-out console lines for how to diagnose that).
    // w78 — roeComputedDate: the actual date the ROE data was computed,
    // sourced from the API's own row-level computed_at field (all 5
    // rows share the same date, so the first row's value is
    // representative). Deliberately separate from the top-level
    // fetchedAt above: fetchedAt is Date.now() on EVERY run including
    // the 45-min news-only cycle, so it always shows "today" even on a
    // day roeStocks itself wasn't refreshed (see the preserve-existing
    // logic above) — roeComputedDate only changes when roeStocks itself
    // actually changes, giving the widget's "Fundamentals as of <date>"
    // line an honest date instead of always claiming "today".
    roeComputedDate,
    roeStocks,
    fetchedAt: Date.now(),
  };

  // v1.4.1 — never blank good gold/silver rates because one fetch failed:
  // keep the previous run's values and say since when (goldSilverAsOf, IST
  // date of the last successful fetch). Widgets and the portal show
  // "as of <date>" when it is not today.
  if (!payload.gold24Rate || !payload.silverRate) {
    try {
      const prevSnap = await admin.database().ref('widgetConfig/news').once('value');
      const prev = prevSnap.val() || {};
      for (const k of ['gold24Rate', 'gold22Rate', 'gold18Rate', 'silverRate', 'silverRateKg']) {
        if (!payload[k] && prev[k]) payload[k] = prev[k];
      }
      payload.goldSilverAsOf = prev.goldSilverAsOf || '';
      payload.ratesSource = prev.ratesSource || '';
      payload.goldSilverSession = prev.goldSilverSession || '';
      payload.goldSilverError = 'last fetch failed ' + new Date().toISOString();
      console.warn('runFetchCycle: gold/silver fetch failed — kept previous rates from', payload.goldSilverAsOf || '(unknown date)');
    } catch (e) {
      console.warn('runFetchCycle: could not read previous gold/silver to keep them:', e.message);
    }
  } else {
    // v1.5.0 — IBJA rates carry their own day (the last day they were published)
    payload.goldSilverAsOf = goldSilver.date || istIso(istNow());
    payload.goldSilverError = '';
  }
  // v1.15.0 — indices: one nobody answered for keeps its last figure; the old fields (old widgets write "Close") change only after the market closes
  try {
    const prev = (await admin.database().ref('widgetConfig/news').once('value')).val() || {}, pm = Array.isArray(prev.markets) ? prev.markets : [];
    payload.markets = MKT.map((m) => markets.find((x) => x.k === m.k) || pm.find((x) => x && x.k === m.k)).filter(Boolean);
    for (const k of ['nifty', 'bankNifty']) {
      const x = payload.markets.find((y) => y.k === k), f = [k + 'Close', k + 'ChangePct', k + 'Date'];
      const val = x && !x.open ? [x.v, x.p, x.d] : f.map((y) => prev[y] || ''); f.forEach((y, i) => { payload[y] = val[i]; });
    }
    const md = await fetchMarketDays(prev.marketDays, prev.marketDaysAt, markets); payload.marketDays = md.days; payload.marketDaysAt = md.at;   // v1.16.0
    payload.markets = payload.markets.map(({ ohl, ...x }) => x);
  } catch (e) { console.warn('runFetchCycle: markets:', e.message); }
  // v1.5.0 — the currencies keep their last value when a fetch fails, like gold
  if (!payload.usdInrRate || !payload.aedInrRate || payload.fx.some((x) => !x.r)) {
    try {
      const prev = (await admin.database().ref('widgetConfig/news').once('value')).val() || {};
      for (const k of ['usdInrRate', 'aedInrRate']) if (!payload[k] && prev[k]) payload[k] = prev[k];
      const pfx = Array.isArray(prev.fx) ? prev.fx : [];
      payload.fx.forEach((x) => { if (!x.r) { const o = pfx.find((y) => y && y.c === x.c); if (o && o.r) x.r = o.r; } });
    } catch (e) { console.warn('runFetchCycle: could not read previous currency rates:', e.message); }
  }
  payload.fx.forEach((x) => { if (x.c === 'USD' && !x.r) x.r = payload.usdInrRate; if (x.c === 'AED' && !x.r) x.r = payload.aedInrRate; });
  // v1.6.0 — rate history (one small entry per IST day, overwritten through the day) and the changes the widgets show / notify
  try {
    const todayKey = istIso(istNow());
    const fxMap = {}; payload.fx.forEach((x) => { if (x.r) fxMap[x.c] = x.r; });
    const entry = { d: payload.goldSilverAsOf || '', g24: payload.gold24Rate || '', g22: payload.gold22Rate || '', g18: payload.gold18Rate || '',
      s: payload.silverRate || '', skg: payload.silverRateKg || '', fx: fxMap, nifty: payload.niftyClose || '', niftyD: payload.niftyDate || '' };
    await admin.database().ref('widgetConfig/rateHistory/' + todayKey).set(entry);
    const hist = (await admin.database().ref('widgetConfig/rateHistory').orderByKey().limitToLast(16).once('value')).val() || {};
    const days = Object.keys(hist).sort();
    // metals: the newest entry of an EARLIER IBJA day; currencies / Nifty: the entry of the previous run day
    const prevMetal = days.slice().reverse().map((k) => hist[k]).find((h) => h && h.d && entry.d && h.d < entry.d);
    const prevDay = days.filter((k) => k < todayKey).map((k) => hist[k]).pop();
    const weekKey = days.filter((k) => k <= istIso(new Date(istNow().getTime() - 7 * 864e5))).pop();
    const week = weekKey ? hist[weekKey] : (days.length && days[0] < todayKey ? hist[days[0]] : null);   // no older day yet = no weekly change
    const chg = (o) => {
      if (!o) return null;
      const r = { g24: rateDiff(entry.g24, o.g24), g22: rateDiff(entry.g22, o.g22), s: rateDiff(entry.s, o.s), skg: rateDiff(entry.skg, o.skg), fx: {} };
      Object.keys(fxMap).forEach((c) => { const x = rateDiff(fxMap[c], o.fx && o.fx[c]); if (x) r.fx[c] = x; });
      return r;
    };
    const m = chg(prevMetal), d = chg(prevDay);
    payload.ratesChg = { g24: m && m.g24, g22: m && m.g22, s: m && m.s, skg: m && m.skg, fx: (d && d.fx) || {}, nifty: d && rateDiff(entry.nifty, prevDay && prevDay.nifty) };
    payload.ratesWeekChg = week ? Object.assign(chg(week) || {}, { nifty: rateDiff(entry.nifty, week.nifty), from: weekKey || days[0] }) : null;
    // 1%+ move of 24K gold against the previous IBJA day: the widgets notify once per IBJA day
    payload.goldBigMove = !!(m && m.g24 && Math.abs(m.g24.p) >= 1);
    // v1.9.0 — one-year analysis for the Rates page; only when the rates changed since the last write; old history cleans itself up
    try {
      const iref = admin.database().ref('widgetConfig/newsSourceConfig/ratesInsight');
      const ikey = [payload.goldSilverAsOf, payload.goldSilverSession, payload.silverRateKg, payload.gold24Rate, payload.gold22Rate].join('|');
      const prevKey = (await iref.child('k').once('value')).val();
      if (ikey === prevKey) { const ps = (await iref.child('sig').once('value')).val(); if (ps) payload.ratesSignal = ps; }   // unchanged: keep the widgets' one-line signal
      if (ikey !== prevKey && payload.silverRateKg) {
        const cfgRaw = (await admin.database().ref('widgetConfig/newsSourceConfig/ratesCfg').once('value')).val() || {};
        const cfg = Object.assign({}, INSIGHT_DEFAULT_CFG, cfgRaw);
        const all = (await admin.database().ref('widgetConfig/rateHistory').orderByKey().limitToLast(cfg.keepDays).once('value')).val() || {};
        const byDay = {};
        Object.keys(all).sort().forEach((k) => { const h = all[k]; if (h && h.d) byDay[h.d] = h; });   // newest entry of each IBJA day wins
        byDay[entry.d] = entry;
        const days = Object.keys(byDay).sort();
        const mk = (field, seed) => {
          const own = days.map((d) => ({ d, v: parseFloat(byDay[d][field]) })).filter((x) => Number.isFinite(x.v) && x.v > 0);
          const first = own.length ? own[0].d : '9999-12-31';
          const pub = (seed || []).filter((x) => x[0] < first).map((x) => ({ d: x[0], v: x[1], p: 1 }));
          return pub.concat(own);
        };
        const out = { k: ikey, at: new Date().toISOString(), asOf: payload.goldSilverAsOf, session: payload.goldSilverSession || '', src: payload.ratesSource || '', cfg,
          silver: analyseRates(mk('skg', PUBLIC_SILVER_SEED), cfg, 'Silver', 'kg'), gold24: analyseRates(mk('g24'), cfg, 'Gold 24K', '10g'), gold22: analyseRates(mk('g22'), cfg, 'Gold 22K', '10g') };
        const sg = (A, nm) => A ? { i: A.icon, t: nm + ': ' + ({ buy: A.falling ? 'buy slowly' : 'good time to buy', wait: 'wait', sell: 'high, think about selling' })[A.zone], z: A.zone } : null;
        out.sig = { silver: sg(out.silver, 'Silver'), gold: sg(out.gold24, 'Gold') };
        payload.ratesSignal = out.sig;
        await iref.set(out);
        const cut = istIso(new Date(istNow().getTime() - cfg.keepDays * 864e5));
        const old = (await admin.database().ref('widgetConfig/rateHistory').orderByKey().endAt(cut).limitToFirst(60).once('value')).val() || {};
        for (const k of Object.keys(old)) await admin.database().ref('widgetConfig/rateHistory/' + k).remove();
        console.log('runFetchCycle: rate analysis written', ikey, 'own days', out.silver && out.silver.ownDays, 'pruned', Object.keys(old).length);
      }
    } catch (e) { console.warn('runFetchCycle: rate analysis failed:', e.message); }
    // the picker's list (own node, so the widgets' hourly news download stays small)
    await admin.database().ref('widgetConfig/newsSourceConfig/fxCatalog').set(Object.keys(FX_CATALOG).map((c) => ({ c, n: FX_CATALOG[c][0], k: FX_CATALOG[c][1], f: FX_CATALOG[c][2] })));
  } catch (e) { console.warn('runFetchCycle: rate history / changes failed:', e.message); }
  // v1.5.0 — "as of" lines the widgets and the student app show as they are
  {
    const today = istNow(); const todayIso = istIso(today); const wd = today.getUTCDay();
    const day = payload.goldSilverAsOf;
    if (payload.ratesSource === 'IBJA') {
      payload.ratesAsOfText = 'IBJA rate of ' + dayText(day) + (payload.goldSilverSession === 'PM' ? ', closing (PM)' : ', opening (AM)');
    } else if (payload.ratesSource === 'spot') {
      payload.ratesAsOfText = 'International price of ' + dayText(day);
    } else payload.ratesAsOfText = day ? 'Rates of ' + dayText(day) : '';
    payload.ratesNote = day && day < todayIso
      ? (wd === 0 || wd === 6 ? 'Market closed today (' + (wd === 0 ? 'Sunday' : 'Saturday') + ')' : (today.getUTCHours() < 18 ? "Today's rate is not published yet" : 'IBJA has not published a new rate today (holiday or not posted)')) + ' - last published rates shown'
      : '';
  }

  // v1.10.0 — live indicative rate (kept from the previous run when the spot source fails, the page hides it after 12 h)
  payload.ratesJobVer = 'v1.16.0 · 2 Jan 2027';
  try { payload.liveRate = await liveIndicative(payload); }
  catch (e) {
    console.warn('runFetchCycle: live indicative failed:', e.message);
    try { payload.liveRate = ((await admin.database().ref('widgetConfig/news/liveRate').once('value')).val()) || null; } catch (e2) { payload.liveRate = null; }
  }

  await admin.database().ref('widgetConfig/news').set(payload);

  console.log('runFetchCycle: wrote to db3', {
    indiaCount: indiaHeadlines.length,
    indiaMaxCount,
    indiaSources,
    worldCount: worldHeadlines.length,
    worldMaxCount,
    worldSources,
    bollywoodCount: bollywoodHeadlines.length,
    bollywoodMaxCount,
    sandalwoodCount: sandalwoodHeadlines.length,
    sandalwoodMaxCount,
    usdInrRate,
    weatherLine,
    hasQuote: !!quoteText,
    gold24Rate: goldSilver.gold24Rate,
    gold22Rate: goldSilver.gold22Rate,
    silverRate: goldSilver.silverRate,
    silverRateKg: goldSilver.silverRateKg,
    gold18Rate: payload.gold18Rate,
    aedInrRate: payload.aedInrRate,
    ratesSource: payload.ratesSource,
    ratesAsOfText: payload.ratesAsOfText,
    ratesNote: payload.ratesNote,
    // 2026-09-07 — horoscopeSigns is the count, not the text: 12 means a
    // healthy run, 0 means BOTH CosmyDay and the newastro fallback failed
    // for every sign (a real signal worth seeing in the Actions log), and
    // anything between is a partial that still renders fine for the signs
    // that landed. niftyClose empty is EXPECTED until the
    // BHARATSTOCK_API_KEY secret is added — not an error.
    horoscopeSigns: Object.keys(horoscopeBySign).length,
    niftyClose: payload.niftyClose,
    markets: (payload.markets || []).map((x) => x.n + ' ' + x.v + ' ' + x.p + '% ' + x.src).join(' · '),
    marketDays: Object.entries(payload.marketDays || {}).map(([k, l]) => k + ' ' + l.length + ' days to ' + l[l.length - 1][0]).join(' · '),
    // 2026-09-08 — isStockFetchRun tells you at a glance from the Actions
    // log alone whether THIS run was expected to refresh stock data or
    // just carry yesterday's forward — bankNiftyClose/roeStocks empty on
    // a non-stock run is normal, not a bug, and this line is what
    // distinguishes the two cases without needing to check the workflow
    // trigger separately.
    isStockFetchRun,
    bankNiftyClose: bankNifty.bankNiftyClose,
    bankNiftyChangePct: bankNifty.bankNiftyChangePct,
    bankNiftyDate: bankNifty.bankNiftyDate,
    roeStocksCount: roeStocks.length,
  });

  return payload;
}

// ── Plain script entry point (GitHub Actions runs this as a normal Node
// script — `node scripts/fetch_news.js` — not an HTTP-triggered
// function). Exits 0 on success, non-zero on failure so a failed run
// shows up clearly as a red X in the GitHub Actions tab rather than
// silently succeeding with bad data.
if (require.main === module) {
  runFetchCycle()
    .then((result) => {
      console.log('fetch_news.js: run complete', result);
      process.exit(0);
    })
    .catch((e) => {
      console.error('fetch_news.js: FATAL:', e);
      process.exit(1);
    });
}

module.exports = { runFetchCycle, fetchGoldSilverRates, fetchUsdInrRate, SOURCES };

/*
 * ══════════════════ CHANGELOG — full detail ══════════════════
 * (short summary lives in the BUILD VERSION header at the top of this
 * file; this is the expanded version for when you need to know exactly
 * what changed and why)
 *
 * v1.3.2 — 2026-09-08, 18:40 IST
 *   Confirmed via live curl testing: the /v1/screener filters= query
 *   param has NO effect on this endpoint, in any of 3 tested encodings
 *   (repeated ?filters=...&filters=..., ?filters[]=...&filters[]=...,
 *   and a URL-encoded JSON array matching the official Python client's
 *   filters=[...] input shape). All three returned an IDENTICAL
 *   unfiltered result set (same junk symbols, same total_items count)
 *   regardless of the filter values passed.
 *   Fixed: SOURCES.screenerApi now requests page_size=100 sorted by
 *   market_cap desc, with NO filters= param at all. fetchTopROEStocks()
 *   applies market_cap>=20000 (Cr) + debt_to_equity<=1 + 0<=ROE<=100%
 *   filtering entirely in JS, then sorts the qualified subset by ROE
 *   desc itself (the market_cap sort from the query is just to bias the
 *   100-row page toward large caps, not the final display order).
 *   Verified against real sample data before shipping — correctly
 *   surfaces large-cap names with sane ROE (TCS 45.6%, TITAN 32.3%,
 *   INFY 31.6%, HINDUNILVR 30.7%, ITC 28.8% in one test) and correctly
 *   excludes the distorted-ratio junk (SUPREMEINF 2509% ROE etc.) a bare
 *   roe-desc sort surfaces.
 *   API call count UNCHANGED: still exactly 1 call for the screener
 *   (page_size=100 vs 5 doesn't cost extra requests), so the once-daily
 *   stock-fetch quota math from v1.3.0 is unaffected.
 *
 * v1.3.1 — 2026-09-08, 16:05 IST
 *   Fixed: SOURCES.screenerApi had no quality filters — a live test
 *          returned nonsensical ROE values (2509%, 604%, 336%) from
 *          tiny/distorted-equity companies sorting to the top of an
 *          unfiltered roe-desc sort. Added market_cap.gt.20000 (Crores)
 *          and debt_to_equity.lt.1 filters, using the syntax documented
 *          in BharatStock's OWN Python client (pypi.org/project/
 *          bharatstock): filters as "metric.operator.value" strings.
 *   Added: a >100% ROE sanity guard inside fetchTopROEStocks(), on top
 *          of (not instead of) the query-level filters — protects
 *          against the filters= query param being silently ignored by
 *          the API if the raw-REST encoding used here turns out to
 *          differ from what the Python client actually sends on the
 *          wire (UNVERIFIED — three alternate encodings are documented
 *          in SOURCES.screenerApi's own comment to try if
 *          fetchTopROEStocks() logs the new "ALL were filtered out"
 *          warning).
 *   Confirmed: Bank Nifty's index name IS "NIFTY BANK" — verified via a
 *          live GET /v1/indices call, returning
 *          {"name":"NIFTY BANK","category":"INDICES ELIGIBLE IN
 *          DERIVATIVES"}. v1.3.0's educated guess was correct; no
 *          change needed to SOURCES.bankNiftyApi.
 *
 * v1.3.0 — 2026-09-08, 14:20 IST
 *   Added: SOURCES.bankNiftyApi, SOURCES.screenerApi,
 *          fetchIndexEodChange() (shared logic extracted from
 *          fetchNiftyData(), which is now a thin wrapper around it),
 *          fetchBankNiftyData(), fetchTopROEStocks(). New STOCK_FETCH
 *          env var / isStockFetchRun gate in runFetchCycle() — Bank
 *          Nifty and the ROE screener are fetched ONLY on the new
 *          once-daily post-market-close cron trigger, never the 45-min
 *          news cycle. New fields written to db3:
 *          bankNiftyClose/bankNiftyChangePct/bankNiftyDate, roeStocks
 *          (array of 5 {symbol,price,roe,peRatio} objects).
 *   Why:   Free BharatStock tier is 50 requests/day. The 45-min news
 *          cycle already spends 1 call/run on Nifty 50 alone (~32/day);
 *          adding 2 more index/screener calls to that SAME cycle would
 *          have meant ~96/day, nearly double the limit. A separate
 *          once-daily trigger spends exactly 2 calls/day instead.
 *   Fixed: runFetchCycle() writes via a full .set() on widgetConfig/news,
 *          not a merge — without a fix, every 45-min NEWS-only run would
 *          have silently overwritten Bank Nifty/ROE with empty values
 *          within 45 minutes of the once-daily run having set them. Now
 *          a non-stock run reads back the existing node's stock fields
 *          first and carries them forward unchanged.
 *   Also fixed: this file's own setup notes previously said BharatStock's
 *          free tier was 100 requests/day — verified against BharatStock's
 *          actual pricing page and corrected to 50/day (see setup note 5b).
 *   Needs: Bank Nifty's exact index name ("NIFTY BANK") is an EDUCATED
 *          GUESS, not yet verified against a live key — see setup note 5d
 *          for the exact curl command to confirm it before trusting the
 *          output.
 *
 * v1.2.0 — 2026-09-07, 03:10 IST
 *   Added: SOURCES.horoscopeApi, SOURCES.horoscopeFallbackApi,
 *          SOURCES.niftyApi, ZODIAC_SIGNS, pickHoroscopeText(),
 *          fetchHoroscopes(), fetchNiftyData(). Both wired into the
 *          Promise.all fetch and the db3 payload (horoscopeBySign,
 *          horoscopeDate, niftyClose, niftyChangePct, niftyDate).
 *   Why:   Widget Page 7 (Horoscope & Nifty) needed real data behind it.
 *   Needs: BHARATSTOCK_API_KEY GitHub secret (Nifty stays hidden without
 *          it — see setup note 5b below). CosmyDay endpoints were NOT
 *          independently fetch-verified when this was written — run the
 *          curl in setup note 5c before trusting the horoscope output.
 *
 * v1.1.0 — 2026-09-06
 *   NEWS_SOURCES reworked from flat indiaRss/worldRss constants to a
 *   per-section, per-key lookup supporting multiple admin-checkable
 *   sources. Added bollywoodhungama, filmibeatkannada, bbcindia, toi,
 *   ndtv, indianexpress, hindustantimes sources. fetchSectionHeadlines()
 *   replaces the old fetchIndiaHeadlines()/fetchWorldHeadlines() pair.
 *
 * v1.0.0 — 2026-08-30 (baseline)
 *   Original build: India/World RSS, USD/INR (Frankfurter), weather
 *   (Open-Meteo), daily quote (ZenQuotes), gold/silver (goldprice.dev).
 *   GitHub Actions + Firebase service-account-key auth, chosen specifically
 *   to avoid the Blaze billing plan.
 * ═══════════════════════════════════════════════════════════════════
 */

/*
 * ══════════════════ SETUP NOTES (GitHub Actions) ══════════════════
 *
 * 1. NO Blaze plan needed anywhere. db3 (davan-student-news) stays on the
 *    free Spark plan — GitHub's own servers run this script, so nothing
 *    Google-Cloud-billing-related is required. This is the whole reason
 *    this version exists (2026-08-30: Blaze explicitly declined).
 *
 * 2. Create a Firebase service account key (one-time):
 *    - Firebase console → davan-student-news → gear icon → Project
 *      settings → Service accounts tab → "Generate new private key"
 *    - This downloads a .json file. NEVER commit this file to the repo
 *      (public repo — this file must not be a real file that gets
 *      pushed; it becomes a GitHub Secret instead, step 4 below).
 *
 * 3. RTDB rules — db3 currently started in TEST MODE (fully open reads
 *    AND writes for 30 days, then locks to fully closed). Before that
 *    window closes, set explicit rules, e.g.:
 *
 *      {
 *        "rules": {
 *          "widgetConfig": {
 *            "news": {
 *              ".read": true,
 *              ".write": false   // only this script's service-account
 *                                 // credential writes here (admin SDK
 *                                 // bypasses rules) — no client,
 *                                 // including the widget or the portal's
 *                                 // db3Set() for /news directly, should
 *                                 // write this exact path other than via
 *                                 // this script. newsOverride SHOULD stay
 *                                 // writable — that's what the portal's
 *                                 // admin panel writes to.
 *            },
 *            "newsOverride": {
 *              ".read": true,
 *              ".write": true    // portal writes here directly (db3Set
 *                                 // in student_portal.html) — keep this
 *                                 // one open, or add proper auth rules
 *                                 // if/when the portal's own DB2 auth
 *                                 // gets extended to db3 too.
 *            },
 *            "pageEnabled": {
 *              ".read": true,
 *              ".write": true
 *            }
 *          }
 *        }
 *      }
 *
 * 4. Add the service account key as a GitHub Secret:
 *    - In your GitHub repo → Settings → Secrets and variables → Actions
 *    - Click "New repository secret"
 *    - Name:  FIREBASE_SERVICE_ACCOUNT_KEY
 *    - Value: paste the ENTIRE contents of the .json file from step 2
 *    - Save. This is encrypted by GitHub, never visible in logs or to
 *      anyone browsing the public repo — even though the repo itself is
 *      public, this secret is not.
 *
 * 5. Commit this file + package.json to the repo at
 *    scripts/fetch_news.js and scripts/package.json (or adjust the
 *    workflow YAML's paths if placed elsewhere).
 *
 * 6. The workflow file (.github/workflows/fetch-news.yml, alongside this
 *    file) handles the schedule + running `npm install` + running this
 *    script with the secret injected as an env var — nothing further to
 *    configure beyond steps 1-5 above.
 *
 * 5b. (2026-09-07) NIFTY — OPTIONAL, add whenever you want it. Until this
 *    is done, fetchNiftyData() logs "SKIPPED" and the widget hides the
 *    Nifty block entirely. Nothing else is affected.
 *      - Get a key at https://bharatstockapi.com — the FREE tier is
 *        50 requests/day (CORRECTED 2026-09-08 — an earlier version of
 *        this note said 100, which was wrong; verified directly against
 *        BharatStock's own pricing page). This script's 45-min news
 *        cycle (~32 runs/day) spends exactly ONE call/run on Nifty 50 —
 *        well inside the 50/day budget on its own. Do not pay for a
 *        higher tier for this alone; see 5d below for why Bank Nifty/ROE
 *        needed a SEPARATE once-daily trigger rather than joining this
 *        same 45-min cycle.
 *      - GENERATE A NEW KEY. Do NOT reuse the old bsk_live_... key — it
 *        was pasted into a chat session and must be treated as
 *        compromised. Revoke it in the dashboard while you are there.
 *      - Repo -> Settings -> Secrets and variables -> Actions ->
 *        "New repository secret", name it exactly BHARATSTOCK_API_KEY.
 *      - Add it to the workflow YAML's env block alongside the Firebase
 *        one:
 *            env:
 *              FIREBASE_SERVICE_ACCOUNT_KEY: ${{ secrets.FIREBASE_SERVICE_ACCOUNT_KEY }}
 *              BHARATSTOCK_API_KEY: ${{ secrets.BHARATSTOCK_API_KEY }}
 *      - REMEMBER: BharatStock is END-OF-DAY data, not a live feed. The
 *        widget labels it "Close - <date>" for that reason.
 *
 * 5c. (2026-09-07) HOROSCOPE — no key, no secret, nothing to configure.
 *    But CosmyDay was never fetch-verified when this was written. Before
 *    trusting it, run:
 *        curl "https://api.cosmyday.com/content/daily/aries"
 *    If that returns JSON with horoscope text, the primary source works.
 *    If it 404s or times out, fetchHoroscopes() falls through to
 *    newastro.vercel.app automatically — but check the Actions log for
 *    "primary FAILED" lines, because you want to know whether you are
 *    silently running on the fallback for all 12 signs rather than
 *    assuming the primary is fine. After a run, confirm db3 has
 *    widgetConfig/news/horoscopeBySign with 12 entries BEFORE expecting
 *    anything to appear on the widget's Page 7.
 *
 * 5d. (2026-09-08) BANK NIFTY + ROE SCREENER — OPTIONAL, same
 *    BHARATSTOCK_API_KEY as 5b covers both, no separate key needed.
 *      - BANK NIFTY INDEX NAME: CONFIRMED "NIFTY BANK" via a live
 *        GET /v1/indices call (2026-09-08) — no action needed. Note it
 *        sits under category "INDICES ELIGIBLE IN DERIVATIVES", the same
 *        category as plain "NIFTY 50" — NOT "BROAD MARKET INDICES" or
 *        "SECTORAL INDICES", which is where the natural first guesses
 *        looked and came back empty.
 *      - ROE SCREENER FILTERS: market_cap>=20000 (Crores) and
 *        debt_to_equity<=1 are applied entirely CLIENT-SIDE in
 *        fetchTopROEStocks() — the /v1/screener filters= query param was
 *        CONFIRMED NON-FUNCTIONAL via live curl testing (2026-09-08),
 *        3 different encodings tried, all returned identical unfiltered
 *        results. SOURCES.screenerApi now just requests page_size=100
 *        sorted by market_cap desc (biasing the page toward large caps),
 *        and the actual filtering/sorting-by-ROE happens in JS. If this
 *        ever needs adjusting, edit ROE_MIN_MARKET_CAP_CRORES /
 *        ROE_MAX_DEBT_TO_EQUITY near fetchTopROEStocks() directly —
 *        do NOT try adding a filters= param back to the URL, it will be
 *        silently ignored by the API.
 *      - QUOTA: this section runs ONLY on the once-daily "30 10 * * *"
 *        (4pm IST, after NSE close) cron entry in fetch-news.yml — NOT
 *        the 45-min news cycle. This was a deliberate, explicit decision:
 *        the 45-min cycle already spends 1 call/run (~32/day) on Nifty
 *        50 alone; adding Bank Nifty + the screener to that SAME cycle
 *        would be 3 calls x 32 runs = 96/day, nearly double the free
 *        tier's 50/day limit. The once-daily trigger instead spends
 *        exactly 2 calls/day (Bank Nifty + screener), leaving huge
 *        headroom. On every OTHER run in between, runFetchCycle() reads
 *        back whatever the once-daily run last wrote and carries it
 *        forward unchanged — see isStockFetchRun's own comment in
 *        runFetchCycle() for exactly how.
 *      - MANUAL TEST: Actions tab -> "Fetch Student News" -> "Run
 *        workflow" -> tick the "stock_fetch" checkbox before running, to
 *        force a stock refresh on demand instead of waiting for 4pm IST.
 *      - Confirm db3 has widgetConfig/news/bankNiftyClose and
 *        /roeStocks (an array of 5 {symbol,price,roe,peRatio} objects)
 *        populated after a stock-fetch run, same as step 7 below for the
 *        rest of the payload.
 *
 * 7. TESTING: after pushing, go to the repo's Actions tab → the
 *    "Fetch Student News" workflow → "Run workflow" (manual trigger
 *    button) → watch it run live, confirm it exits green. Then open the
 *    db3 Realtime Database console and confirm widgetConfig/news
 *    populated with real headlines/rate/weather/quote and a fresh
 *    fetchedAt timestamp — BEFORE touching any widget code. Then wait
 *    for the schedule to fire naturally once and confirm fetchedAt moves
 *    forward on its own, unattended, with your laptop closed.
 *
 * 8. If The Hindu's RSS URL (SOURCES.indiaRss) ever 403s/changes shape —
 *    this endpoint has historically been unstable to fetch from some
 *    networks/tools; if it fails in practice from GitHub's runners too,
 *    swap in another India-national RSS source (Times of India:
 *    https://timesofindia.indiatimes.com/rssfeedstopstories.cms is a
 *    documented working alternative) — everything else in this file is
 *    unaffected, it's a one-line URL swap in SOURCES.
 */
