# Research: a cheaper alternative to Supabase

Open. Saved Dec 17 2026. Run the prompt below in a Claude chat with Research
on. Next: pick the stack and plan the move.

## Deep research prompt

"I run The Web3 Family, a small studio that builds websites and apps for small businesses and nonprofits. Most client sites run on Next.js or Astro on Vercel. I use Supabase (Postgres database, auth, storage, edge functions) for apps, like Ask G-Pop, a kid-safe AI chat app where kids type to an AI mentor. Supabase Free pauses projects after 1 week with no activity, and Pro is $25 a month plus about $10 a month per extra project. With many clients, that adds up fast, and I want to keep each client's data separate. Research the current options (as of December 2026) and give me a clear recommendation.
1. What I need: Postgres or similar, user sign-up and login (including parent and child accounts), file storage, server functions that call the Claude API with a secret key, row-level security, backups, and an MCP server or API so Claude Code can manage it. Mark which are must-haves.
2. Compare at least 8 alternatives, such as Neon, Turso, Cloudflare D1 plus Workers, PocketBase, Appwrite, Convex, Firebase, Nhost, Xata, Railway or Fly.io Postgres, and self-hosted Supabase on a cheap VPS. For each: price for 1 client app and for 10 client apps, whether free projects sleep or pause, auth and storage included or not, how hard it is to move off Supabase, kid-data (COPPA) fit, and weak spots.
3. Check for nonprofit discounts or credits on each (and on Supabase itself), and startup programs I could use.
4. Model 3 setups: one shared database with a schema per client, one project per client, and a hybrid. Show monthly cost at 5, 10 and 20 clients.
5. Recommend one, with a short migration plan for Ask G-Pop and how to set up new clients going forward.
Give a comparison table first, then the details. Cite sources and flag anything you could not confirm."

## Note

The website checkup's saved results (`plans/checkup-supabase.md`) depend
on this choice, so settle this research before building that.
