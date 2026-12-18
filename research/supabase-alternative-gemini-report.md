<!-- Gemini Deep Research report for research/supabase-alternative.md -->
> **Gemini Deep Research result** for `supabase-alternative.md` (A cheaper alternative to Supabase). Run Dec 17 2026 (Pacific) in Gemini with Deep Research on, using the prompt in that file word for word. Saved as Gemini returned it, with link tracking parameters removed. Gemini's claims and prices are unverified until checked at the source.

# Backend Stack Evaluation and Cost Strategy for The Web3 Family

As of December 2026, the strongest replacement for Supabase Cloud across your client portfolio is **Neon (Lakebase Postgres) in a Hybrid setup**: keep Ask G-Pop on a dedicated, usage-based Launch project (~$20.29/month modeled) while placing low-traffic client sites on separate, isolated Neon Free projects ($0/month each, up to 100 projects). Neon eliminates Supabase’s 1-week inactivity pause, bundles **Managed Better Auth** and **Object Storage** alongside standard Postgres with full row-level security (RLS), and keeps our modeled monthly bill around **$20.29–$28.29/month from 5 to 20 clients**, versus **$65–$215/month** on Supabase Cloud for isolated projects. If you are willing to leave Postgres and supply your own authentication, **Cloudflare D1 + Workers + R2** is the lowest-cost runner-up at **$5.00–$9.70/month** across 5–20 clients.

Two December 2026 developments shape this recommendation. First, the FTC’s amended **COPPA Rule** (published April 22, 2025; effective June 23, 2025) passed its mandatory compliance deadline on **April 22, 2026**, and on **December 16, 2026**, the FTC announced a record $1 billion settlement with Google over Gemini being turned on by default for children—raising the stakes for Ask G-Pop’s kid-data isolation, parental consent flows, and retention controls. Second, **Hetzner’s June 15, 2026 price increases** raised CPX/CCX server pricing steeply (2.4x–2.75x in Germany/Finland and up to 3.1x on CPX in the US), narrowing self-hosting savings unless you run in the EU on cost-optimized CX instances. Vendor-specific **nonprofit discounts, most startup credit grants, PocketBase hosting figures, and December 2026 MCP server feature parity** could not be confirmed from available primary sources and are flagged explicitly below.

## Side-by-Side Comparison of Supabase and 11 Alternatives

Prices reflect December 2026 published rates (with November–December 2026 checks noted where applicable). "1 Client" assumes one production app (like Ask G-Pop) with modest usage; "10 Clients" assumes one flagship app plus nine light business/nonprofit sites, kept isolated where the platform allows.

| Platform | Database Engine | 1 Client Cost (mo) | 10 Isolated Clients Cost (mo) | Free Projects Sleep or Pause? | Auth & File Storage Included? | Migration Effort off Supabase | COPPA Fit (Ask G-Pop) | Biggest Weak Spot |

| --- | --- | --- | --- | --- | --- | --- | --- | --- |

| **Supabase Cloud** *(baseline)* | Postgres | $25 (Pro) | $115 (Pro + 9 Micro) | **Yes** — pauses after 1 wk idle | Yes (both) | Baseline (none) | Good (dedicated DB, RLS) | +$10/mo per extra project; PITR is $100/mo |

| **Neon** *(recommended)* | Postgres | $0–$20.29 (Free / Launch) | $20.29 (Hybrid) to $36.38 (all Launch) | **Scales to zero** (5 min idle), never pauses | Yes — Managed Better Auth + Object Storage | **Low** (native Postgres, RLS, SQL dumps) | Good (per-project isolation, 7-day restore on Launch) | Always-on ≥1 CU gets pricey (~$77+/mo) |

| **Cloudflare D1 + Workers + R2** | SQLite | $0–$5 (Workers Paid) | $5.77 (pool incl. 100k DBs) | Scale-to-zero, no pause | Storage **yes** (R2); Auth **no** | **High** (SQLite dialect, no Postgres RLS) | Fair–Good (1 DB per client, 30-day Time Travel) | 10 GB max per DB; no native auth; SQLite rewrite |

| **Turso** | SQLite (libSQL) | $0–$4.99 (Developer) | $5.01 (Dev + R2) / $24.94 (Scaler) | Serverless (no pause listed) | **No** (DB only) | **High** (SQLite, rebuild auth & RLS) | Fair (per-tenant DBs; PITR 3–14d) | Must pair external auth + storage; no Postgres |

| **Self-Hosted Supabase (Hetzner)** | Postgres | ~$7 (CX23 bare) to ~$14 (CX33 + backups) | ~$14–$25 (shared EU CX33/CX43) | **Never** (always-on VPS) | Yes (full stack) | **Low** (identical stack) | Moderate (US CPX price jump; ops on you) | Ops burden, flash-suspension risk, US VPS price hike |

| **Appwrite Cloud** | TablesDB / Doc / Vector (ded. Postgres opt.) | $25 (Pro) | $160 (Pro + 9 × $15) | Source conflict (see notes) | Yes (both) | **Medium–High** (SDK/data model rewrite) | Good (daily backups, encryption on Pro) | +$15/mo per extra project exceeds Supabase |

| **Railway Postgres** | Postgres | ~$2–$5 (Hobby min) | ~$20–$40+ (Pro min + RAM) | Free sleeps (5–10 min); Hobby+ always-on | Object storage **yes** ($0.015/GB); Auth **no** | **Medium** (Postgres works; rebuild auth/funcs) | Fair (isolated services; compliance unverified) | Always-on RAM bills fast ($10/GB-mo) |

| **Firebase** | Firestore (NoSQL) | $0 (Spark) / ~$0–$2 (Blaze) | ~$0–$20 (Blaze per-project) | No 1-wk pause; Spark halts at cap | Yes (both) | **High** (NoSQL rewrite, Cloud Functions) | Good (mature Google infra; avoid risky AI defaults) | Unpredictable read/SMS bills; vendor lock-in |

| **Nhost** | Postgres + Hasura | $0 (Starter) / $25 (Pro) | ~$250 (if $25/Pro proj; multi-proj unconfirmed) | Unconfirmed for Starter | Yes (both) | **Low–Medium** (Postgres, GraphQL layer) | Good (automated backups & PITR on Pro) | GraphQL/Hasura shift; unclear multi-project discount |

| **Xata Cloud** | Postgres | Usage-based (no free tier; $0.012/hr+) | Usage-based (by active hrs) | **Scales to zero** (paid) | **No** (DB only) | **Low–Medium** (Postgres, swap auth/storage) | Moderate (no per-branch fee; new Cloud model) | No free tier on current Xata Cloud |

| **Convex** | Reactive Document DB | $0 (Starter) / $25/seat (Pro) | $25/seat + usage | Usage-gated (no 1-wk pause listed) | Built-in functions; auth/storage details vary | **High** (non-SQL reactive model) | Fair (separate deployments; non-Postgres) | Not Postgres; per-member Pro pricing |

| **Fly.io Managed Postgres** | Postgres | $38 (Basic, 1 GB RAM) | ~$380 (if 1 MPG per client) | Always-on (managed) | **No** (DB only) | **Medium** (Postgres; add auth/storage) | Good (dedicated cluster) | High $38/mo entry floor per database |

*(Note: **PocketBase** was mentioned in your prompt, but current December 2026 hosted pricing and managed-backup figures were not available in the verified sources reviewed here. In practice, PocketBase is an open-source single-binary SQLite backend you self-host on a VPS similar to the Hetzner tier above, with no native Postgres compatibility.)*

## 1. Requirements and Must-Haves

Separating hard architectural requirements from convenient bundles prevents overpaying for features you can already run inside Next.js or Astro on Vercel.

| Requirement | Priority | Practical Assessment for Your Stack |

| --- | --- | --- |

| **Postgres (or SQL-compatible)** | **Must-Have** | Preserves Drizzle/Prisma schemas, SQL migrations, and `pg_dump` portability off Supabase. SQLite (D1/Turso) works for simple apps but forces a rewrite. |

| **User sign-up & login (parent + child accounts)** | **Must-Have** | Requires relational modeling for linked parent–child profiles, age gates, and verifiable parental consent (VPC) logs under COPPA. Managed Better Auth (Neon) or self-hosted Better Auth tables cover this cleanly. |

| **Row-Level Security (RLS) / strict tenant isolation** | **Must-Have** | Protects family/child chat histories inside Ask G-Pop and separates business clients. Database-per-client isolation adds a stronger boundary than RLS alone. |

| **Server functions calling Claude API with secret keys** | **Must-Have** | Because your client sites already run on **Vercel**, Next.js/Astro server routes can hold `ANTHROPIC_API_KEY`—reducing your reliance on vendor-hosted edge functions. |

| **Automated backups & point-in-time recovery** | **Must-Have** | Automated daily backups and 7+ day restore windows protect client records without brittle custom cron scripts. |

| **File storage (uploads/avatars/docs)** | **Nice-to-Have (bundled)** | Convenient when built in (Supabase, Neon Object Storage), though straightforward to offload to Cloudflare R2 (10 GB free, zero egress) if a database-only option wins on price. |

| **MCP server or API for Claude Code** | **Nice-to-Have (API Must-Have)** | Programmatic API/CLI management is vital for automating client setup; native MCP tools accelerate Claude Code workflows, though official December 2026 MCP feature parity across all 11 vendors could not be confirmed. |

## 2. Detailed Evaluation of 11 Alternatives

### Neon (Lakebase Postgres)

As of late 2026, Neon’s pricing page bundles **Lakebase Postgres**, **Managed Better Auth** (included up to 1M MAU per project on paid plans), **Object Storage** (5 GB free, then $0.023/GB-month), **Functions**, an **AI Gateway**, and **Realtime (Beta)**. The **Free tier** requires no credit card and allows **100 projects**, each with 100 CU-hours/month, 1 GB Postgres storage (20 GB across all projects), up to 10 branches, and 5 GB egress—scaling to zero after 5 minutes of inactivity with **no 1-week pause**. The paid **Launch plan** has **no monthly minimum** and charges $0.106/CU-hour, $0.35/GB-month storage, $0.20/GB-month for up to 7 days of restore history, and 500 GB egress per project. In our cost model, 9 light sites (~60 active hours/month at 0.25 CU = ~$1.79/month each on Launch) plus an always-on Ask G-Pop ($20.29/month) total **$36.38/month** on Launch—or **$20.29/month** in Hybrid mode using Free projects for light sites. Migration off Supabase is **low effort** thanks to native Postgres connection strings and RLS. The main weak spot is heavy always-on compute: 1 CU running 24/7 costs ~$77.38/month before storage, where fixed-instance hosts become cheaper.

### Cloudflare D1 + Workers + R2

Cloudflare’s platform is engineered for horizontal, database-per-tenant workloads. The **Workers Paid plan** costs **$5/month base** and includes **100,000 D1 databases** (+$0.10/month above that), 25 billion row reads, 50 million row writes (+$1.00/million), 5 GB total D1 storage (+$0.75/GB-month), **30-day Time Travel (PITR)**, and 10 million Worker requests. **R2 object storage** includes 10 GB-month free with zero egress fees; note that for new pay-as-you-go subscriptions starting **January 1, 2027**, Standard R2 increases from $0.015 to **$0.0185/GB-month** (existing subscriptions move March 15, 2027). Modeled cost for 10 modest client apps is **$5.77/month**. Trade-offs are meaningful: D1 is **SQLite, not Postgres** (no RLS, 10 GB hard cap per database, 100-column table limit, 30-second max query duration), **auth is not included**, and write-heavy workloads can create overages. A third-party guide also notes that using R2 in production requires an active $5/month Workers Paid account.

### Turso

Built on SQLite (libSQL), Turso targets one-database-per-tenant architectures. Its **Free tier** covers 100 databases and 5 GB total storage (1-day retention), **Developer ($4.99/month)** unlocks unlimited databases, 9 GB storage (+$0.75/GB), 2.5 billion reads, 25 million writes, and 3-day PITR, and **Scaler ($24.92/month)** raises storage to 24 GB with 14-day PITR. (An older Turso blog post referenced 500 free databases, but the current pricing page lists 100.) Paired with R2 for file storage, 10 small apps model at **$5.01/month** on Developer or **$24.94/month** on Scaler. Migration from Supabase is **high effort**, requiring SQLite conversion plus external authentication and storage.

### Self-Hosted Supabase on a Hetzner VPS

Self-hosting Supabase carries **$0 in software licensing fees** and preserves your exact Postgres, Auth, Storage, and Edge Functions stack. However, **Hetzner’s 2026 price adjustments** (April 1 and June 15, 2026) narrowed the gap significantly. In Europe (Germany/Finland), Hetzner’s Cost-Optimized **CX line** (checked December 1, 2026, excl. VAT, incl. IPv4) lists **CX23** (2 vCPU, 4 GB RAM, 40 GB NVMe) at €5.99/month, **CX33** (4 vCPU, 8 GB) at €8.99/month, and **CX43** (8 vCPU, 16 GB) at €16.49/month. Using an illustrative 1.10 USD/EUR exchange rate plus Hetzner’s 20% automated backup fee and $2–$3/month for offsite R2 backups, a CX33 lands around **$13.87/month** and a CX43 around **$24.77/month**. US-hosted servers require CPX or CCX plans, which increased **2.4x–2.75x** in Germany/Finland and **up to 3.1x on CPX in the US** on June 15, 2026. Community reviews also flag **strict account verification and sudden suspensions** on Hetzner, making offsite backups essential. You avoid per-project fees, but inherit Docker upgrades, patching, and incident response—risky for COPPA-regulated kid data unless you budget real maintenance time.

### Appwrite Cloud

Following Appwrite’s September 1, 2025 move to per-project pricing, **Free** covers 2 projects per organization (75k MAU, 2 GB storage, 5 GB bandwidth). **Pro** starts at **$25/month** for 1 dedicated project (+$10 DB compute credit, 200k MAU, 150 GB storage, 2 TB bandwidth, daily backups kept 7 days), and **extra projects cost $15/month each**. Dedicated PostgreSQL/MySQL databases can be added from $10/month. That puts 10 isolated Pro projects at **$160/month**—more than Supabase Cloud’s $115/month. Pausing rules show a source conflict: an IndieAppStack review states Free projects pause after 1 week of inactivity, while a Reddit thread claims they never pause; Appwrite’s Pro page highlights "No project pausing," implying Free projects do pause. Moving off Supabase requires **medium–high effort** to rewrite SDK and data calls.

### Railway Postgres

Railway bills by actual resource usage behind a flat monthly minimum: **Free ($0)** sleeps after 5–10 minutes idle (1 project, up to 3 services; secondary reviews differ on whether post-trial credit is $1/month or $5/month). **Hobby ($5/month minimum)** is single-developer and **Pro ($20/month minimum)** unlocks team seats, both crediting the base fee toward usage ($10/GB-month RAM, $20/vCPU-month CPU, $0.15/GB-month volume, $0.05/GB egress). Object storage buckets cost $0.015/GB-month with free egress. A small Postgres container idling at 0.2 GB RAM + 1 GB volume costs ~$2/month, so 10 lightweight always-on databases could run ~$20–$40+/month before adding separate auth. There is no built-in Auth or RLS studio.

### Firebase

Firebase offers a **Spark (no-cost)** plan (no credit card, no Cloud Functions, halts products at daily caps) and a **Blaze (pay-as-you-go)** plan with the same free quotas: 50,000 Firestore reads/day, 20,000 writes/day, 1 GiB storage, 10 GiB egress, 2 million Cloud Function invocations/month, and 50,000 Auth MAUs. Small apps often cost **$0–$2/month**. However, Firestore is **NoSQL**, making migration off Supabase a **high-effort rewrite**. Read-heavy apps or listener bugs can spike bills sharply (at Google’s published Iowa rate of $0.03 per 100k reads, 100M daily reads run ~$900/month), and Identity Platform Auth charges **$0.0055/MAU** from 50k to 100k users ($275/month at 100k MAU).

### Nhost

Nhost bundles Postgres, an instant Hasura GraphQL API, Auth, Storage, and serverless Functions. **Starter ($0)** includes 1 GB DB, 1 GB storage, and 5 GB egress; **Pro ($25/month)** adds $15 compute credit, 10 GB DB, 50 GB storage, 50 GB egress, automated backups, and PITR; **Team** starts at $599/month. Multi-project pricing below $25/project and Starter pausing rules could not be confirmed from available sources. It keeps Postgres intact but introduces Hasura/GraphQL overhead you may not need.

### Xata Cloud

Xata’s current **Xata Cloud** is a usage-based managed Postgres platform **with no free tier** (a 14-day trial only). Compute scales to zero starting at $0.012/hour (Micro, up to 2 vCPU / 1 GB RAM), with storage at $0.28/GB-month and no per-branch fee. An earlier platform ("Xata Lite") retains a separate free tier, and self-hosted Xata Core is Apache-2.0 free (requires Kubernetes). Auth and storage are not bundled.

### Convex

Convex is a reactive document database (**not Postgres**) with a free **Starter** tier and a **Professional** plan at **$25 per member/month** plus usage overages. Its reactive model simplifies real-time apps and its startup program is generous (see Section 3), but leaving Supabase Postgres requires a full data-layer rewrite.

### Fly.io Managed Postgres (MPG)

Fly.io Managed Postgres starts at **$38/month** for the Basic plan (shared-2x, 1 GB RAM). Without a free tier, bundled auth, or built-in object storage confirmed in the reviewed sources, isolating 10 small client databases (~$380/month) is uneconomical for your studio.

### COPPA Compliance Context for Ask G-Pop (December 2026)

Under the FTC’s amended COPPA Rule (published April 22, 2025; effective June 23, 2025; **mandatory compliance deadline April 22, 2026**)—reinforced by the FTC’s **$1 billion settlement with Google over Gemini on December 16, 2026**—kid-facing AI chat apps face heightened scrutiny around data minimization, parental consent, and default AI access. Keeping Ask G-Pop in its **own dedicated database project** (never sharing tables with business clients), enforcing strict RLS between parent and child accounts, stripping unnecessary third-party trackers, and maintaining reliable deletion workflows and 7-day+ backups are essential regardless of vendor. *(This is technical architecture guidance, not legal advice; confirm consent and retention policies with qualified privacy counsel.)*

## 3. Nonprofit Discounts, Credits, and Startup Programs

Verified primary data on nonprofit and startup programs across these vendors is limited. The table below separates confirmed offerings from unconfirmed ones you should ask vendor teams about directly.

| Vendor | Confirmed Startup / Trial Credits | Nonprofit Discounts / Credits | Verification Status |

| --- | --- | --- | --- |

| **Convex** | **Up to 1 yr free Pro**, no seat fees, **30% off usage** up to $30,000 savings (Series A or earlier, <20 employees, <$10M raised, established legal entity + live MVP) | None confirmed | Startup program **confirmed**; nonprofit unconfirmed |

| **Firebase / Google Cloud** | **$300 Google Cloud Free Trial credit** for new billing accounts; Cloud SQL Postgres 3-month no-cost trial | None confirmed in reviewed sources | Trial credit **confirmed**; nonprofit unconfirmed |

| **Supabase, Neon, Cloudflare, Turso, Appwrite, Nhost, Xata, Railway, Fly.io** | Free tiers confirmed; no specific startup credit grant amounts verified in December 2026 sources | **None confirmed** in reviewed sources | **Unconfirmed** — contact vendor directly for studio/nonprofit eligibility |

For nonprofit clients, the nonprofit entity itself—rather than your studio—typically must apply and own the billing account to claim any non-public discount. Even without grants, **Neon’s Free tier (100 isolated projects)** and **Cloudflare’s $5/month Workers Paid pool** provide predictable, ongoing economics without the 12-month cliff of expiring startup credits.

## 4. Monthly Cost Modeling: 3 Multi-Client Architectures

The estimates below model **5, 10, and 20 clients** using a realistic studio profile: one flagship always-on app (**Ask G-Pop**, ~1.5–2 GB DB, 2 GB files) plus 4, 9, or 19 small-business/nonprofit sites (~0.5 GB DB, ~1 GB files, ~5 GB egress, ~60 active hours/month each on scale-to-zero platforms). Figures are illustrative estimates derived from published vendor rates rather than live invoices.

- **Shared DB (schema per client):** One database/project with separate schemas (e.g., `client_a`, `client_b`) and strict RLS/role permissions. Lowest cost on fixed-project platforms, but carries a higher blast radius if a migration or restore goes wrong.

- **Project per client:** Separate database, credentials, and backups per client. Cleanest for client handoffs, billing clarity, and COPPA separation.

- **Hybrid *(recommended)*:** Ask G-Pop (and any regulated or high-traffic client) runs on a dedicated paid project; lightweight business/nonprofit sites run on isolated Free projects (Neon) or one shared project (Supabase/Appwrite).

| Platform & Architecture | 5 Clients / mo | 10 Clients / mo | 20 Clients / mo | Key Sizing Assumptions |

| --- | --- | --- | --- | --- |

| **Supabase Cloud — Shared DB** | $25.00 | $30.00 | $75.00 | Scales Micro → Small (+$5) → Medium (+$50) as load grows |

| **Supabase Cloud — Project/Client** | $65.00 | $115.00 | $215.00 | $25 Pro base (1 Micro) + $10/mo per extra Micro project |

| **Supabase Cloud — Hybrid** | $35.00 | $40.00 | $85.00 | 1 dedicated G-Pop ($25) + 1 shared Micro/Small/Medium project |

| **Neon — Shared Launch** | $20.86 | $21.85 | $43.17 | 0.25 CU always-on (5–10 clients), 0.5 CU (20 clients) + storage |

| **Neon — Project/Client (all Launch)** | $27.44 | $36.38 | $54.26 | G-Pop always-on ($20.29) + ~$1.79/mo per light client (~60h/mo) |

| **Neon — Hybrid (G-Pop Launch + Free/Client)** | **$20.29** | **$20.29** | **$20.29** | Up to 99 light clients on isolated Neon Free projects (1 GB cap each) |

| **Neon — Hybrid (2 Launch projects)** | $25.32 | $26.31 | $28.29 | G-Pop Launch + 1 shared Launch (scale-to-zero, 160h/mo) |

| **Cloudflare D1 + Workers + R2** *(all 3 setups)* | **$5.00** | **$5.77** | **$9.70** | Same pool; D1 GB overage at 10 (6 GB) & 20 (11 GB) + R2 |

| **Turso Developer + R2** *(no auth)* | $4.99 | $5.01 | $6.69 | 9 GB included, +$0.75/GB overage (3-day PITR) |

| **Turso Scaler + R2** *(14-day PITR, no auth)* | $24.92 | $24.94 | $25.12 | 24 GB included; longer backup window |

| **Appwrite Cloud — Shared / Hybrid / Per-Client** | $25 / $40 / $85 | $25 / $40 / $160 | $25 / $40 / $310 | $25 Pro base + $15/mo per extra project |

| **Self-Hosted Supabase (Hetzner EU)** | ~$13.87 | ~$13.87–$24.77 | ~$24.77–$43.59 | CX33 (8 GB) → CX43 (16 GB) → CX53 (32 GB) + 20% backups + R2 (1.10 USD/EUR est.) |

When any client site outgrows Neon Free’s per-project limits (100 CU-hours/month, 1 GB Postgres, 5 GB egress, or needs 7-day restore history instead of 6 hours), you can upgrade that single project to Launch—adding roughly $1.79–$5/month for that client without altering any other database.

## 5. Recommendation, Ask G-Pop Migration Plan, and New-Client Playbook

**Adopt Neon (Lakebase Postgres) in a Hybrid Project-per-Client setup**, keeping your frontend, API routes, and Claude API secret keys (`ANTHROPIC_API_KEY`) on Vercel. You retain full Postgres compatibility, RLS, zero-pause isolation for up to 100 projects, built-in **Managed Better Auth**, and modeled **$20–$36/month** costs even at 10–20 clients—saving roughly **$78–$160+/month** versus isolated Supabase Pro projects without taking on VPS patching and security duties.

### Short Migration Plan for Ask G-Pop

1. **Provision & configure:** Create a dedicated US-region Neon **Launch** project for Ask G-Pop with autosuspend disabled (to eliminate cold starts), 7-day restore history, and Neon Object Storage (or keep existing R2 buckets).

2. **Move schema & data:** Export your Supabase Postgres schema and data with `pg_dump` and restore into Neon via `psql`. Verify all RLS policies separating parent accounts, child accounts, and AI mentor chat histories.

3. **Migrate auth (parent + child accounts):** Configure Neon **Managed Better Auth** (or self-hosted Better Auth inside Next.js pointing to Neon Postgres). Preserve parent–child linking tables, enforce age-gate and verifiable parental consent records under the amended COPPA Rule, and trigger password-reset emails if password hashes are incompatible.

4. **Move Claude API calls to Vercel routes:** Shift Supabase Edge Functions calling the Claude API into Next.js App Router API routes / Server Actions on Vercel using Vercel environment variables for `ANTHROPIC_API_KEY`, adding rate limiting and retention pruning.

5. **Dual-run, test, and cut over:** Test sign-up, parent consent, chat persistence, and restore workflows on a Neon preview branch (10 branches included). Swap `DATABASE_URL` on Vercel, monitor logs for 7 days, archive a final Supabase `pg_dump`, and pause or delete the legacy Supabase project.

### New-Client Setup Playbook Going Forward

1. **One Neon project per client:** Start lightweight business/nonprofit sites on **Neon Free** (zero pause, 100 CU-hrs, 1 GB DB, 5 GB egress). Place production apps needing 7-day restore history or handling child/sensitive data directly on **Launch**.

2. **Clean ownership boundaries:** Provision client-owned orgs (or isolated projects) so exiting or scaling clients can assume billing directly without untangling shared schemas.

3. **Standardize a starter template:** Maintain one Drizzle/Prisma + Better Auth + Next.js/Astro repo targeting `DATABASE_URL`, with Vercel executing Claude API calls, optional Cloudflare R2 for large media, and automated CI migrations.

4. **When to deviate:** Use **Cloudflare D1 + R2** for simple SQLite-friendly micro-apps where $5/month flat outweighs Postgres ergonomics; consider **self-hosted Supabase on Hetzner EU** only if you are comfortable managing Linux/Docker operations and need EU residency on one server.

## 6. Unconfirmed Items to Verify Before Committing

Confirm the following gaps directly with each vendor before committing to a migration:

- **MCP server availability for Claude Code:** Official December 2026 MCP server feature parity (project creation, migrations, log inspection) across Neon, Supabase, Cloudflare, Turso, Appwrite, and others could not be verified from available sources.

- **Nonprofit & startup credits:** No verified nonprofit credit programs were confirmed for Supabase, Neon, Cloudflare, Turso, Appwrite, Firebase, Nhost, Xata, Railway, or Fly.io (only Convex’s startup program and Google Cloud’s $300 new-account trial were confirmed).

- **PocketBase & vendor policy conflicts:** Hosted PocketBase pricing was not covered in reviewed sources; confirm directly whether **Appwrite Free** pauses after 1 week idle, **Nhost** Starter pausing and multi-project pricing, **Supabase Pro** Edge Function included quota (third-party guides cite 1M vs. 2M invocations), and **Railway Free** post-trial credit ($1 vs. $5).

- **Neon Managed Better Auth parent–child flows:** Test that Neon’s Managed Better Auth supports your exact parent-managed child account model and COPPA deletion/consent workflows without needing a custom auth wrapper.

## Sources (from Gemini)

1. [neon.com Neon Pricing: 100 Free Projects and Monthly Backend Cost Examples](https://neon.com/pricing)
2. [encore.dev Neon Serverless Postgres: Setup, Pricing and Branching - Encore.dev](https://encore.dev/articles/neon-serverless-postgres)
3. [supabase.com Pricing & Fees - Supabase](https://supabase.com/pricing)
4. [developers.cloudflare.com Pricing - Workers - Cloudflare Developer Docs](https://developers.cloudflare.com/workers/platform/pricing/)
5. [developers.cloudflare.com Pricing · Cloudflare D1 docs](https://developers.cloudflare.com/d1/platform/pricing/)
6. [federalregister.gov Children's Online Privacy Protection Rule - Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)
7. [lw.com FTC Publishes Updates to COPPA Rule - Latham & Watkins LLP](https://www.lw.com/en/insights/ftc-publishes-updates-to-coppa-rule)
8. [hunton.com COPPA Rule Amendment Compliance Deadline Approaches](https://www.hunton.com/privacy-and-cybersecurity-law-blog/coppa-rule-amendment-compliance-deadline-approaches)
9. [ftc.gov 16 CFR Part 312: COPPA - Final Rule Amendments](https://www.ftc.gov/legal-library/browse/federal-register-notices/16-cfr-part-312-coppa-final-rule-amendments)
10. [betterstack.com Hetzner Cloud Review 2026: Benchmarks, Pricing, and the Real](https://betterstack.com/community/guides/web-servers/hetzner-cloud-review/)
11. [vpsdex.com Hetzner Cloud Pricing 2026 | CX22, CX23 & IPv4 Costs - VPSDEX](https://vpsdex.com/en/activity/hetzner-cloud-pricing-2026/)
12. [northflank.com Hetzner cloud server price increases in 2026 - Northflank](https://northflank.com/blog/hetzner-cloud-server-price-increases)
13. [fastero.com Supabase Free Tier: Every Limit in Numbers, the 7-Day Pause, and](https://fastero.com/blog/supabase-free-tier)
14. [justinmckelvey.com Neon Pricing 2026: Free Limits, Launch $0.106/CU-hr, Real Bills](https://justinmckelvey.com/blog/neon-pricing)
15. [makerkit.dev Supabase Pricing in 2026: What You'll Actually Pay (with Calculator)](https://makerkit.dev/blog/saas/supabase-pricing)
16. [makerkit.dev Neon Pricing Calculator (2026) — Estimate Your Monthly Bill](https://makerkit.dev/pricing-calculator/neon)
17. [jetadmin.io Neon Pricing 2026: Plans, Costs & Limits - Jet Admin](https://www.jetadmin.io/blog/neon-pricing/)
18. [prisma.io Prisma Postgres vs Neon Pricing 2026: Tables + Worked Examples](https://www.prisma.io/blog/prisma-postgres-vs-neon-pricing-2026)
19. [activepieces.com Cloudflare Workers Pricing 2026: Free vs Paid Plans - Activepieces](https://www.activepieces.com/blog/cloudflare-workers-pricing-2026-free-vs-paid-plans)
20. [developers.cloudflare.com R2 pricing - Cloudflare Developer Docs](https://developers.cloudflare.com/r2/pricing/)
21. [developers.cloudflare.com Limits · Cloudflare D1 docs](https://developers.cloudflare.com/d1/platform/limits/)
22. [turso.tech Turso Database Pricing](https://turso.tech/pricing)
23. [turso.tech Turso - Millions of Databases. One Architecture.](https://turso.tech/)
24. [supascale.app Self-Hosted Supabase Pricing: What It Actually Costs in 2026](https://www.supascale.app/blog/self-hosted-supabase-pricing-what-it-actually-costs)
25. [getdeploying.com Hetzner vs Supabase: Pricing & Pros (2026) - GetDeploying](https://getdeploying.com/hetzner-vs-supabase)
26. [learnwithhasan.com Hetzner Cloud VPS Review — Pricing, Port 25 & Trust Score](https://learnwithhasan.com/vps-providers/hetzner/)
27. [appwrite.io Pricing - Appwrite](https://appwrite.io/pricing)
28. [reddit.com Free plan will be limited to two projects per organization : r/appwrite](https://www.reddit.com/r/appwrite/comments/1m76awm/free_plan_will_be_limited_to_two_projects_per/)
29. [indieappstack.com Appwrite Pricing 2026: Free Tier, Pro $25/mo - IndieAppStack](https://indieappstack.com/tools/appwrite)
30. [railway.com Pricing | Railway](https://railway.com/pricing)
31. [granite.so Railway Pricing 2026: What Web + Worker + Postgres Costs - Granite](https://granite.so/blog/railway-pricing-2026-what-web-worker-postgres-costs)
32. [docs.railway.com Pricing Plans | Railway Docs](https://docs.railway.com/pricing/plans)
33. [magora-systems.com Firebase Pricing 2026: Spark vs Blaze Plan Costs - Magora Systems](https://magora-systems.com/firebase-pricing/)
34. [firebase.google.com Firebase Pricing - Google](https://firebase.google.com/pricing)
35. [justinmckelvey.com Firebase Pricing 2026: Spark vs Blaze, With Real Monthly Bills](https://justinmckelvey.com/blog/firebase-pricing)
36. [gappsy.com Nhost Pricing 2026: Free Plan, Paid from $25/mo - Gappsy](https://www.gappsy.com/tools/nhost/pricing/)
37. [srvrlss.io Xata - Features, Pricing & Alternatives - srvrlss.io](https://www.srvrlss.io/provider/xata/)
38. [airbyte.com ConvexDB Pricing Explained: Plans, Tiers & Costs - Airbyte](https://airbyte.com/learn/convexdb-pricing)
39. [hoststack.dev Fly.io Managed Postgres Pricing (Sep 2026): Every Plan - HostStack](https://hoststack.dev/blog/fly-managed-postgres-pricing-2026)
40. [tanstackship.com Cloudflare D1 Free Tier Limits (2026): Workers, Rows, Storage](https://tanstackship.com/blog/d1-pricing)
41. [nayankyada.com Cloudflare R2 Pricing 2026: Free Tier Limits, Egress Costs & When](https://nayankyada.com/blog/cloudflare-r2-pricing-2026-free-tier-limits-egress-costs-when-to-upgrade)
42. [turso.tech Databases will be free - Turso](https://turso.tech/blog/databases-will-be-free)
43. [gartsolutions.com Appwrite vs Supabase (2027): Full BaaS Comparison | Gart Solutions](https://gartsolutions.com/appwrite-vs-supabase/)
44. [appwrite.io Appwrite's new pricing goes into effect](https://appwrite.io/changelog/entry/2025-09-01)
45. [supertokens.com Firebase Auth Pricing (2026): Free Tier, SMS Costs and Worked](https://supertokens.com/blog/firebase-pricing)
46. [californiascreditunions.org FTC Finalizes Children's Monetization Privacy Data Rule Changes](https://www.californiascreditunions.org/compliance-corner/ftc-finalizes-childrens-monetization-privacy-data-rule-changes/)
47. [firebase.google.com Firebase pricing plans - Google](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)
48. [designrevision.com Supabase Pricing 2026: Free Tier Limits & Real Costs](https://designrevision.com/blog/supabase-pricing)
49. [rafftechnologies.com Supabase Pricing 2026: Free Tier, Pro Plan vs Raff](https://rafftechnologies.com/learn/compare/supabase-alternative)
50. [youtube.com Appwrite Just KILLED Their Free Plan - Here's What to Do - YouTube](https://www.youtube.com/watch)
51. [convex.dev Pricing FAQ - Convex](https://www.convex.dev/pricing/faq)
52. [xata.io The economics of a Postgres free tier - Xata.io](https://xata.io/blog/postgres-free-tier)
53. [xata.io Xata – the branch native Postgres platform](https://xata.io/)
54. [appwrite.io Announcing Appwrite's new pricing plans](https://appwrite.io/changelog/entry/2025-08-08)
55. [checkthat.ai Appwrite Pricing 2026: Total Cost & Competitors - Appwrite](https://checkthat.ai/brands/appwrite/pricing)
56. [appwrite.io I want to know about the new pricing plan of appwrite - Threads](https://appwrite.io/threads/1405530781773861079)
57. [appwrite.io Pro - Docs - Appwrite](https://appwrite.io/docs/advanced/billing/pro)
58. [outplane.com Railway Pricing in 2026: Free, Hobby and Pro Explained | Out Plane](https://outplane.com/blog/railway-pricing)
59. [lizard.build Railway pricing 2026: plans, usage rates and real bills · Lizard](https://lizard.build/blog/railway-pricing)
60. [modelence.com Railway pricing in 2026: plans, usage and what an app costs](https://modelence.com/compare/railway-pricing)
61. [aistackguides.com Fly.io Pricing (2026-2027): Machine Cost per Month | AI Stack Guides](https://aistackguides.com/blog/fly-io-pricing-2026)
62. [capterra.com Firebase Pricing 2026 - Capterra](https://www.capterra.com/p/160941/Firebase/pricing/)
63. [outmano.com Aiven vs Nhost: Pricing, Plans & Free Tiers (2026) | Outmano](https://outmano.com/compare/aiven-vs-nhost)
64. [outmano.com Nhost Pricing 2026: Free Plan, Paid From $25/mo | Outmano](https://outmano.com/tools/nhost/pricing)
65. [nhost.io Nhost: Postgres Backend to Build, Deploy & Scale](https://nhost.io/)
66. [costgoat.com Hetzner Cloud VPS Pricing Calculator (Dec 2026) - CostGoat](https://costgoat.com/pricing/hetzner)
67. [hetzner.com Cheap cloud-hosting – low vps prices for developers - Hetzner](https://www.hetzner.com/cloud/cost-optimized/)
68. [tva.sg Hetzner Cloud in Late 2026: Plans and Prices for Self-Hosting n8n](https://www.tva.sg/insights/hetzner-cloud-plans-prices-self-hosting-2026)
69. [ashurstperkinscoie.com FTC (Finally) Publishes Amended COPPA Rule - Ashurst Perkins Coie](https://www.ashurstperkinscoie.com/en/insights/ftc-finally-publishes-amended-coppa-rule-compliance-deadlines-set/)
70. [k12dive.com New COPPA Rule to take effect in June - K-12 Dive](https://www.k12dive.com/news/new-coppa-rule-effective-date-2025-ftc/746406/)
