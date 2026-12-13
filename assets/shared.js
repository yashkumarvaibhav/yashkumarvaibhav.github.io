const projects = {
  "naukri247": {
    "name": "naukri247",
    "number": "01",
    "kind": "SEARCH / DATA INGESTION",
    "subtitle": "Tech job search engine for India",
    "description": "A live job search site that collects openings straight from employer career sites. A Go crawler reads 13 hiring systems, including Workday, Greenhouse, Lever and Ashby, three times a day and merges each employer’s duplicate postings by requisition ID or apply URL; a Java and Spring Boot API on PostgreSQL serves the site.",
    "note": "Updated from the résumé workspace evidence, 14 December 2026.",
    "stats": [
      "12,000+ open listings · 1,000+ companies · 13 Dec 2026",
      "100% precision · 99.3% recall · labelled benchmark",
      "13 hiring systems · 3 crawls a day"
    ],
    "stack": "Go · Java · Spring Boot · PostgreSQL · Azure · Cloudflare Workers",
    "source": null,
    "live": "https://naukri247.tech",
    "date": "Oct 2026 — Present",
    "nodes": [
      "Career sites",
      "Crawl & merge",
      "Search"
    ],
    "detail": "A rules-based job classifier is gated in CI on a labelled benchmark. Encrypted daily backups are checked by a CI restore drill, and the API’s database login can read only job views, which a CI check enforces."
  },
  "sentinel": {
    "name": "Sentinel",
    "number": "02",
    "kind": "OBSERVABILITY / SYSTEMS",
    "subtitle": "Observability with deterministic verification and gated actions",
    "description": "A Python observability platform that separates baseline, event-explained and unexplained traffic, then detects injected service faults on a lab testbed. A deterministic verifier checks causal proposals before an action may proceed. The reviewed deployment is dry-run; Sentinel is the later evidence-first rebuild of Argus, the Cisco Gold Flag-winning build.",
    "note": "Updated from the résumé workspace evidence, 28 October 2026.",
    "stats": [
      "20/20 labelled symptoms · 4 held-out injected-fault captures",
      "Zero false actions · 2 held-out quiet-day replays",
      "1,000+ unit, property and replay tests"
    ],
    "stack": "Python · Kafka · ClickHouse · PostgreSQL · Kubernetes · OpenTelemetry",
    "source": "https://github.com/yashkumarvaibhav/sentinel",
    "date": "Jul 2026 — Aug 2026",
    "nodes": [
      "Telemetry",
      "Verify",
      "Dry-run gate"
    ],
    "detail": "Streaming ingest commits an offset only after its record is stored or dead-lettered. Offline model experiments are separate from the runtime detection path. Reversible actuators were exercised in dry-run replay and one contained scale action."
  },
  "gwiz": {
    "name": "GWiz",
    "number": "03",
    "kind": "LLM SYSTEMS / FULL STACK",
    "subtitle": "Human-in-the-loop LLM assistant for Google Workspace",
    "description": "An LLM assistant for Gmail, Calendar and Drive that holds every change for the user’s approval. LangGraph plans checkpoint mid-plan while a change waits for a decision, models fall back from a Gemini pool to OpenRouter and Groq, and it runs invite-only on an Oracle Cloud VM behind a Cloudflare Tunnel.",
    "note": "Updated from the résumé workspace evidence, 14 December 2026.",
    "stats": [
      "970+ backend tests · 80% coverage",
      "170+ Playwright browser tests in CI",
      "24-scope least-privilege OAuth"
    ],
    "stack": "Python · FastAPI · LangGraph · React · TypeScript · SQLite",
    "source": "https://github.com/yashkumarvaibhav/GWiz",
    "live": "https://trygwiz.live",
    "date": "May 2026 — Dec 2026",
    "nodes": [
      "Request",
      "Approval",
      "Workspace"
    ],
    "detail": "Every push and pull request runs the backend suite and the browser tests in GitHub Actions. Invited users get a 30-request daily AI budget, Argon2id passwords and sign-in lockouts. The same backend, with an earlier interface, served a campus pilot of about 30 IIIT-Delhi faculty members and PhD students until October 2026."
  },
  "jobpilot": {
    "name": "Job Pilot",
    "number": "04",
    "kind": "AUTOMATION / FULL STACK",
    "subtitle": "Multi-tenant job-search CRM & outreach engine",
    "description": "A multi-tenant CRM that runs a job search end to end with deterministic automation. Every automated Gmail send waits on per-message approval and a thread-proof stamp, so a Gmail history gap never releases a send. It is live with open sign-up and mandatory TOTP.",
    "note": "Updated from the résumé workspace evidence, 14 December 2026.",
    "stats": [
      "900+ tests",
      "31 migrations",
      "60+ design decisions"
    ],
    "stack": "Next.js · TypeScript · Node.js · SQLite · Drizzle · Gmail API · Vitest",
    "source": "https://github.com/yashkumarvaibhav/job-pilot",
    "live": "https://jobpilot.yashkumarvaibhav.me",
    "date": "Aug 2026 — Sep 2026",
    "nodes": [
      "Job search",
      "Approval",
      "Outreach"
    ],
    "detail": "A deterministic CRM with per-message approval for automated Gmail sends. Gmail sync separates view freshness from thread proof. Backup and restore use row-count and document-hash manifests."
  },
  "setu": {
    "name": "Setu",
    "number": "05",
    "kind": "DISTRIBUTED SYSTEMS / DATA",
    "subtitle": "Federated data integration over heterogeneous sources",
    "description": "A four-person IIIT-Delhi course project I lead, federating five autonomous registries over synthetic data. It keeps an unavailable insurance source distinct from an answered “no policy” result. Parts A and B now include OCR-assisted evidence, approximate matching, source-local editing, cleansing, audit and conditional Undo.",
    "note": "Updated from the résumé workspace evidence, 28 October 2026.",
    "stats": [
      "5 sources · 4 storage technologies",
      "Part A snapshot: 1,100+ tests",
      "Part A local query: 53 ms vs 138 ms serial"
    ],
    "stack": "Python · FastAPI · PostgreSQL · MariaDB · SQLite · asyncio",
    "source": null,
    "date": "Sep 2026 — Present",
    "nodes": [
      "Query",
      "Federation",
      "Sources"
    ],
    "detail": "Three database engines and filesystem JSON connect five autonomous sources. Part B includes OCR-assisted evidence with manual correction, approximate matching, source-local editing, cleansing, audit and conditional Undo."
  },
  "microbiome": {
    "name": "Gut Microbiome Disease Prediction",
    "number": "06",
    "kind": "DEEP LEARNING / RESEARCH",
    "subtitle": "ELECTRA transformers trained from scratch",
    "description": "Self-supervised ELECTRA transformers trained in PyTorch on a 16,721-sample, 129-study corpus, treating each species as a token, across a 15-configuration grid with 10-seed ensembles on an NVIDIA RTX A6000. A leave-one-study-out evaluation exposed the study batch effects that a within-study score hides.",
    "note": "Updated from the résumé workspace evidence, 28 October 2026.",
    "stats": [
      "0.85 AUROC within-study",
      "0.63 on held-out studies",
      "16,721 samples"
    ],
    "stack": "Python · PyTorch · Hugging Face · scikit-learn · Pandas",
    "source": "https://github.com/yashkumarvaibhav/DL-HumanGutMicrobiome",
    "date": "Jan 2026 — May 2026",
    "nodes": [
      "Species",
      "ELECTRA",
      "Evaluation"
    ],
    "detail": "Research code for the MCP698 M.Tech project: replication and extension through experiment design and a five-study, WGS-only leave-one-study-out evaluation alongside within-study experiments."
  },
  "vajrakavach": {
    "name": "VajraKavach",
    "number": "07",
    "kind": "SECURITY / FULL STACK",
    "subtitle": "Security-hardened professional networking platform",
    "description": "A team course project for Foundations of Computer Security at IIIT-Delhi, then attacked by the rest of the class. Messages are end-to-end encrypted in the browser, so the server stores only ciphertext, behind Argon2id, revocable JWT sessions, mandatory TOTP 2FA, a hash-chained audit log and a hardened nginx edge.",
    "note": "Updated from the résumé workspace evidence, 28 October 2026.",
    "stats": [
      "Defense: 1st of 25 teams",
      "3 VAPT remediation rounds",
      "Browser-side E2EE"
    ],
    "stack": "FastAPI · PostgreSQL · React · Nginx · Web Crypto API",
    "source": "https://github.com/yashkumarvaibhav/VajraKavach",
    "date": "Feb 2026 — Apr 2026",
    "nodes": [
      "Browser",
      "Encryption",
      "Ciphertext"
    ],
    "detail": "Team course project. Defense ranked first of 25 teams after three VAPT remediation rounds; 45 attack reports were received and one was valid."
  },
  "coexist": {
    "name": "CoExist Alert",
    "number": "08",
    "kind": "EDGE SYSTEMS / ALERTING",
    "subtitle": "Edge early-warning platform for human–wildlife conflict",
    "description": "Team GitBoosters’ entry to the Code with Cisco 2026 Silver Flag CSR Challenge. The sensor field is simulated; Webex dispatch to the nearest guard uses the real Cisco Webex API. Unacknowledged alerts escalate responder tiers, and a dead sensor raises its own blind-spot alert.",
    "note": "Updated from the résumé workspace evidence, 28 October 2026.",
    "stats": [
      "280 unit tests",
      "18 Playwright specs",
      "Live Webex dispatch"
    ],
    "stack": "Next.js · TypeScript · SQLite · Drizzle · Cisco Webex · Playwright",
    "source": "https://github.com/yashkumarvaibhav/CoExist-Alert",
    "date": "Jul 2026",
    "nodes": [
      "Sensors",
      "Alert",
      "Responder"
    ],
    "detail": "The field layer is simulated; Cisco Webex dispatch is a real integration. CoExist Alert was the Silver Flag CSR Challenge entry. Argus was the separate Grand Finale build that won the Gold Flag Challenge."
  },
  "tradevault": {
    "name": "TradeVault",
    "number": "09",
    "kind": "SIMULATION / FULL STACK",
    "subtitle": "Trading journal & risk workbench",
    "description": "A multi-tenant trading journal whose Monte-Carlo engine resamples the trader’s own realised R-multiples with a seeded PRNG, so a seed and input give byte-identical output. Kelly sizing is computed two ways, and every result is labelled “historical scenario, not a forecast”.",
    "note": "Updated from the résumé workspace evidence, 28 October 2026.",
    "stats": [
      "158 unit tests",
      "19 Playwright specs",
      "12 migrations"
    ],
    "stack": "Next.js · TypeScript · PostgreSQL · Drizzle · Web Workers · Vitest",
    "source": "https://github.com/yashkumarvaibhav/TradeVault",
    "date": "Feb 2026 — Jun 2026",
    "nodes": [
      "Trades",
      "Simulation",
      "Risk view"
    ],
    "detail": "A v2 rebuild with a pure domain core. The seeded bootstrap engine resamples realised R-multiples; Kelly sizing is computed by a binary formula and an empirical log-growth scan. Results are historical scenarios, not forecasts."
  },
  "entityresolution": {
    "name": "Business Entity Resolution",
    "number": "10",
    "kind": "RETRIEVAL / APPLIED ML",
    "subtitle": "Multilingual matching pipeline · Amazon ML Challenge 2026",
    "description": "Led a four-person team matching business records across three noisy sources with no shared identifier. A fine-tuned multilingual bi-encoder and IVF index generate candidates; LightGBM, a cross-encoder and LoRA-tuned Qwen classifiers score the uncertain pairs. This is an offline competition pipeline.",
    "note": "Updated from the résumé workspace evidence, 28 October 2026.",
    "stats": [
      "0.9972 pair recall · labelled US/India holdout",
      "25 vs 53 candidates per entity · holdout",
      "0.991 macro F0.5 · untouched half, before final refit"
    ],
    "stack": "Python · PyTorch · LightGBM · Hugging Face Transformers · Qwen2.5 · LoRA · polars",
    "source": "https://github.com/yashkumarvaibhav/ml-challenge-2026-er",
    "date": "Sep 2026",
    "nodes": [
      "Records",
      "Retrieve",
      "Match"
    ],
    "detail": "Combined multilingual retrieval, exact-key blocking and a cascade of LightGBM, cross-encoder and LoRA-tuned Qwen classifiers. The 0.991 macro F0.5 result is from the untouched holdout half before the final combiner refit."
  },
  "deletionaudit": {
    "name": "Deletion-Audit LLM Agent",
    "number": "11",
    "kind": "LLM AGENTS / EVALUATION",
    "subtitle": "Solo build · HackerRank Orchestrate, October 2026",
    "description": "An LLM agent that audits 518 data-deletion requests across logs, SQL snapshots, PDFs and screenshots, deciding whether each deletion is complete. A read-only investigator model gets six function-calling tools and JSON-schema outputs; code accepts a proposed fact only after source, identity and cutoff-time checks.",
    "note": "Updated from the résumé workspace evidence, 14 December 2026.",
    "stats": [
      "100% status accuracy · 32 labelled public samples",
      "94.9% unordered step F1 · same samples",
      "Full run replays byte for byte · no API keys"
    ],
    "stack": "Python · Gemini · Mistral · Groq · Cerebras · SQLite · OCR",
    "source": "https://github.com/yashkumarvaibhav/hackerrank-orchestrate-october26",
    "date": "Oct 2026",
    "nodes": [
      "Evidence",
      "Investigate",
      "Verdict"
    ],
    "detail": "Five model roles route across Gemini, Mistral, Groq and Cerebras with rate-limit-aware fallback, keeping the code decision when a provider fails. Every model response is pinned in a content-addressed cache, and 143 unit tests cover the checks."
  },
  "adbudget": {
    "name": "Ad Budget-Allocation LLM Agent",
    "number": "12",
    "kind": "LLM AGENTS / MULTIMODAL",
    "subtitle": "Solo build · HackerRank Orchestrate, December 2026",
    "description": "An LLM agent that plans ad budgets for 500 marketing requests across 30 campaigns, joining eight SQLite sources, client briefs, ad images and video. Models interpret requests and inspect creative through schema-validated JSON outputs; code checks every quoted value and computes allocations in exact arithmetic within budgets and spend caps.",
    "note": "Updated from the résumé workspace evidence, 14 December 2026.",
    "stats": [
      "37/37 worked samples · allocations and balances",
      "500/500 contract checks · zero fallbacks",
      "Full run replays byte for byte · no API keys"
    ],
    "stack": "Python · Meta Muse and Gemini APIs · SQLite · FFmpeg",
    "source": "https://github.com/yashkumarvaibhav/hackerrank-orchestrate-december26",
    "date": "Dec 2026",
    "nodes": [
      "Request",
      "Plan",
      "Budget"
    ],
    "detail": "An evaluator runs deterministic checks and an LLM judge on every plan, then recomputes disputed amounts: 58 of 65 judge flags held a numeric objection the arithmetic contradicted. Ad video is inspected through sampled FFmpeg frames, and 90 unit tests cover the code."
  }
};
const graph = (p) => `<div class="diagram" aria-label="Conceptual architecture for ${p.name}"><div class="diagram-grid"></div><svg viewBox="0 0 640 290" aria-hidden="true"><path class="wire" d="M115 145H525M320 65V225M115 145Q220 10 320 65M320 225Q420 280 525 145"/><path class="pulse-path" d="M115 145H525"/><circle class="graph-orbit" cx="320" cy="145" r="103"/></svg><span class="diagram-node node-one"><i>↳</i>${p.nodes[0]}</span><span class="diagram-node node-two"><i>⌘</i>${p.nodes[1]}</span><span class="diagram-node node-three"><i>↗</i>${p.nodes[2]}</span><span class="diagram-caption mono">${p.kind} <span>CONCEPTUAL VISUAL</span></span></div>`;
document.querySelectorAll('[data-project]').forEach(host => {
 const p=projects[host.dataset.project];
 host.innerHTML=`<div class="project-art">${graph(p)}</div><div class="project-copy"><div class="project-kicker mono">${p.number} / ${p.kind}</div><h3>${p.name}</h3><p class="project-subtitle">${p.subtitle}</p><p class="project-date mono">${p.date}</p><p>${p.description}</p><div class="project-stats">${p.stats.map(s=>`<span>${s}</span>`).join('')}</div><div class="project-links"><span class="mono">${p.stack}</span><span class="project-actions">${p.live?`<a class="text-button" href="${p.live}" target="_blank" rel="noopener">Live site <span aria-hidden="true">↗</span></a>`:''}<button class="text-button" data-detail="${host.dataset.project}">Explore project <span aria-hidden="true">↗</span></button></span></div></div>`;
});
document.querySelectorAll('[data-detail]').forEach(btn=>btn.addEventListener('click',()=>{
 const p=projects[btn.dataset.detail]; const dialog=document.getElementById('project-dialog');
 dialog.querySelector('.dialog-content').innerHTML=`<p class="mono">PROJECT / ${p.kind}</p><h2>${p.name}</h2><p class="lead">${p.subtitle}</p>${graph(p)}<p>${p.description}</p><p>${p.detail}</p><div class="project-stats">${p.stats.map(s=>`<span>${s}</span>`).join('')}</div>${p.live?`<a class="pill primary" href="${p.live}" target="_blank" rel="noopener">Visit live site ↗</a>`:''}${p.source?`<a class="pill${p.live?'':' primary'}" href="${p.source}" target="_blank" rel="noopener">View source ↗</a>`:''}`;
 dialog.showModal();
}));
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.querySelector('[data-close]')?.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog) dialog.close();});
});
document.querySelector('[data-menu]')?.addEventListener('click',event=>{
 const btn=event.currentTarget, open=btn.getAttribute('aria-expanded')==='true';
 btn.setAttribute('aria-expanded',String(!open));document.querySelector('.site-nav').classList.toggle('is-open',!open);
});
document.querySelectorAll('.site-nav a').forEach(a=>a.addEventListener('click',()=>{
 document.querySelector('.site-nav').classList.remove('is-open');document.querySelector('[data-menu]')?.setAttribute('aria-expanded','false');
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape') {document.querySelector('.site-nav')?.classList.remove('is-open');document.querySelector('[data-menu]')?.setAttribute('aria-expanded','false');}});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
document.body.classList.toggle('motion-paused',paused);
document.querySelectorAll('[data-motion]').forEach(b=>{ b.textContent=paused?'Motion: off':'Motion: on'; b.setAttribute('aria-pressed',String(!paused));b.addEventListener('click',()=>{paused=!paused;document.body.classList.toggle('motion-paused',paused);b.textContent=paused?'Motion: off':'Motion: on';b.setAttribute('aria-pressed',String(!paused));}); });
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');revealObserver.unobserve(e.target);}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(e=>revealObserver.observe(e));
const sections=[...document.querySelectorAll('main section[id]')];
function updateScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 document.documentElement.style.setProperty('--progress',`${max>0?scrollY/max*100:0}%`);
 document.body.classList.toggle('has-scrolled',scrollY>40);
 let active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).at(-1)?.id;
 document.querySelectorAll('.site-nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
addEventListener('scroll',updateScroll,{passive:true});updateScroll();
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>{const selected=b===btn;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
 document.querySelectorAll('[data-category]').forEach(card=>card.hidden=btn.dataset.filter!=='all'&&!card.dataset.category.split(' ').includes(btn.dataset.filter));
}));
document.querySelectorAll('[data-select-project]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-select-project]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-selected',String(b===btn));});
 const p=projects[btn.dataset.selectProject], stage=document.querySelector('.bento-stage');
 stage.querySelector('.stage-art').innerHTML=graph(p);stage.querySelector('h2').textContent=p.name;stage.querySelector('.stage-subtitle').textContent=p.subtitle;
 stage.querySelector('[data-stage-detail]').dataset.detail=btn.dataset.selectProject;
}));
