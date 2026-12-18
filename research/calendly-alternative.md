# Research: a better-looking alternative to Calendly

Open. Saved Dec 17 2026. Run the prompt below in a Claude chat with Research
on. Next: pick the tool and plan the swap on the website.

## Deep research prompt

"I run The Web3 Family, a small studio that builds websites, apps and content for small businesses and nonprofits. I use Calendly for intro calls and client meetings, embedded as a popup on my website (theweb3family.com) and shared as links. It works, but it looks dated and clashes with my brand. I want a scheduling tool that looks modern and fully on-brand, without losing what makes Calendly reliable. Research the current options (as of December 2026) and give me a clear recommendation.
1. Why people use Calendly: list the features that make it the default (Google Calendar sync and conflict checks, time zones, buffers, round-robin, reminders, Zoom/Meet links, intake questions, payments, embeds, integrations). Mark which ones I truly need as a solo studio owner who books intro calls and client check-ins.
2. Compare at least 8 alternatives, such as Cal.com, SavvyCal, TidyCal, Zcal, Google Calendar appointment schedules, Reclaim, Motion, YouCanBookMe, Acuity and Notion Calendar. For each: price per month, how much the booking page and embed can be styled (fonts, colors, custom CSS, removing their branding, custom domain), Google Calendar sync quality, embed options for a Next.js or Vercel site, an API or webhooks (so bookings can land in Supabase and PostHog), and any weak spots.
3. Show the booking-page design of the top 3, with links to live examples or screenshots.
4. Look at building my own: a custom booking page on my site using the Cal.com open-source API or Google Calendar's API. Estimate effort, cost and what could break.
5. Recommend one, with a short migration plan: what to set up, how to swap the embed on my site, and how to keep existing links working.
Give a comparison table first, then the details. Cite sources and flag anything you could not confirm."

## Notes for the swap

- theweb3family.com is an Astro site on Vercel. The prompt says Next.js, so
  read embed advice with Astro in mind.
- Every booking button reads its link from `callLink` in `src/site.ts`,
  plus the hand-written links in `CallButton.astro`, `about.astro` and
  `contact.astro`. Calendly's popup files load in `Base.astro`. A swap
  touches those spots and keeps the PostHog `book_call` tags.
