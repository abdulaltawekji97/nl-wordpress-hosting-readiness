(function () {
  "use strict";

  const STORAGE_KEY = "nl_wp_hosting_readiness_v1";

  const SITE_PRESETS = {
    brochure: { cache: 90, phpTime: 0.35, plugins: 16, memPerWorker: 90, pages: 2.5 },
    content: { cache: 85, phpTime: 0.45, plugins: 22, memPerWorker: 110, pages: 3.0 },
    woo: { cache: 70, phpTime: 0.65, plugins: 28, memPerWorker: 160, pages: 3.5 },
    lms: { cache: 40, phpTime: 0.85, plugins: 34, memPerWorker: 190, pages: 5.0 }
  };

  const UI = {
    nl: {
      brandTitle: "NL WordPress Hosting Readiness",
      brandSub: "PHP-Worker Calculator + Internet.nl & AVG Checklist",
      heroTitle: "Bereken de juiste PHP-workers en controleer je Internet.nl & AVG-score",
      heroSub: "Schat RAM, CPU en PHP-workers in voor je Nederlandse WordPress- of WooCommerce-website en loop de checklist door voor DNSSEC, SPF/DKIM/DMARC, TLS en EU-hosting. Alles draait lokaal in je browser.",
      tabSizer: "PHP-Worker Calculator",
      tabChecklist: "Internet.nl & AVG Checklist",
      tabDns: "DNS & security.txt Helper",
      siteTypeLabel: "Type website",
      typeBrochure: "Bedrijfswebsite (statisch / brochure)",
      typeContent: "Blog / Magazine / Contentplatform",
      typeWoo: "WooCommerce Webshop",
      typeLms: "Membership / Online leeromgeving (LMS)",
      visitsLabel: "Bezoeken per maand",
      pagesLabel: "Pagina's per bezoek",
      peakLabel: "Piekfactor (campagnes / mailings)",
      peakHint: "Hogere piekfactor voor webshops met nieuwsbrieven, acties of seizoenspieken.",
      cacheLabel: "Page-cache hitratio",
      cacheHint: "Dynamische verzoeken (winkelwagen, afrekenen, ingelogd) gaan altijd naar PHP.",
      phpTimeLabel: "Gem. PHP-reactietijd (sec)",
      pluginsLabel: "Aantal actieve plugins",
      mediaLabel: "Huidige opslag (site + uploads, GB)",
      redisLabel: "Redis object cache actief",
      outWorkersLabel: "Aanbevolen PHP-workers",
      outRamLabel: "Aanbevolen totaal RAM",
      outMemLimitLabel: "PHP memory_limit",
      outDiskLabel: "Aanbevolen NVMe-opslag",
      outDiskSub: "Incl. staging & logs",
      rowReqMonth: "Totaal aanvragen / maand",
      rowPeakRps: "Geschatte piek (req/sec)",
      rowUncachedRps: "Ongecachete PHP-aanvragen (req/sec)",
      rowAvgWorkerMem: "Gem. RAM per actieve worker",
      rowDbRam: "MariaDB / MySQL + Redis buffer",
      copySpec: "Kopieer hostingadvies",
      copyMd: "Kopieer Markdown-rapport",
      resetBtn: "Reset",
      overall: "Totale score",
      dnsDomainLabel: "Domeinnaam (zonder https://)",
      dnsMailLabel: "Beveiligings- en DMARC-adres",
      dnsSpfLabel: "E-mailprovider voor SPF",
      dnsDmarcLabel: "DMARC-beleid",
      dnsCaaLabel: "CAA Certificate Authority",
      dnsOutputTitle: "Startrecords & /.well-known/security.txt",
      copyBtn: "Kopieer",
      copied: "Gekopieerd naar klembord",
      resetDone: "Checklist gereset",
      minBasis: function (n) { return "Min. " + n + " voor basisverkeer"; },
      alertNoRedis: "Tip: Activeer Redis object cache bij meer dan 20 plugins of een WooCommerce/LMS-site om databasedruk flink te verlagen.",
      alertSlowPhp: "Let op: PHP-reactietijd boven 0,8s verdubbelt de nodige workers. Profile trage plugins en databasequeries.",
      alertHighPlugins: "Let op: Meer dan 35 actieve plugins verhoogt het geheugengebruik per PHP-worker merkbaar.",
      alertHealthy: "Gebalanceerd profiel: ruim voldoende headroom voor stabiele laadtijden tijdens piekmomenten.",
      footerHtml: 'Open-source MIT-tool onderhouden door <a href="https://heijsen.nl" target="_blank" rel="noopener">Heijsen</a>. Nederlandse WordPress- en WooCommerce-hosting met directe ondersteuning.'
    },
    en: {
      brandTitle: "NL WordPress Hosting Readiness",
      brandSub: "PHP-Worker Calculator + Internet.nl & GDPR Checklist",
      heroTitle: "Size your PHP workers and verify Internet.nl & GDPR hosting readiness",
      heroSub: "Estimate RAM, vCPU, and PHP workers for your Dutch WordPress or WooCommerce site and run through DNSSEC, SPF/DKIM/DMARC, TLS, and EU-hosting checks. Everything runs locally in your browser.",
      tabSizer: "PHP-Worker Calculator",
      tabChecklist: "Internet.nl & GDPR Checklist",
      tabDns: "DNS & security.txt Helper",
      siteTypeLabel: "Website Type",
      typeBrochure: "Brochure / Business website",
      typeContent: "Blog / Magazine / Content site",
      typeWoo: "WooCommerce Store",
      typeLms: "Membership / LMS platform",
      visitsLabel: "Monthly visits",
      pagesLabel: "Pages per visit",
      peakLabel: "Peak multiplier (campaigns / spikes)",
      peakHint: "Use a higher peak multiplier for stores running email blasts or seasonal sales.",
      cacheLabel: "Page-cache hit ratio",
      cacheHint: "Dynamic requests (cart, checkout, logged-in users) always hit PHP workers.",
      phpTimeLabel: "Avg. uncached PHP time (sec)",
      pluginsLabel: "Active plugins",
      mediaLabel: "Current disk usage (site + uploads, GB)",
      redisLabel: "Redis object cache enabled",
      outWorkersLabel: "Recommended PHP workers",
      outRamLabel: "Recommended total RAM",
      outMemLimitLabel: "PHP memory_limit",
      outDiskLabel: "Recommended NVMe storage",
      outDiskSub: "Incl. staging & logs",
      rowReqMonth: "Total page requests / month",
      rowPeakRps: "Estimated peak (req/sec)",
      rowUncachedRps: "Uncached PHP load (req/sec)",
      rowAvgWorkerMem: "Avg. RAM per active worker",
      rowDbRam: "MariaDB / MySQL + Redis buffer",
      copySpec: "Copy sizing summary",
      copyMd: "Copy Markdown Report",
      resetBtn: "Reset",
      overall: "Overall score",
      dnsDomainLabel: "Domain name (without https://)",
      dnsMailLabel: "Security & DMARC email address",
      dnsSpfLabel: "Email provider for SPF",
      dnsDmarcLabel: "DMARC policy",
      dnsCaaLabel: "CAA Certificate Authority",
      dnsOutputTitle: "Starter DNS & /.well-known/security.txt",
      copyBtn: "Copy",
      copied: "Copied to clipboard",
      resetDone: "Checklist reset",
      minBasis: function (n) { return "Min. " + n + " baseline"; },
      alertNoRedis: "Tip: Enable Redis object cache when running 20+ plugins or WooCommerce/LMS to reduce database load.",
      alertSlowPhp: "Warning: Uncached PHP time above 0.8s rapidly increases required workers. Profile slow plugins and queries.",
      alertHighPlugins: "Warning: Running more than 35 active plugins noticeably raises RAM usage per PHP worker.",
      alertHealthy: "Balanced sizing profile with comfortable headroom for normal traffic spikes.",
      footerHtml: 'Open-source MIT utility maintained by <a href="https://heijsen.nl" target="_blank" rel="noopener">Heijsen</a>. Dutch managed WordPress and WooCommerce hosting with direct support.'
    }
  };

  const CATEGORIES = [
    {
      id: "web",
      label: { nl: "1. Domein & Webbeveiliging (Internet.nl)", en: "1. Domain & Web Security (Internet.nl)" },
      items: [
        { id: "w1", title: { nl: "DNSSEC actief op het domein", en: "DNSSEC enabled on the domain" }, desc: { nl: "Beschermt bezoekers tegen DNS-vervalsing en is verplicht voor een 100%-score op Internet.nl.", en: "Protects visitors against DNS spoofing and is required for 100% on Internet.nl." } },
        { id: "w2", title: { nl: "IPv6 (AAAA-record) bereikbaar", en: "IPv6 (AAAA record) reachable" }, desc: { nl: "Zowel website als mailserver reageren via IPv6 en IPv4.", en: "Both web server and mail server answer over IPv6 as well as IPv4." } },
        { id: "w3", title: { nl: "HTTPS-redirect en HSTS-header", en: "HTTPS redirect and HSTS header" }, desc: { nl: "Stuur HTTP altijd door naar HTTPS en stel Strict-Transport-Security in.", en: "Redirect all HTTP traffic to HTTPS and send Strict-Transport-Security." } },
        { id: "w4", title: { nl: "TLS 1.2 / 1.3 zonder verouderde ciphers", en: "TLS 1.2 / 1.3 without deprecated ciphers" }, desc: { nl: "TLS 1.0/1.1 uitgeschakeld; moderne elliptic-curve ciphers actief.", en: "Disable TLS 1.0/1.1 and use modern AEAD / ECDHE cipher suites." } },
        { id: "w5", title: { nl: "Security headers geconfigureerd", en: "HTTP security headers configured" }, desc: { nl: "X-Content-Type-Options, Referrer-Policy, X-Frame-Options en CSP.", en: "X-Content-Type-Options, Referrer-Policy, X-Frame-Options, and CSP." } },
        { id: "w6", title: { nl: "/.well-known/security.txt gepubliceerd", en: "/.well-known/security.txt published" }, desc: { nl: "Geef beveiligingsonderzoekers een actueel meldadres conform RFC 9116.", en: "Provide a current security contact following RFC 9116." } }
      ]
    },
    {
      id: "mail",
      label: { nl: "2. E-mailbeveiliging (Internet.nl)", en: "2. Email Security (Internet.nl)" },
      items: [
        { id: "m1", title: { nl: "SPF-record met -all of ~all (max 10 lookups)", en: "SPF record with -all or ~all (max 10 lookups)" }, desc: { nl: "Neem alleen echte verzendbronnen op (hosting, M365, Google, transactiemails).", en: "List only authorized sending sources without exceeding 10 DNS lookups." } },
        { id: "m2", title: { nl: "DKIM 2048-bit signing actief", en: "DKIM 2048-bit signing active" }, desc: { nl: "Elke uitgaande e-mail (incl. WooCommerce-facturen) wordt cryptografisch ondertekend.", en: "Every outgoing message including WooCommerce receipts is cryptographically signed." } },
        { id: "m3", title: { nl: "DMARC gepubliceerd (p=quarantine of p=reject)", en: "DMARC published (p=quarantine or p=reject)" }, desc: { nl: "Voorkomt phishing uit naam van jouw domeinnaam.", en: "Prevents domain spoofing and improves inbox placement." } },
        { id: "m4", title: { nl: "STARTTLS en DANE / TLSA-records", en: "STARTTLS and DANE / TLSA records" }, desc: { nl: "Versleutelt mailverkeer tussen servers in combinatie met DNSSEC.", en: "Secures SMTP transport in combination with DNSSEC validation." } },
        { id: "m5", title: { nl: "MTA-STS en TLS-RPT ingesteld", en: "MTA-STS and TLS-RPT configured" }, desc: { nl: "Extra transportbescherming en dagelijkse rapportage van TLS-fouten.", en: "Enforces strict inbound TLS and reports delivery encryption failures." } },
        { id: "m6", title: { nl: "Geen open SMTP vanuit WordPress (authenticated relay)", en: "Authenticated SMTP relay for WordPress mail" }, desc: { nl: "Gebruik een geverifieerde SMTP-verbinding in plaats van kale PHP mail().", en: "Use authenticated SMTP instead of bare PHP mail() for reliable order emails." } }
      ]
    },
    {
      id: "avg",
      label: { nl: "3. AVG/GDPR & EU-hosting", en: "3. GDPR & EU Hosting Sovereignty" },
      items: [
        { id: "a1", title: { nl: "Datacenter in Nederland of EU", en: "Datacenter located in NL / EU" }, desc: { nl: "Persoonsgegevens en besteldata blijven binnen Europese jurisdictie.", en: "Personal and order data stay inside EU jurisdiction." } },
        { id: "a2", title: { nl: "Verwerkersovereenkomst (DPA) afgesloten", en: "Data Processing Agreement (DPA) signed" }, desc: { nl: "Schriftelijke AVG-afspraken met je hostingprovider en e-mailpartij.", en: "Signed GDPR DPA with your hosting and transactional mail providers." } },
        { id: "a3", title: { nl: "Dagelijkse off-site back-ups in de EU", en: "Daily off-site backups stored in the EU" }, desc: { nl: "Automatisch herstelbaar en gescheiden van de productieserver bewaard.", en: "Automated restore points stored separately from the production server." } },
        { id: "a4", title: { nl: "Staging-omgeving met blog_public=0", en: "Staging environment with blog_public=0" }, desc: { nl: "Test updates veilig zonder dat Google of klanten je testsite zien.", en: "Test updates safely without indexing or exposing live customer data." } },
        { id: "a5", title: { nl: "Ondersteunde PHP-versie (8.2 / 8.3+) en OpCache", en: "Supported PHP branch (8.2 / 8.3+) & OpCache" }, desc: { nl: "Beveiligingsupdates actief en snellere scriptuitvoering.", en: "Active security patches and faster PHP execution." } },
        { id: "a6", title: { nl: "Uptime-monitoring & plugin-updateproces", en: "Uptime monitoring & update workflow" }, desc: { nl: "Directe melding bij storing en periodieke controle van kernplugins.", en: "Immediate downtime alerts and verified core/plugin update routine." } }
      ]
    }
  ];

  const state = { lang: "nl", checks: {} };

  function loadChecks() {
    try {
      state.checks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      state.checks = {};
    }
  }

  function saveChecks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.checks));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(UI[state.lang].copied); });
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(UI[state.lang].copied);
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function setLanguage(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    const t = UI[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const k = el.dataset.i18n;
      if (typeof t[k] === "string") el.textContent = t[k];
    });
    document.getElementById("footer-copy").innerHTML = t.footerHtml;
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    calculateSizer();
    renderChecklist();
    renderDns();
  }

  function roundUpRamGb(mb) {
    const gb = mb / 1024;
    const steps = [1, 2, 4, 6, 8, 12, 16, 24, 32, 48, 64];
    for (let i = 0; i < steps.length; i += 1) {
      if (gb <= steps[i]) return steps[i];
    }
    return Math.ceil(gb / 16) * 16;
  }

  function calculateSizer() {
    const t = UI[state.lang];
    const type = document.getElementById("site-type").value;
    const visits = Math.max(100, parseFloat(document.getElementById("monthly-visits").value) || 0);
    const pages = Math.max(1, parseFloat(document.getElementById("pages-per-visit").value) || 1);
    const peakFactor = parseFloat(document.getElementById("peak-factor").value) || 4;
    const cacheHit = parseFloat(document.getElementById("cache-hit").value) || 70;
    const phpTime = Math.max(0.1, parseFloat(document.getElementById("php-time").value) || 0.5);
    const plugins = Math.max(1, parseInt(document.getElementById("plugin-count").value, 10) || 1);
    const mediaGb = Math.max(1, parseFloat(document.getElementById("media-gb").value) || 1);
    const hasRedis = document.getElementById("has-redis").checked;

    document.getElementById("peak-factor-val").textContent = peakFactor + "x";
    document.getElementById("cache-hit-val").textContent = cacheHit + "%";

    const totalReqsMonth = visits * pages;
    const avgRps = totalReqsMonth / (30 * 86400);
    const peakRps = avgRps * peakFactor * 2.5;
    const uncachedFraction = Math.max(0.02, (100 - cacheHit) / 100);
    const uncachedRps = peakRps * uncachedFraction;

    const minWorkers = Math.max(2, Math.ceil(uncachedRps * phpTime * 1.3));
    const recWorkers = Math.max(type === "woo" || type === "lms" ? 4 : 2, Math.ceil(uncachedRps * phpTime * 2.2) + (type === "woo" ? 1 : 0));

    const baseWorkerMem = (SITE_PRESETS[type] ? SITE_PRESETS[type].memPerWorker : 128);
    const pluginOverhead = Math.max(0, plugins - 15) * 3;
    const avgWorkerMemMb = Math.round(baseWorkerMem + pluginOverhead);
    const phpPoolMb = recWorkers * avgWorkerMemMb;
    const memLimitMb = avgWorkerMemMb > 220 ? 512 : 256;

    const dbBaseMb = type === "woo" || type === "lms" ? 1024 : 512;
    const redisMb = hasRedis ? 256 : 0;
    const osOverheadMb = 768;
    const totalRamGb = roundUpRamGb(phpPoolMb + dbBaseMb + redisMb + osOverheadMb);
    const vcpu = Math.max(2, Math.min(16, Math.ceil(recWorkers / 2.2)));
    const diskGb = Math.max(15, Math.ceil(mediaGb * 2.5 + 8));

    document.getElementById("out-workers").textContent = recWorkers;
    document.getElementById("out-workers-sub").textContent = t.minBasis(minWorkers);
    document.getElementById("out-ram").textContent = totalRamGb + " GB";
    document.getElementById("out-cpu-sub").textContent = vcpu + " vCPU";
    document.getElementById("out-memlimit").textContent = memLimitMb + "M";
    document.getElementById("out-php-pool").textContent = phpPoolMb + " MB worker pool";
    document.getElementById("out-disk").textContent = diskGb + " GB";

    document.getElementById("row-req-month").textContent = Math.round(totalReqsMonth).toLocaleString("en-US");
    document.getElementById("row-peak-rps").textContent = peakRps.toFixed(2);
    document.getElementById("row-uncached-rps").textContent = uncachedRps.toFixed(2);
    document.getElementById("row-worker-mem").textContent = avgWorkerMemMb + " MB";
    document.getElementById("row-db-ram").textContent = (dbBaseMb + redisMb) + " MB";

    const alerts = [];
    if (!hasRedis && (plugins >= 20 || type === "woo" || type === "lms")) {
      alerts.push({ ok: false, text: t.alertNoRedis });
    }
    if (phpTime >= 0.8) {
      alerts.push({ ok: false, text: t.alertSlowPhp });
    }
    if (plugins > 35) {
      alerts.push({ ok: false, text: t.alertHighPlugins });
    }
    if (alerts.length === 0) {
      alerts.push({ ok: true, text: t.alertHealthy });
    }

    document.getElementById("sizer-alerts").innerHTML = alerts.map(function (a) {
      return '<div class="alert-item' + (a.ok ? ' ok' : '') + '">' + escapeHtml(a.text) + '</div>';
    }).join("");

    calculateSizer._latestSpec = [
      "WordPress / WooCommerce Hosting Sizing Summary",
      "Site type: " + type,
      "Monthly visits: " + Math.round(visits).toLocaleString("en-US") + " (" + Math.round(totalReqsMonth).toLocaleString("en-US") + " page requests/mo)",
      "Page cache hit ratio: " + cacheHit + "% | Peak factor: " + peakFactor + "x",
      "Recommended PHP workers: " + recWorkers + " (min " + minWorkers + ")",
      "PHP memory_limit: " + memLimitMb + "M (~" + avgWorkerMemMb + " MB avg/worker)",
      "Recommended server: " + vcpu + " vCPU / " + totalRamGb + " GB RAM / " + diskGb + " GB NVMe",
      "Redis object cache: " + (hasRedis ? "Enabled" : "Recommended"),
      "Generated via https://abdulaltawekji97.github.io/nl-wordpress-hosting-readiness/"
    ].join("\n");
  }

  function renderChecklist() {
    const t = UI[state.lang];
    let total = 0;
    let done = 0;
    const cards = [];

    CATEGORIES.forEach(function (cat) {
      const catDone = cat.items.filter(function (i) { return !!state.checks[i.id]; }).length;
      total += cat.items.length;
      done += catDone;
      cards.push({
        label: cat.label[state.lang].replace(/^\d+\.\s*/, ""),
        done: catDone,
        total: cat.items.length,
        pct: Math.round((catDone / cat.items.length) * 100)
      });
    });

    const overallPct = Math.round((done / total) * 100);
    document.getElementById("score-grid").innerHTML = [
      { label: t.overall, done: done, total: total, pct: overallPct }
    ].concat(cards).map(function (m) {
      return (
        '<div class="metric">' +
          '<div class="metric-label">' + escapeHtml(m.label) + '</div>' +
          '<div class="metric-value">' + m.pct + '% <span style="font-size:14px;font-weight:500;color:var(--muted);">(' + m.done + '/' + m.total + ')</span></div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + m.pct + '%"></div></div>' +
        '</div>'
      );
    }).join("");

    document.getElementById("checklist-container").innerHTML = CATEGORIES.map(function (cat) {
      const catDone = cat.items.filter(function (i) { return !!state.checks[i.id]; }).length;
      const itemsHtml = cat.items.map(function (item) {
        const checked = !!state.checks[item.id];
        return (
          '<li class="check-item' + (checked ? ' done' : '') + '">' +
            '<input type="checkbox" id="chk-' + item.id + '" data-id="' + item.id + '"' + (checked ? ' checked' : '') + '>' +
            '<label for="chk-' + item.id + '" style="cursor:pointer;flex:1;">' +
              '<span class="check-title">' + escapeHtml(item.title[state.lang]) + '</span>' +
              '<span class="check-desc">' + escapeHtml(item.desc[state.lang]) + '</span>' +
            '</label>' +
          '</li>'
        );
      }).join("");

      return (
        '<div class="card">' +
          '<div class="category-head"><h2>' + escapeHtml(cat.label[state.lang]) + '</h2><span style="font-size:13px;font-weight:600;color:var(--muted);">' + catDone + ' / ' + cat.items.length + '</span></div>' +
          '<ul class="check-list">' + itemsHtml + '</ul>' +
        '</div>'
      );
    }).join("");

    document.querySelectorAll('#checklist-container input[type="checkbox"]').forEach(function (inp) {
      inp.addEventListener("change", function () {
        state.checks[inp.dataset.id] = inp.checked;
        saveChecks();
        renderChecklist();
      });
    });
  }

  function buildMarkdownReport() {
    const lines = ["# NL WordPress Hosting Readiness Report", ""];
    let done = 0;
    let total = 0;
    CATEGORIES.forEach(function (cat) {
      lines.push("## " + cat.label[state.lang]);
      cat.items.forEach(function (item) {
        total += 1;
        const ok = !!state.checks[item.id];
        if (ok) done += 1;
        lines.push("- [" + (ok ? "x" : " ") + "] " + item.title[state.lang]);
      });
      lines.push("");
    });
    lines.splice(1, 0, "Score: " + done + "/" + total + " (" + Math.round((done / total) * 100) + "%)", "");
    lines.push("Generated with https://abdulaltawekji97.github.io/nl-wordpress-hosting-readiness/");
    return lines.join("\n");
  }

  function renderDns() {
    const domain = (document.getElementById("dns-domain").value.trim() || "voorbeeld.nl").replace(/^https?:\/\//, "").replace(/\/+$/, "");
    const mail = document.getElementById("dns-mail").value.trim() || ("security@" + domain);
    const spfMode = document.getElementById("dns-spf").value;
    const dmarcPolicy = document.getElementById("dns-dmarc").value;
    const caaIssuer = document.getElementById("dns-caa").value;

    const spfInclude = spfMode === "m365"
      ? "include:spf.protection.outlook.com"
      : (spfMode === "gws" ? "include:_spf.google.com" : "a mx");

    const expires = new Date(Date.now() + 365 * 86400000).toISOString();

    const output = [
      "; Starter DNS records for " + domain,
      "; Review carefully before replacing existing records.",
      "",
      "; SPF (TXT on @)",
      domain + ".  3600  IN  TXT  \"v=spf1 " + spfInclude + " -all\"",
      "",
      "; DMARC (TXT on _dmarc)",
      "_dmarc." + domain + ".  3600  IN  TXT  \"v=DMARC1; p=" + dmarcPolicy + "; rua=mailto:" + mail + "; pct=100; adkim=r; aspf=r\"",
      "",
      "; CAA (restrict certificate issuance)",
      domain + ".  3600  IN  CAA  0 issue \"" + caaIssuer + "\"",
      "",
      "# /.well-known/security.txt (RFC 9116)",
      "Contact: mailto:" + mail,
      "Expires: " + expires,
      "Preferred-Languages: nl, en",
      "Canonical: https://" + domain + "/.well-known/security.txt"
    ].join("\n");

    document.getElementById("dns-output").textContent = output;
  }

  function init() {
    loadChecks();

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(btn.dataset.lang); });
    });

    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        document.querySelectorAll(".panel").forEach(function (p) { p.classList.toggle("active", p.id === "panel-" + btn.dataset.tab); });
      });
    });

    document.getElementById("site-type").addEventListener("change", function () {
      const p = SITE_PRESETS[this.value];
      if (p) {
        document.getElementById("cache-hit").value = p.cache;
        document.getElementById("php-time").value = p.phpTime;
        document.getElementById("plugin-count").value = p.plugins;
        document.getElementById("pages-per-visit").value = p.pages;
      }
      calculateSizer();
    });

    ["monthly-visits", "pages-per-visit", "peak-factor", "cache-hit", "php-time", "plugin-count", "media-gb", "has-redis"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", calculateSizer);
      document.getElementById(id).addEventListener("change", calculateSizer);
    });

    document.getElementById("btn-copy-spec").addEventListener("click", function () {
      copyText(calculateSizer._latestSpec || "");
    });

    document.getElementById("btn-copy-md").addEventListener("click", function () {
      copyText(buildMarkdownReport());
    });

    document.getElementById("btn-reset-checks").addEventListener("click", function () {
      state.checks = {};
      saveChecks();
      renderChecklist();
      showToast(UI[state.lang].resetDone);
    });

    ["dns-domain", "dns-mail", "dns-spf", "dns-dmarc", "dns-caa"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", renderDns);
      document.getElementById(id).addEventListener("change", renderDns);
    });

    document.getElementById("btn-copy-dns").addEventListener("click", function () {
      copyText(document.getElementById("dns-output").textContent);
    });

    setLanguage("nl");
  }

  init();
})();
