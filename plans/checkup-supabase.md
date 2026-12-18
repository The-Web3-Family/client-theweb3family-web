# Website checkup: save report results in Supabase

Open. Saved Dec 17 2026. Builds on the free Google checkup (PR #55).

## The idea

Store the checkup report results in Supabase. Each check runs on its own and
saves its own result, and the report page shows whatever has landed so far.
PostHog keeps tracking clicks; Supabase holds the results.

## Suggestions from the Dec 17 review

1. **One store.** Let Supabase also hold the saved reports and the daily
   limits, so Upstash leaves the setup and there is one account and one set
   of keys in Vercel.
2. **PageSpeed is a new check.** The current checkup has none (the brief
   left Lighthouse out of version 1). Google's PageSpeed service is free.
3. **Results as they arrive.** One function starts every check, each check
   writes its own row as it finishes, and the report page checks back every
   few seconds and fills in each section.
4. **Privacy first.** A lasting prospects table changes the Privacy page
   promise (answers kept 7 days). Decide how long to keep prospects and
   update that page in the same change.
5. **Locked down.** The Supabase service key stays on the server, row-level
   security is on, and a visitor reaches only their own report through a
   random report code.
6. **Scoring versions.** Each report records the scoring version that
   graded it, and a changelog table explains each version.
7. **A separate project** for The Web3 Family, apart from Ask G-Pop's.
8. **Order:** settle PR #55 and the Supabase alternative research first.
