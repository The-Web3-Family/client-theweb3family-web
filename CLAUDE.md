# CLAUDE.md

Project instructions for theweb3family.com. Read this fully before changing anything. These are rules, not suggestions. If a request conflicts with something here, say so and ask before proceeding.

---

## 1. The project

A marketing site for **The Web3 Family**, operated by **Christopher Clarke** in Inglewood, California. Built to grow past one page, on purpose.

The business: Christopher works with people who started a nonprofit after a full career in something else. A standing call turns into something finished every Friday: a page, a sheet, a video, whatever that week's work calls for. Three month-to-month tiers, no contract: $500 a month for text and call access, $1,500 for a weekly reserved hour, $3,000 for two. See section 5, item 7, for the pricing-card build that replaced the old single flat-fee figure.

The homepage has exactly one job: get the right visitor to book a 15 minute call. Every change should make that easier, clearer, or more legible. Every other page carries the same design system and the same restraint, even once there are more of them.

**Hosting:** Vercel, deploying automatically from this repo's main branch. Vercel runs `npm run build` and serves `dist`.
**Files:** built with Astro (moved from Eleventy in Nov 2026 on Christopher's direct request, as a straight rebuild: same pages, same words, same look). `src/pages/` holds every page; `src/layouts/Base.astro` is the one header, footer, and `<head>` every page uses; `src/components/CallButton.astro` is the one booking button; `src/styles.css` is the one design system every page shares; `public/` holds images and other files served as they are. See section 9.

---

## 2. Who reads this page

This is the most important section, because it invalidates most default web design instincts.

**A founder aged roughly 60 to 90.** Usually a man. He spent thirty or forty years building a career somewhere else, in trades, ministry, education, law enforcement, corporate work, the military, or medicine. He recently started a grassroots nonprofit. He is retired or semi retired with stable income. The organization is pre launch to about three years old, often with no paid staff.

He is not a beginner at anything except the internet.

**He reads on a phone**, top to bottom, in order, without skipping ahead. He will not scan for the price, so anything buried reads as hidden.

**He decides alone.** No board vote, no procurement, no RFP.

**His currency is time.** Money arrives reliably. Years do not.

**What he is not:** stupid, fragile, or a charity case. He built more in his life than most people who will condescend to him about technology. The page fails the moment it treats him as behind rather than new.

---

## 3. Design direction

The page should feel like a well made letter from a competent person. Editorial and printed, not startup. Someone who makes things for a living made this page, and it should show, quietly.

**Do:**
- Generous whitespace. Let sections breathe. Crowding reads as cheap.
- Real size contrast between headline and body. A headline should feel like a headline.
- Left aligned text everywhere. Centered body copy is harder to track for aging eyes.
- Thin horizontal rules between sections. Structure by division, not by boxes everywhere.
- Warm paper background with near black text. It should feel like good stock, not a screen.
- One accent color, used rarely. When orange appears, it means act.
- Vertical rhythm that repeats. Consistent spacing above and below every section.
- Public Sans for headings and body, IBM Plex Mono for prices and numbers. See the typography note at the end of this file.
- The portrait is the only photograph on the page. It carries all the human weight.

**Do not:**
- Gradients, glassmorphism, blurred backgrounds, or heavy drop shadows.
- Icon sets. Checkmarks and numbers only.
- Stock photography of any kind. It destroys trust with this reader faster than bad copy.
- Animation on scroll, parallax, or anything that moves while reading.
- Cards inside cards, or boxes around everything.
- Dark mode. The warm background is the brand.
- Full width text. Cap line length around 62 characters.

The test: would this look out of place printed and handed to someone? If yes, reconsider.

---

## 4. Voice and copy rules

The plain spoken voice is the positioning. Do not punch it up, polish it, or make it more compelling. Every adjective added drifts it toward agency speak, which is the failure this site was rebuilt to escape.

**Never use:**
- The word "Web3" in a headline or above the fold. It reads as crypto to this reader. It stays in the logo, the company name, and the FAQ answer.
- Jargon: fractional CTO, tech debt, full stack, optimization, conversion, funnel, scale, leverage as a verb, synergy, solutions, seamless, robust, cutting edge, digital transformation, impact assets.
- Age labels: second act, senior, older, silver, boomer, retiree. He should recognize himself, never be labeled.
- Negative framing about his current setup: your site is broken, stop leaking donations, outdated, you are losing money. Any tension belongs on the internet as the problem, never on him.
- Agency comparisons: unlike traditional agencies, without six month delays, agency prices. He was never going to hire an agency.
- Compliance and procurement language: micro purchase threshold, 2 CFR 200, single signature authority, board approval, RFP. He has no board.
- Bypass, workaround, or get around anything.
- Em dashes. Use periods, commas, or colons.
- Pressure tactics: countdown timers, false scarcity, limited spots, book now before.

**Always:**
- Short sentences. Plain words. One idea per sentence.
- Specifics over cleverness. Clear beats memorable.
- Active voice. A button says exactly what happens when it is tapped.
- First person plural ("we", "us", "our") as the default, on Christopher's direct request (Dec 2, 2026: "we for everything, since it's not me anymore"): The Web3 Family is a team now. This replaces the old first-person-singular rule (Christopher is one person, not a team), which had already loosened line by line before this. Lines that are Christopher himself stay in "I": the About page's personal story ("Why I do this") and work history, "Where to find me," and every line that names him ("Hi, I'm Christopher..."). His dated Family Newsletter letters (Oct 9 YouTube, Oct 23 Impact) also stay in "I" until he decides otherwise.
- Respect his experience where it is natural. "You spent a career building something."
- Sentence case for buttons and labels.

**The read aloud test:** before any copy change ships, read it aloud imagining an 87 year old hearing it. If a word makes him pause, replace it. If a sentence needs a second read, split it.

---

## 5. Page structure

The order is the argument. Do not reorder blocks without asking.

1. Header. Logo, plus a nav, added on Christopher's direct request (previously logo-only, "nothing to click but the phone number and the one call to action"; that blanket rule is retired, but adding new items to the menu or new nav elsewhere still needs a separate explicit conversation first, same as any other structural change). No social links. The logo links to `/` (a no-op there, a way home from every other page); on subpages (case studies, articles) the header logo and the breadcrumb's first crumb both link to `/`. The nav holds four links, Christopher's own list: Portfolio (links to `/case-studies/`; the visible label changed from "Case studies" to "Portfolio" on a direct Vercel toolbar comment targeting the desktop nav link, applied to both the desktop and mobile copies for consistency), articles, contact, and book a meeting (the popup), the last one styled as a real button (`.nav-cta`) rather than a plain link, on direct request. Below 760px it's a `<details>`/`<summary>` hamburger disclosure, the same zero-JS pattern the case study pages used for their weekly log; at 760px and up it's a second, plain `<nav class="nav-inline">` carrying the same four links, always visible, no toggle, added on direct request ("can we have a better menu on desktop?"). Both markups exist in `Base.astro` at once, one hidden by CSS depending on viewport width, rather than trying to force the closed `<details>`'s content to stay visible above the breakpoint: that was tried first and silently broke, since Chromium keeps an internal collapsed-layout state for a closed `<details>` regardless of a CSS `display` override, and the nav rendered at zero width and overflowed off-screen. Neither nav adds client-side JavaScript.
2. Portrait, name, and city. Before any claim. For this reader a real photo of a real person is the largest trust signal on the page. **The hero's city line reads "Los Angeles, California"** as of a direct Vercel toolbar comment on that specific span (Nov 2026); it had read "Inglewood, California" since the site's founding (section 1, section 2). The comment targeted only the hero span, not an "apply everywhere" note, so every other mention of "Inglewood, California" on the site (the footer, `/about/`, `/contact/`'s `.contact-place` line, `the article page`'s author note, and the homepage Organization schema `description`) is untouched and still says Inglewood. If Christopher wants the business's stated city changed everywhere, that needs its own explicit request naming those other spots; don't assume this one comment covers them.
3. Hero. A one-line headline, one line naming who he works with and what happens every Friday, and the booking button as the one dominant action, with the phone number beside it as a small secondary link. The price and the hours-per-week figure used to sit in the hero too; both were removed from here on direct request (a September 2026 build instruction) since naming the hours invites the reader to price the time instead of the result, and the price now appears lower on the page (see item 7 below). The subhead changed on direct request, via a Vercel toolbar comment, from "I just make sure that every Friday you see the mission moving forward." to "Every Friday, an email of what's been done, in your team's inbox.", then "inbox" → "inboxes" on a further direct request. The cadence/cancellation note under the button went through a few rounds after that ("Try it out today. Month to month, Cancel anytime." trimmed to just "Try it out today." on direct request), then was removed from the hero entirely on a later Vercel toolbar comment ("Remove," selected directly on that line). The headline and subhead themselves were also replaced on that same round of direct toolbar comments: the headline from "Research and development for nonprofits." (see the locked-copy note below) to "Helping your organization deliver impact.", and the subhead from "Every Friday, an email of what's been done, in your team's inboxes." to "Every Friday, work in your inbox." The case-study pages' `.risk-reversal` line (section 10) still carries the fuller "Try it out today. Month to month. Everything built is yours." version; that one wasn't touched by this round, since the comment that removed the hero's reassurance line selected the hero element specifically, not that one. **The headline changed a third time**, again via a direct Vercel toolbar comment on the H1 (Nov 2026): "Helping your organization deliver impact." → "Helping your organization drive impact." See the locked-copy note below.
4. Nonprofits we're working with. Three real, named clients, linking to their own page under `/case-studies/`. See section 8. Headed "Nonprofits we're working with." on the homepage specifically: first "change to: Nonprofits we work with. Change it across all pages" via a direct Vercel toolbar comment, through "Clients like you," "Clients," "The work so far," and "Some of my clients" on the way there, each itself a direct request; then, in the very next round, a separate comment on the same heading asked "change to: Nonprofits we're working with", which shipped as given. **A further direct Vercel toolbar comment (Nov 2026) changed it again, on the homepage band heading specifically: "Nonprofits we're working with." → "Nonprofits we've worked with" (no trailing period, past tense).** That comment's DOM target was the homepage `<h2>` only, with no "apply to all pages" note the way the first round's comment had; the case-studies index page's own `<h1>` and the footer's client-links label both still read "Nonprofits we're working with." as a result. These three now say two different things; flag this to Christopher and get an explicit call before syncing them, rather than assuming the homepage wording should spread on its own. A parallel, near-simultaneous comment on the case-studies index page's own h1 carried a typo ("Nonprofit's we're working with", a stray apostrophe), corrected to match the grammatically clean version from the homepage comment, since both clearly meant the same phrase. "Change it across all pages" (the first round) reached the one other place this exact phrase appeared: the footer's own client-links label (item 9 below). **The case-studies index page's own heading is now the same text, not a different one.** It used to keep its own, differently-worded "The work so far" heading on purpose, since "Nonprofits we work with" hadn't been asked for there; a later, separate, direct request retired "The work so far" (and its subhead, "Three people who had the idea. Here is what got made.", removed outright) in favor of this same phrase, so the two pages' headings are now intentionally identical. See section 10's case-studies bullet. This "we" is the same kind of direct, line-specific exception to the first-person-singular rule as the FAQ's "Web3" answer (section 4); it doesn't license swapping "I" for "we" anywhere else. No separate intro line under the heading anymore ("People like you." was added then removed in the same round, on direct request, once the heading itself absorbed the sentiment). **Now the first thing after the hero**, right above the problem section. This moved twice in two rounds: a September 2026 build instruction ("Homepage order and iPhone") first moved it from after "What Christopher does" to right after the problem, citing its own analytics (49% average scroll depth, only 4 of 52 visitors reaching the case studies in their old position) and the reasoning that the problem section's "that is me" recognition should land right before the cards, not above them. A Vercel toolbar comment on this same heading, predating that build instruction by timestamp but left unresolved through it, asked to "hoist this up above the 'your problem' section"; confirmed directly that the cards should go all the way to the top, above the problem too, superseding the build instruction's placement. **None of the three cards name a person anymore.** Love Aid Foundation's card dropped its founder's name first, for the privacy reason in section 8. A later, separate, unrelated request ("frankly... remove the names on each case study card") dropped Howard Eley's and Anthony Taylor's names too, for design consistency rather than any privacy concern; all three cards' `.eyebrow-person` now holds only the organization name, no `person-name` span. This is scoped to the teaser cards specifically (both this homepage section and the case-studies index page's own cards, which share this markup): the three full case-study detail pages still open with the real person's name in their own `.eyebrow-person` (Howard Eley, Anthony Taylor; Love Aid Foundation's stays org-only per its own permanent rule), since "card" didn't reach those full pages and nothing else asked for it to. Each card's external-site link went through six rounds, four of them in the top-right corner. First, `.card-site` moved to the card's top-right, `position:absolute` against `.card`'s padding edge, on direct request ("the link to the website should be on the top right of each card, a little smaller too"); its font-weight dropped (600→500) for that "smaller" ask. A follow-up comment called the result "ugly" and asked to drop the ↗ icon, shrink it further, add spacing, and "wrap it around a sort of accent color"; it became a small rust-bordered pill, no icon. Both times the text size held at the section 7 floor (18px, which explicitly covers captions too) instead of shrinking past it, since neither comment carried the kind of explicit, size-specific confirmation the one other below-floor exception on this site (the case-study `.risk-reversal` line) got. A third, precisely specified request ("wrap in a div, call it card-site, remove the class on the a tag, forest color, 16px, underline only on hover") replaced the pill: the markup is now `<div class="card-site"><a href="...">loveaid.foundation</a></div>`, the class moved off the `<a>` entirely, and the link reads forest, 16px, underlined on hover only. This time both exceptions (16px, below the section 7 floor; underline-on-hover-only, against the sitewide underlined-by-default rule) were kept, since this request gave exact values rather than a general "smaller"/"nicer" ask; both are scoped to this one corner link, not a change to either standing rule. A fourth round brought the ↗ icon back, this time as a sibling of the `<a>` inside the div rather than nested in it ("the link icon on the div... to the right of the a tag"), added `padding-right:4px` to the div, and gave the icon a hover-triggered nudge in the direction it already points (`transform:translate(2px,-2px)` on `.card .card-site:hover .link-out-icon`). That hover motion is the same category as `.card`'s own existing hover lift below (interactive, cursor-triggered, covered by the sitewide `prefers-reduced-motion` rule), not the autoplay/scroll kind of movement section 3's no-animation rule is actually about, so it didn't need the same explicit exception-and-flag treatment as `.vision-shine` in item 5. A fifth round moved it again, from the top-right corner to the bottom-right, on direct feedback that it "looks better" there, "and you might not have to do position absolute and still be able to get it there." It doesn't: `.card .card-site` dropped `position:absolute;top:0;right:0` for `align-self:flex-end;margin-top:auto`, the same flex-column mechanism `.card-btn` already used to pin itself to the bottom-right (see section 10's card-btn note for how the two now share that space); landing right above the button was a side effect of `.card-site` coming first in the DOM and claiming the column's leftover space before `.card-btn` gets a turn. `position:relative;z-index:2` stayed, since that part was never about where it sits, only about staying clickable above `.card-btn`'s stretched overlay (`position:absolute;inset:0`, which only works on a positioned element). A sixth round moved it once more, below the button rather than above it: in the DOM, `.card-btn` now comes first and `.card-site` second, and the `margin-top:auto` that claims the column's leftover space moved with the ordering, from `.card-site` back onto `.card-btn` (which is now first in line for it), with `.card-site` picking up a plain `margin-top:var(--space-2)` (8px) gap instead. Same mechanism as the fifth round, just the two elements swapped which one claims the flexible space. The same comment also dropped the trailing period from the button's visible text, "Click for more details." → "Click for more details"; its `aria-label`s were never punctuated in the first place, so they're unchanged. **Fixing the original repositioning also caught a real bug**: that first round's `position:absolute` was written on the bare `.card-site` class, which is also the class on the three case-study detail pages' own "See [client] live at [domain]" paragraph link (see section 10); with no positioned ancestor nearby on those pages, that link would have been yanked out of the prose and pinned to the page's own top-right corner instead of the card's. Every round of this, including the move off `position:absolute`, keeps the positioning and badge-specific styling scoped to `.card .card-site`; the base `.card-site` rule (still the class on the detail pages' `<a>`) only sets the shared link styling those other links use. The case-studies index page's cards share this same CSS and markup pattern, so they picked up every round of this automatically.
**The problem and We work together sections are gone.** Both used to sit here (item 5: "The problem, in his words," eyebrow "The problem for nonprofit owners.", three short lines ending in the word "vision" animated with a rainbow gloss sheen; item 6: "We work together," four bold lead-ins in Christopher's own voice). Both were removed in one round on a direct Vercel toolbar comment selecting both sections at once ("Remove these two sections"). The word-gloss animation (`.vision-shine`/`@keyframes vision-sheen` in `src/styles.css`) was itself a twice-confirmed, named exception to section 3's no-animation rule; since the section carrying it is gone, the CSS was removed outright rather than left orphaned, the same hygiene the repo already applies to other now-unused classes (`.steps`/`.step-num`, removed a round earlier when this same "We work together" section replaced an older numbered layout, is the precedent). If either section's reasoning (the recognition beat before the cards, the plain-voice walkthrough of the weekly process) is wanted back, that's a fresh, explicit, from-scratch build, not a revert: don't restore the old copy or the animation without a new direct request naming them.

5. The price, plainly, and now three cards instead of one figure. Originally a single `$3,000`/`a month` flat figure (locked copy at the time), right after the case studies and FAQ, right before a separate "Last action" booking section; a Vercel toolbar comment moved both price and that booking section above the FAQ, so the FAQ became the last content section before the footer. A build instruction ("Price band: weekly slot, one CTA, a conversation for every budget") then retired the standalone booking section entirely and folded its CTA into this section instead, on the reasoning that every budget conversation starts with the same booking call, so the call belongs where the price is. That single-figure design went through a few more copy rounds (a supporting line trimmed down, a "sort of disclaimer" line added about tight budgets, two unused paragraphs — `.price-explain`, `.price-cta-note` — removed outright) before Christopher supplied a finished three-tier pricing-card design directly (an uploaded HTML/CSS preview) and asked for it to replace the single figure, "whatever you gotta do." The business itself changed with it: three month-to-month tiers instead of one flat rate, see section 1. Each card (`.price-card` in `src/styles.css`) is named, priced, and described exactly as supplied: "Family Package" ($500/month, "Text and call anytime"), "Family Package with Extra Support" ($1,500/month, "Text, call, and meet every week," marked "Most popular" and visually raised on desktop), and "Family Package with Extra Extra Support" ($3,000/month, "Text, call, and meet twice a week"); all three list the same three bullets (websites/donation pages/decks/brand books/videos, a finished piece every Friday, everything saved to your own Google Drive), also exactly as supplied. What changed in translation from the supplied preview to this codebase: sharp 3px corners and flat offset shadows on hover, not the preview's rounded corners and blurred drop shadows, to match the sitewide no-heavy-shadow rule (section 3); cream card fill with a hair border and 4px orange top accent, the same card grammar as the "Nonprofits we're working with" cards above, not the preview's plain white; all text at 18px or larger, not the preview's 16px body/13px fine print, per the section 7 floor; every card's button text reads "Schedule a call with me," pulled from the same naming-consistency rule as every other button on the site, not the preview's "Book a Consultation"; and the weekday-tile motif (M T W T F, Friday lit orange, echoing the same motif on `og-share-v2.jpg`) first shipped static; a later direct request (Oct 27 2026, "my website didn't take in my cool requests with the outline and squiggly") restored the designed motion as a named, confirmed exception to section 3, scoped to these aria-hidden tiles: Family Package shows Monday to Thursday as dashed outlines, Extra Support draws one orange Z squiggle across one weekday at a time, Extra Extra Support draws two at once, each squiggle draws in, holds about 2 seconds, and erases backwards, hovering a card pauses it, `prefers-reduced-motion` turns it off, and the whole card is clickable through the CTA's stretched `::after`. **The section originally also carried one shared phone/email contact block below the three cards** (`.price-cta`, the `button()` macro with `showPhone=false`); a direct Vercel toolbar comment ("remove this," selected on that block's button span) asked for it to go, since each card already has its own "Schedule a call with me" button and a fourth one right underneath read as redundant. Removed outright, markup and the now-unused `.price-cta`/`.price-cta .call-alt` CSS both. `id="booking"` stayed on this section through both redesigns, so any `/#booking` link still lands on a working target. **`.ink` (solid forest), unchanged**, now home to cream cards instead of a cream figure on dark ground. The section heading went through one more direct round after the cards shipped: it opened with an eyebrow, "The price," an h2, "Every plan ships on Friday.", and an intro line, "The difference is your time with me."; all three direct requests in one message removed the eyebrow and the intro line outright and changed the h2 to "Available Packages" (title case as given, matching the same inconsistent capitalization "Have Questions?" already uses elsewhere on the page rather than the sitewide sentence-case default). `.price-intro` and `.ink .eyebrow` were both removed from `src/styles.css` once nothing referenced them. **The three cards' tile dividers didn't line up across the row on desktop**, flagged directly ("the spacing between the price and the days on each card... it looks off"): `h3` wraps to one line on Family Package but two on the other two cards ("with Extra Support"/"with Extra Extra Support" on its own line via `.price-with`), and `.price-card-desc` wraps to one line on Family Package but two on the other two; neither was reserving space for its taller sibling, so everything below it (the price figure, the tiles divider, the feature list, the button) landed at a different height per card. Fixed at the `760px` breakpoint only (cards stack on mobile, where cross-card alignment doesn't apply) by giving `.price-card h3` and `.price-card-desc` a `min-height` sized for two lines each, so every card reserves the same space regardless of how its own copy actually wraps.
6. Have Questions? The FAQ, which handles his last objections. Heading changed from "Straight answers" on direct request. Still the last content section before the footer, right after the price/booking section above; a build instruction that retired the standalone booking section listed FAQ coming before price in its own order summary, which would have undone the Vercel toolbar request that put price (and booking) above the FAQ. That reordering wasn't made: it conflicts with the more recent, specific, directly-confirmed request, and this is the second time a generic build instruction's own order list has disagreed with an order Christopher already confirmed directly (see item 4's note on the "Homepage order and iPhone" instruction). The five questions and answers were rewritten again, each on its own direct Vercel toolbar comment, and the set is back down to four: "What does the Web3 Family mean?" → "What does the Web3 in Web3 Family mean?", answer "You own everything we make." → "You own everything we create." (the "we" stands per the section 4 exception); "What happens if we stop?" → "What happens if we stop working together?", answer "You still keep everything." → "You keep everything we created."; "What do you need from me?" answer "No pressure, just show up to the meetings you set." → "Just your thoughts."; "What do I get delivered?" / "Your Friday emails." was removed entirely, on direct request ("remove this line"); the fifth item added last round, "Can I get a lower price?", became "What if I can't afford it?" with a much shorter answer, "Still schedule a call with me.", replacing the earlier $3,000/weekly-slot explanation. **Plain background, unchanged.** `.faq-list` used to carry its own `max-width:900px` at desktop, narrower than every other section's content and not centered within `.wrap`, which read as the FAQ drifting out of alignment with the rest of the page's grid; flagged via a direct Vercel toolbar comment ("items in it... kind of off [from] each section, can we fix that?") and fixed by dropping that max-width so the FAQ spans the same width as every other section.
7. Footer. A newsletter signup (see below) sits above everything else in the footer, added on a September 2026 build instruction ("Buttondown email signup"). Below that: name, business name, city, phone, and email, plus a "Nonprofits we're working with." line (see item 4 above for this round's rename, and its own earlier rename from "Clients") linking out to the three case-study clients' own live sites (loveaid.foundation, askgpop.online, rapfrogs.online), added on direct request via a Vercel toolbar comment ("Them 3 links into the footer too"), and a "Privacy Policy" link (renamed from "Privacy" on direct request) to `/privacy/`, added alongside Google Analytics (see section 9). No social icons, and no other links beyond those. The newsletter form's field row also picked up `align-items:flex-start` on direct request (`align-items:flex-end` before), replacing the earlier bottom alignment between the email field and the Subscribe button.

**Band/plain/ink rhythm.** With the problem and We work together sections gone, the homepage runs hero (cream) → band ("Nonprofits we're working with.") → ink (the price cards) → plain (Have Questions), a shorter but still fully alternating sequence; no two adjacent sections share a ground anymore. If a future section gets added or reordered, keep checking this alternation rather than assuming it still holds; it's cosmetic, not load-bearing, but it's been a confirmed, direct request more than once now.

**Newsletter signup.** One instance, in the footer, on every page, per that same build instruction. Deliberately not on the homepage body: the homepage's one job is booking calls, and a second, smaller ask would compete with the orange CTA and pull people toward the easier action. A plain HTML form (`method="post"`) posts to `/api/subscribe`, a Vercel serverless function, so the browser still runs no JavaScript. Styled with the same cream-fill, forest-border field convention as `.contact-form input` (see section 9), not the instruction's slightly different palette or radius, for the same "reuse existing patterns" reason as the brand-token note in section 6. The button is cream with a forest border and forest text, never orange: orange stays reserved for the booking CTA alone, so a second orange button in the footer wouldn't read as a second "the" action. The instruction's given blurb (16px) and label (14px) sizes were both below the site's 18px accessibility floor (section 7); both ship at 18px instead, matching `.footer-line`. **The form originally posted straight to Buttondown with a `YOURUSERNAME` placeholder in the URL**; a follow-up build instruction ("Buttondown signup through a Vercel serverless function") replaced that with the `/api/subscribe` function described in section 9, specifically so the real Buttondown API key stays server-side instead of ever appearing in front-end markup. A hidden honeypot field (`name="company"`) rides along in the same form to filter bots; see section 9 for how it's hidden and what happens when it's filled. Once a future `/guides/` collection exists, a second instance is planned at the end of each guide, per the original instruction; that's not built yet, since no guide exists to attach it to.

**The newsletter's own copy and field treatment changed on a later round of direct Vercel toolbar comments.** Heading "A short letter, once a month" → "Join my Friday newsletter."; blurb "What I learn building for nonprofit founders. Plain words, no pitch. Leave whenever you like." → "Every Friday I send an email to all my clients. I would love to send you one too."; button "Send it to me" → "Subscribe"; the email field's placeholder changed from the illustrative `you@yourorganization.org` to the literal "Your email", and a separate comment asked to remove the visible "Your email" label since it now duplicates the placeholder. The `<label for="bd-email">` wasn't deleted outright: the reason it exists at all (noted above, same as the contact form's) is that a placeholder alone disappears the moment someone starts typing, so it moved to `.sr-only` instead, visually gone but still read by a screen reader and still programmatically tied to the input. The separate privacy line under the form ("Your address stays with me. How I handle it.") was removed entirely on direct request; the footer's own "Privacy Policy" link (see item 9 above) still points to `/privacy/`, so that page is still reachable from every footer, just not from this one extra line. `.newsletter-privacy` was removed from `src/styles.css`, not just left unused.

**Locked copy.** Do not change the headline, the price block, the button text, or the footer without an explicit request from Christopher. **The headline has changed three times on direct request**, each via a Vercel toolbar comment on the H1: first from the two-line "You're the one with the mission. I'm the one who makes them exist." to a single line, "Research and development for nonprofits."; then from that line to "Helping your organization deliver impact."; then, Nov 2026, to the current line, "Helping your organization drive impact." None of the earlier lines comes back without a fresh, explicit request. Note that "deliver/drive impact" leans toward the generic nonprofit-sector language section 4 otherwise steers away from; it shipped as given since each request was explicit and specific (selected directly on the H1, not a general style note), but don't treat it as license to drift the rest of the site's voice the same direction without an equally explicit ask. The share card (`public/og-share-v2.jpg`, section 9) still carries its own tagline, "Your vision, built one Friday at a time.", not any of these real headlines; see section 9 for why that stopped being the rule.

**Category descriptor: "Creative Studio for Nonprofits."** Added on direct request (Oct 28 2026, "creative studio for nonprofits I love... update it everywhere") to pair the business name with a plain category so search engines and people stop confusing The Web3 Family with crypto groups of the same name. It shipped in four places: under Christopher's name in the homepage hero, as its own line under "The Web3 Family" in the footer, in the homepage `<title>` and meta description, and as the Organization schema's `alternateName` (with `sameAs` links to the YouTube channel and Christopher's LinkedIn). **The hero line, next to the portrait, was removed on a same-day direct follow-up request** ("remove my text next to my face icon"); the `<span>Creative Studio for Nonprofits</span>` is gone from `src/pages/index.astro`, so the hero now shows just Christopher's name and "Inglewood, California" again, same as before this round. The other three (footer, `<title>`/meta, schema `alternateName`/`sameAs`) weren't touched, since the request pointed specifically at the hero. Title case is intentional for the phrase itself, since it reads as part of the brand name. Use this exact phrase wherever the business needs a one-line description; don't swap in a different descriptor without a fresh request, and don't re-add it to the hero without a fresh one either.

**Naming consistency.** The offer is **a 15 minute call**, still the name for the Calendly event itself and in conversation, even though the on-page button text has since changed (see below). The earlier "free briefing" name, and "Digital Intelligence Briefing" before that, are both retired and do not come back. Every booking button on the site reads "Schedule your call today," changed from "Schedule a call with me" (itself changed from "Book a call with me," itself changed from "Book a free strategy call," itself changed from "Book my meeting with you.," itself changed from the original "Book my 15 minute call") on Christopher's direct request via a Vercel toolbar comment on the hero CTA reading "Schedule your call today (apply to all ctas)" (Nov 2026); it's pulled from one shared template (`src/components/CallButton.astro`) so it only needs to change in one place, plus the header nav CTA (both the desktop and mobile copies) and the contact page's primary "way" card button, neither of which routes through that macro. (The case-studies index page used to carry its own hand-written CTA outside the macro too; it's gone now, see section 10's case-studies bullet.) The phone number, being a secondary link rather than a button, stays third person: now "or call or text at (310) 703-6003" (reworded from "or call/text (310) 703-6003" in the same round, phrasing only, the number itself unchanged). The shared macro shows that line under the button by default; the homepage's final booking section passes `showPhone=false` to omit it there specifically, on direct request, since the number already appears earlier on that same page. An "or email directly" mailto line (reworded from "or email me directly" in the same round, dropping "me"), added on a September 2026 build instruction, sits under every button too, and unlike the phone line it always shows regardless of `showPhone`: the email address isn't shown anywhere earlier on the homepage by the time the reader reaches that section, so there's no redundancy to avoid there the way there is with the phone number.

---

## 6. Brand tokens

Defined as CSS custom properties in `index.html`. Use the variables, never raw hex, in new code.

| Token | Hex | Use |
|---|---|---|
| `--forest` | `#003223` | Headings, panels, borders, logo ground |
| `--orange` | `#fc4d00` | The call to action, accent rules |
| `--cream` | `#f5ebe1` | Page background |
| `--charcoal` | `#181C1B` | Body text, and text on orange |
| `--cream-deep` | `#ede0d3` | Card and panel fills |
| `--muted` | `#2f3d38` | Small labels, footer |
| `--rust` | `#8f2c00` | Eyebrow labels, step numerals |

A September 2026 build instruction ("Sitemap, meta tags, card links, touch targets") restated this palette from memory with slightly different hex values (cream `#F4F1EA`, forest `#0A2E1F`, orange `#F4511E`). Those weren't used: the values above are the ones with verified contrast ratios below, and swapping them without a fresh contrast check would be a quiet rebrand nobody asked for. A later build instruction ("Price band: weekly slot, one CTA, a conversation for every budget") restated the exact same three near-miss hex values again, plus a `var(--color-cream)` reference that doesn't exist in `src/styles.css` (the real token is `--cream`); neither was used, for the same reason, and the new price-band CSS it asked for was written against the real tokens instead. If a future instruction wants the palette itself to change, flag it and confirm before swapping any of these hex values or their contrast ratios.

**Type:** Public Sans (variable) for headings and body, IBM Plex Mono 600 for prices and stats. Self-hosted from npm. See the typography note at the end of this file; it replaces the old Lora and Inter rule.

### Spacing scale

Added on a September 2026 build instruction ("Spacing, SEO, and measurement"), after a complaint that the homepage had large voids, worst between "What I do" and what was then its own "What is delivered" section. `--space-1` (4px) through `--space-11` (128px), doubling roughly every couple of steps; use a token for any new spacing value rather than a bare pixel number, rounding to the nearer step. `--gap` (section padding, `.hero` included) now resolves through the scale: `--space-7` (48px) by default, redefined to `--space-10` (96px) inside the 760px media query, replacing the old fluid `clamp()` value and its `calc(var(--gap) * 1.15)` desktop override. `.wrap` grew to `max-width:1100px` (from 1000px) with `padding-inline` at `--space-8` (64px) at that same breakpoint (mobile padding, `--space-5`/24px, is unchanged, just tokenized). The build instruction's own diagnosis was that stretched, misaligned two-column rows (a short label column forced to match a tall body column, or vice versa) were doing as much damage as the raw padding numbers; `.split` already had `align-items:start` at desktop, `.faq-item` didn't and now does (`.price-grid`, the price section's old two-column layout, no longer exists; see section 5, item 5, for the three-card redesign that replaced it). Don't add a competing spacing system (a `.container` or `.two-col` class, a second scale): the instruction's own suggested class names for these didn't match this codebase's existing ones (`.wrap`, `.split`), so the fix went into the existing classes instead, per the standing "reuse existing patterns" rule, not as parallel new ones.

### Verified contrast ratios

These were computed, not estimated. Any new color pairing must be checked before it ships.

| Pair | Ratio | Status |
|---|---|---|
| Charcoal on cream | 14.62:1 | AAA |
| Forest on cream | 12.06:1 | AAA |
| Muted on cream | 9.67:1 | AAA |
| Rust on cream | 7.06:1 | AAA |
| Charcoal on orange | 5.08:1 | AA, which is why button text is charcoal |
| White on orange | 3.39:1 | **Fails. Never put white text on the orange.** |
| Orange on cream | 2.88:1 | **Fails non text contrast. Orange elements need a forest border.** |

---

## 7. Accessibility

Not compliance theater. For this reader it is the positioning. If he has to squint, the message is that this was not built for him.

- Body text 18px, the site's base font size (dropped from 20px on a September 2026 build instruction, "Sitemap, meta tags, card links, touch targets," aimed at the 60-plus audience's tap-target and readability needs). Never below 18px anywhere, including footer, captions, and button subtext, with one confirmed exception: the case study `.risk-reversal` line, deliberately set smaller as disclaimer text on Christopher's explicit call. See section 10. Don't treat that one exception as license to go below 18px elsewhere without the same kind of explicit confirmation. Headings are set in px/`clamp()`, not em/rem, so this change didn't cascade into them; the type scale stayed proportional with no heading-size edits needed.
- Line height 1.6 (raised from 1.5 on the same instruction).
- Tap targets 56px minimum on primary actions and card links (`.cta`, `.card-btn`), 48px on secondary controls like the hamburger toggle, with 8px between adjacent targets. `a,button{touch-action:manipulation}` is set sitewide, removing the tap-delay some mobile browsers add before registering a touch as a real click.
- Links underlined by default at 2px thickness, not on hover only.
- Visible keyboard focus on every interactive element.
- No light gray on cream. This was a real reported failure on an earlier version of this site.
- Respect `prefers-reduced-motion`.
- Real alt text on images.
- Design at 375px width first. Desktop is secondary.

---

## 8. Placeholders that are intentional

No slot in `src/pages/index.astro` is waiting on placeholder material anymore. The portrait (`public/christopher.jpg`), the phone number ((310) 703-6003), the email (christopher@theweb3family.com), and the booking button (Calendly's real popup scheduler, see section 9) are all real.

**One real placeholder remains, on `src/pages/contact.astro`.** The page is built and live, with a working `<form class="contact-form">` as a stand-in, per direct request ("this needs to be a form"). It submits via a plain `action="mailto:christopher@theweb3family.com"`, so it needs no backend and adds no JavaScript, but it only works if the visitor's device has an email app configured for `mailto:` links, which not everyone has (a lot of people read mail only in a browser tab). That's not the real Splitform embed Christopher actually asked for: this still needs the actual embed snippet or hosted form URL from his own Splitform account, which nobody else can pull. Don't invent a Splitform snippet or URL to fill this in. Once the real one is in hand, swap out the whole mailto-form block for it; adding it is also a deliberate, confirmed exception to the zero-JS rule in section 9, the same kind of tradeoff Microsoft Clarity already is.

**The page itself was rebuilt as a two-column layout**, supplied directly as a patch (a working diff against this repo, not just a description) with the explicit request to make the contact page look like it. Left column: three "way" cards, one per contact method (Schedule a call with me, via the same Calendly popup every other button on the site uses; Call or text; Email), each a full-width tappable link with a label, a detail line, and a small arrow, plus a one-line "Based in Inglewood, California..." note underneath. Right column: the same mailto: form, now inside its own card with an added "Organization (optional)" field and friendlier labels ("How can I help?" instead of "Message"). Stacks to one column on mobile, same `min-width:760px` breakpoint the rest of the site uses (not a second, page-specific breakpoint). H1 changed from "Contact" to "Let's talk."; subhead from "Call, text, email, or book a free strategy call. Whatever is easiest." to "Pick whatever is easiest. Every message comes straight to me." The supplied patch's own CSS was adapted rather than used verbatim: its cards used `#fff` fill, 10px rounded corners, and a plain dark-forest "primary" card with a separate custom focus-visible rule; shipped instead with the site's own `--cream-deep` card fill (so the cards read against the plain cream page background the same way cards read against a `.band` section elsewhere), the sitewide 3px corner radius, the sitewide `a:focus-visible` rule (no new one needed), and the primary card in orange with charcoal text and a forest border, the same "orange means act" treatment as every other primary button, rather than a second, unexplained use of solid forest. The patch's own button label, "Book a Consultation," was swapped for "Schedule a call with me" to hold the section 5 naming-consistency rule; every other booking link on the site reads that exact text.

**Case studies.** `/case-studies/` is an index page plus one full page per client, built from Christopher's own weekly delivery logs: `/case-studies/love-aid-foundation/` (Love Aid Foundation), `/case-studies/ask-g-pop/` (Howard Eley, Founder), and `/case-studies/rap-frogs/` (Anthony Taylor, Creator). All three organizations gave written permission to be named; that permission covers the named person and their organization, nothing wider. Don't add a fourth case study, a logo, or anyone else's name to an existing one without Christopher confirming that specific person or org is covered.

**Love Aid Foundation's founder's name is permanently off this site.** He gave permission to be named originally, then withdrew it via a Vercel toolbar comment ("Arthur don't want to be here.... so don't put his name on the site"), with a direct request to write the rule down so it survives future sessions. His name no longer appears anywhere: not on the homepage card, not on the case-studies index card, not on his own case study page (the `.eyebrow-person`, the "I built ___" opening sentence, or either quote's `<cite>` line, which now reads "Founder, Love Aid Foundation" with no name). The organization name, the two quotes themselves, and the rest of the page's content stay, since only his personal name was withdrawn, not the case study or the organization's permission to be named. **Do not reintroduce his name anywhere on this site** (this page, the homepage, the index, metadata, alt text, anywhere) without a fresh, explicit, direct confirmation from him through Christopher; a general "add more detail to the case studies" instruction never counts as that confirmation.

Every published quote needs an accurate attribution. Two quotes that were originally shown on the Ask G-Pop page turned out to be from Howard's team (not Howard), so they were pulled rather than misattributed to him. Neither that page nor Rap Frogs (whose client hasn't given a quote yet) shows a quote section right now; the pull-quote block is simply left out rather than filled with a placeholder note. Don't attribute a quote to someone who didn't say it, and don't add a quote without the right person's name and their organization's okay confirmed first.

This replaced an earlier anonymous, single-page version at `/proof/` (three cards on one page, anchored at `#mission`/`#wisdom`/`#character`, no names). That page no longer exists; `/proof/` now redirects to `/case-studies/` (see `vercel.json`). A redirect straight from an old `/proof/#anchor` link to the matching new page isn't technically possible without JavaScript, since URL fragments never reach the server, so those old deep links land on the index instead of the specific page.

**The GoatCounter analytics pixel is scaffolded but not live**, in `Base.astro` just before `</body>`, wrapped in an HTML comment. A September 2026 build instruction asked for path-level analytics via a single hidden `<img>` pixel, zero JavaScript, but the real tracking subdomain (`MYCODE.goatcounter.com`) has to come from Christopher's own free GoatCounter account, which nobody else can create for him. Don't invent a subdomain to fill this in. Once he supplies the real one, uncomment the block on every page (it's already in the shared layout) and it becomes a fourth external dependency alongside Google Fonts, Calendly, and Clarity (section 9); the `@media print` rule hiding it from a printed page is already live in `styles.css`, ready for when the pixel itself is.

**`/about/` exists now**, added Nov 2026 on a direct, fully specified request (a September 2026 build instruction had asked for an About page too, but building a whole new page on a general ask was too speculative a call at the time; this later request gave exact heading text, body copy, and section order, so it was built). Top to bottom: the portrait (`.portrait`, same class the homepage hero uses) above the h1 "Christopher Clarke" and a `.subhead` line ("Founder, The Web3 Family &middot; Creative Studio for Nonprofits &middot; Inglewood, California"), the intro paragraph, "Why I do this," "What I do" (four bullet items), "Where I've worked" (an eight-job timeline, see below), "Nonprofits I work with" (links to the three real case studies), "Where to find me" (social links), and the closing "Let's talk about your mission" CTA with the phone number under it. **Added to both navs** (`.nav-inline` and the hamburger `.nav-panel` in `Base.astro`), between Portfolio and Articles: the request explicitly asked for this, satisfying the standing rule that nav changes need their own separate, explicit conversation (section 10).
  - **The page shipped once with a placeholder "Why I do this" paragraph and four placeholder social links**, in an earlier round the same day; a follow-up request supplied Christopher's own real paragraph (his own words, on why he left other companies to do this one person at a time) and all four real profile URLs (Instagram, Facebook, Threads, X), so both are now real, live copy. Don't treat the fact that it once shipped with placeholders as license to re-introduce them; the current content is final until a fresh request changes it.
  - **"Where I've worked"** (`.work-history`/`.work-item` in `src/styles.css`) is a simple vertical list, each item company name (bold, Lora), role and years, and one line of real description, separated by the same `border-top:1px solid var(--hair)` rhythm `.article-list-item` already uses, not a new timeline system. Eight real jobs, supplied directly by Christopher, oldest to newest reversed (The Web3 Family first, Alpha Net last): The Web3 Family (Founder, 2024–today), Love Aid Foundation (Technical Partner, 2025–today), LegalZoom (Technical Marketing Engineer, 2020–2024), Sony Pictures Entertainment (Enterprise Platform Engineer, 2018–2020), Believable Creations (Technical Partner to Founders, 2012–2018), GumGum (Sales Enablement Engineer, 2015–2016), PriceGrabber (E-commerce Product Engineer, 2014–2015), and Alpha Net (E-commerce Developer & SEO Strategist, 2009–2012). No company logos render here: the request made them conditional on files existing in `public/images/logos/`, and none do. Don't add placeholder or generated logos to fill that in; if real logo files ever arrive, add them plus the "Logos belong to their owners and show past employment only" disclaimer line the original request specified alongside them.
  - **A `ProfilePage` JSON-LD block sits at the top of `about.astro`'s own content**, not in `Base.astro`'s homepage-gated `<head>` block: same placement convention as `the article page`'s BlogPosting/BreadcrumbList scripts, a page-specific concern rather than a sitewide one. Its `mainEntity` reuses the homepage's own `#christopher` `@id`, so a crawler reads both as the same person, and carries a real `sameAs` list (all six profiles) and `hasOccupation` ("Creative director and web developer"). `dateModified` uses `page.date`, the same `isoDate` filter the article layer already defined.
  - **The homepage's own Person schema `"url"` now points to `/about/`** instead of the homepage, per direct request, since the About page is the more specific entity page for Christopher as a person. The Organization schema's own `"url"` is untouched, still the homepage.
  - Once this page is live, run it through Google's Rich Results Test and request indexing in Search Console; a Profile page report should appear under Enhancements next to Breadcrumbs within a few weeks, per Christopher's own note.

**The footer's newsletter signup form is code-complete but still needs one real secret added outside this repo.** It posts to `/api/subscribe` (`api/subscribe.js`, see section 9), which reads the real Buttondown API key from the `BUTTONDOWN_API_KEY` Vercel environment variable rather than from anything in `src/`. Nobody but Christopher can create that key (Buttondown, Settings, API) or add it to the Vercel dashboard (Project Settings → Environment Variables, applied to Production and Preview, then redeploy); don't invent one. Until that variable exists in Vercel, every real submission will fail over to `/subscribe-error/` even though the code itself is finished and correct. Test with a real email after it's added, per Christopher's own checklist in the build instruction that added this function.

---

## 9. Technical constraints

- **Built with Astro**, as plain static output, so a design-system-wide change (a color, a spacing value, the type scale) is one edit instead of one edit per page. The site ran on Eleventy until Nov 2026, when Christopher asked directly for a rebuild in Astro, with the site kept exactly as it was; every page's HTML was checked against the Eleventy output at the time of the move. Keep it plain: `.astro` pages, one layout, one stylesheet. Do not add a UI framework (React, Vue, Svelte), an adapter, or server rendering without asking.
- `src/layouts/Base.astro` is the shared layout: the `<head>`, the header, and the footer. Every page uses it. Do not duplicate the header or footer markup into a page file.
- `src/styles.css` is the one stylesheet every page links. A style that only one page needs still belongs in this file, scoped with a class; do not add a second stylesheet or inline a `<style>` block into a page.
- Ships zero client-side JavaScript beyond the booking embed, Microsoft Clarity, Google Analytics, and Vercel Speed Insights (analytics). No animation libraries, sliders, or other analytics tools beyond those three. Astro's job is finished at build time; nothing it does should add a runtime script beyond those four. Speed Insights is a plain `<script defer src="/_vercel/speed-insights/script.js">` in `<head>`, the same pattern as Clarity and GA, added on direct request; it needs no `@vercel/speed-insights` npm install for a plain static site like this one (that package's real content is framework components, React/Vue/Next/etc., for a build to bundle into nothing), and it needs Speed Insights switched on for the project in the Vercel dashboard (Project → Speed Insights tab) for the script to actually respond. Unlike Clarity and GA, it sets no cookies, so it doesn't widen the cookie exception below, though the `/privacy/` page still names it for full transparency. The homepage's old inline Calendly iframe is gone (removed on direct request); every "Schedule a call with me" button on the site, the homepage included, now opens Calendly's official popup widget instead (their `widget.css`/`widget.js`, plus an `onclick="Calendly.initPopupWidget(...)"` on the CTA link, with a plain link to the Calendly page as the href fallback if JavaScript is off). That's still the same one third-party booking product, not a second dependency. The popup assets load in `<head>` on every page now, not gated behind a front-matter flag, since the footer's own booking button needs them everywhere the footer appears. The header's nav (hamburger below 760px, plain inline nav above it, see section 5) is CSS-only, so it adds no JavaScript either. The contact page's stand-in form (section 8) submits via a plain `mailto:` action, also no JavaScript. The footer's newsletter signup form (section 5) is the same story from the browser's side: a plain HTML `method="post"`, no JavaScript. It posts to `/api/subscribe`, a Vercel serverless function (see below) rather than straight to Buttondown, so the real API key never has to live in a front-end file; the function itself runs server-side, which the zero-JS rule has never governed, since that rule is about what ships to the visitor's browser.
- Microsoft Clarity and Google Analytics (`gtag.js`, measurement ID `G-X7WWKF2SFX`) are both loaded on every page, by explicit request, even though each sets its own cookies (Clarity for session replay and heatmaps, GA4 for aggregate visit stats). That's a deliberate exception to the site's general no-cookies posture, made knowingly. Rather than a consent banner, the site links to a short `/privacy/` page (`src/pages/privacy.astro`) from the footer, describing what each tool collects and why. The banner-vs-privacy-page call was made after weighing CCPA/GDPR exposure for a solo operator with primarily LA-based nonprofit clients (low risk at this scale, though Google's own EU User Consent Policy is technically a contractual condition of using their tag regardless of site size). Don't add a banner speculatively, and don't treat this as license to add other tracking without the same explicit ask; if a future tracker is added, revisit whether the privacy-page approach still holds.
- Beyond Clarity's and Google Analytics' cookies, no localStorage, sessionStorage, or other cookies.
- External dependencies are Google Fonts, the booking embed, Microsoft Clarity, Google Analytics, and Vercel Speed Insights. That is the whole list of things a visitor's browser talks to. `astro` is a build-time dependency only; it never ships to the browser. Buttondown is now wired in server-side via `api/subscribe.js` (see below), pending only the real `BUTTONDOWN_API_KEY` in Vercel's dashboard (see section 8); the visitor's browser itself never talks to Buttondown directly. Splitform and GoatCounter will each become a dependency once their real credentials are wired in (see section 8); neither is live yet.
- **Organization, Person, and BreadcrumbList JSON-LD**, added on a September 2026 build instruction. The Organization and Person blocks live in `Base.astro`'s `<head>`, gated to the homepage only (`isHome`); each case study page carries its own BreadcrumbList block near its breadcrumb, with the client's name in position 3. These are `<script type="application/ld+json">` blocks: inert structured data parsed by crawlers, not executable script, so they don't touch the zero-JS rule despite the `<script>` tag. The Organization block also carries `image` (the same real portrait, `christopher.jpg`) and `priceRange` (`"$500 - $3,000"`), added on a pasted schema snippet from a September 2026 session. That snippet's `telephone` was wrong (`+1-310-800-5000`, not the real `703-6003` used everywhere else on the site) and wasn't used; Christopher confirmed the real number stays. **The `priceRange` no longer mismatches the visible page**: it originally described a range section 1 and the price section didn't yet have (both still showed one flat $3,000/month rate), but the three-tier pricing-card redesign (section 5, item 5) made $500-$3,000 the real, on-page range, so the schema and the visible copy now agree without any further edit.
- **Sitemap, robots.txt, canonical, and OpenGraph**, added on a September 2026 build instruction ("Sitemap, meta tags, card links, touch targets"). `src/pages/sitemap.xml.ts` renders at `/sitemap.xml` from a short list of pages plus every article; `public/robots.txt` (passthrough-copied) points at it. Every page's `<head>` in `Base.astro` carries a canonical link and OG/Twitter-card tags built from that page's own `title` and `description` front matter, which every page already had. `og:image` points at `public/og-share-v2.jpg`, a static JPEG checked into the repo at 2000x1050 (a plain file in `public/`, not generated at build time; a future image swap is a new file in `public/`, not just a content edit). It replaced an earlier `src/og-share.jpg`, a 1200x630 typographic card built from CSS and the site's own fonts (the homepage headline, the header's "CC" wordmark, an orange rule), rendered with a one-off headless-browser screenshot rather than photography or AI image generation. **The replacement is a different kind of asset, supplied directly by Christopher as a finished image file** rather than built from CSS in this repo: forest green background, a row of weekday tiles (M T W T F, Friday highlighted orange) evoking the Friday cadence, the real headline "Research and development for nonprofits." in orange, a new tagline underneath it in the Lora headline face, "Your vision, built one Friday at a time.", a descriptive line, `theweb3family.com`, and the real portrait (`christopher.jpg`) on the right. **That tagline is a confirmed, card-only exception to the locked-headline rule in section 5**: Christopher confirmed directly ("just use that card") that the card doesn't need to literally match the homepage's single real headline, after being asked specifically whether the tagline should become real homepage copy too; it doesn't say that anywhere else on the site. Don't read the card's existence as license to add that tagline to the actual homepage without a fresh, separate, explicit request. The old `og-share.jpg` was deleted outright (not left in the repo unused) once the new file was wired in; the filename changed (not a same-name overwrite) specifically so X/Twitter's up-to-a-week-long cached-preview behavior doesn't keep serving the old card. If the real headline or the real portrait ever changes, this file needs a fresh request and a fresh image from Christopher, the same way the old one needed a fresh render; this repo has no tooling to regenerate it on its own anymore, since it isn't CSS-built.
- **The logo mark and favicon are a real globe icon now**, replacing the old header `.mark` badge's plain "CC" initials and a generic, unrelated favicon.svg glyph that predated this round. First supplied as a finished square PNG (forest `#003223` background, a plain globe graphic, a "W3" wordmark underneath): only the globe was kept, cropped to a tight square, since a favicon and a 48px header badge are both too small for a second line of text to read, and the business name already sits in text right next to the header mark. **A follow-up round supplied a second, better version directly**, a single self-contained circular icon with the "W3" lettering (cream "W", orange "3") set right inside the forest-green globe, transparent outside the circle rather than a square with background fill; this is the one actually shipped, since it reads cleanly as a standalone mark down to 48px without needing the adjacent business-name text to disambiguate it, and it needed no further cropping (the circle already touches all four edges of its square canvas with nothing to trim). `.mark`'s `border-radius` changed from `11px` (right for the old solid-square asset) to `50%` to match this image's own circular shape exactly, rather than clipping a rounded square over art with transparent corners. `public/logo.png` (256x256) is the one shipped file for both uses: the header's `<img class="mark">` (alt="", decorative, since the adjacent "Christopher Clarke / The Web3 Family" text already names the business and a repeated alt would double-announce it to a screen reader) and the `<link rel="icon" href="/logo.png" type="image/png">` in `<head>`, with `public/favicon.ico` (regenerated from the same source, multi-size 16/32/48) as the `rel="alternate icon"` fallback for browsers that still want an `.ico`. The old `src/favicon.svg` was deleted outright, not left unused; both files now live in `public/`. If the business ever wants a different mark, the whole crop needs redoing from a fresh source file the same way `og-share-v2.jpg` does; there's no CSS or build step that regenerates it from text.
- Build: `npm run build` outputs static files to `dist/`. `npm run dev` serves it locally with live reload. Astro needs Node 22 (22.23.4 or newer). There is no other build step; Vercel serves what Astro generates, plus the one serverless function described below. Until the newsletter signup, this was also true at runtime ("no server, nothing but static files"); `api/subscribe.js` is the one exception, added on direct request specifically to keep a real API key out of the repo and out of every front-end file. Don't reach for a second one without asking; the site's default is still static-first.
- **The newsletter signup posts to a Vercel serverless function**, `api/subscribe.js` at the repo root (Vercel serves `api/` automatically alongside the Astro output in `dist/`), added on a September 2026 build instruction ("Buttondown signup through a Vercel serverless function") that replaced the newsletter form's original direct-to-Buttondown `action` (see section 5). The browser still receives zero JavaScript: the form is a plain HTML POST, and the function is server-side Node that validates the email with a regex, calls Buttondown's API (`POST https://api.buttondown.com/v1/subscribers`, field name `email_address`, bearer-style `Authorization: Token <key>` header) with the real API key read from the `BUTTONDOWN_API_KEY` environment variable, and redirects (303) to `/subscribed/` or `/subscribe-error/`. The field name (`email_address`) couldn't be checked live against Buttondown's docs from this environment, but Christopher's own real test signup confirmed the whole flow works end to end, including Buttondown accepting the field and creating the subscriber. A hidden `company` field is a honeypot (`.hp` in `src/styles.css`: positioned off-screen, zero height, `tabindex="-1"`, so a real visitor never sees or tabs into it); a bot that fills every field gets quietly redirected to `/subscribed/` instead of an error, so it doesn't learn to retry. `BUTTONDOWN_API_KEY` lives only in the Vercel dashboard (Project Settings → Environment Variables, applied to Production and Preview); it is never in this repo. The Buttondown username is `theweb3family`, used for reference, not in the subscribe flow itself (the API key authenticates the account, not a URL path). `/subscribed/` and `/subscribe-error/` (`src/pages/subscribed.astro`, `src/pages/subscribe-error.astro`) both carry `noindex` via the `noindex` prop on `<Base>`, and both are left out of the page list in `src/pages/sitemap.xml.ts`, so neither appears in `/sitemap.xml`. `vercel.json` sends `Cache-Control: no-store` on `/api/subscribe` so browsers never cache the function response.
- **Christopher's Buttondown account requires double opt-in**: a subscriber isn't actually confirmed until they click "Confirm subscription" inside an email Buttondown sends them, so `/subscribed/` doesn't say "you are on the list" anymore. It now reads "One more step: check your email," explains that Buttondown's confirmation email usually arrives within a minute, and suggests checking Promotions or Spam if it doesn't; confirmed directly, after an earlier draft of this copy was flagged for assuming double opt-in without checking it was actually on. The page also links to the Love Aid Foundation case study as something to read while waiting. `/subscribe-error/` is untouched, since a failed submission is a different problem than an unconfirmed one.

---

## 10. How to work in this repo

- Small, single purpose changes. One concern per pull request.
- Never rewrite sections that were not asked about. If you notice something else worth fixing, say so in the pull request description instead of changing it.
- Explain what changed and why in plain language. Christopher reviews on a phone.
- When adding a section to a page, match the existing rhythm: a `<section>` with a top border, a `.wrap` container, an `h2`, and either `.split` prose or a `.cards` grid.
- **Adding a new page:** create an `.astro` file under `src/pages/` that wraps its content in `<Base title="..." description="...">` (import it from `src/layouts/Base.astro`). The header (including the hamburger menu), and footer come along automatically from `Base.astro`. Write its sections using the same rhythm as `src/pages/index.astro`. Add its address to the list in `src/pages/sitemap.xml.ts`. Do not add the new page into the hamburger menu, or any navigation link for it elsewhere, without an explicit conversation first: the menu's four links (case studies, articles, contact, book a meeting) were Christopher's own explicit list, not a general "add every page" rule.
- **Adding an article:** copy `article-template.md` (repo root) into `src/content/articles/`, fill in the front matter, write the body in Markdown, done. It appears on `/articles/` and gets its own page automatically, no template edits needed. Every article carries the same header, footer, and a "Schedule a call with me" button at the end, via the shared `CallButton.astro` component, the same one every other page uses, so a button-text change is one edit. The article page itself is `src/pages/articles/[slug].astro`.
- **`/articles/` is now reachable from the hamburger menu** on every page, added along with the rest of the menu on Christopher's direct request. It previously had no link pointing at it anywhere, on purpose; that's no longer the case.
- **Three real articles are published**, the first content `/articles/` has ever carried. **These are Christopher's own actual Friday Letter newsletter text, not AI-rewritten or expanded copy.** A first pass shipped expanded, search-friendly rewrites of newsletter issues 2 through 4; Christopher rejected that version directly ("I don't like the articles... can't it be what I wrote text-wise? With the proper like tagging?") and supplied his real Buttondown export instead. Each article is now his raw newsletter body, lightly copyedited only (typos, a stray subject-verb mismatch, capitalization, converting the raw single-paragraph HTML blob into real Markdown paragraphs and a real bullet list), with no new claims or expanded explanation added. The one deliberate wording change is in "How a Small Nonprofit Can Start on YouTube": his original repeated "funnel" twice in one sentence, which section 4 bans outright, so that became "building their own audience and climb the algorithms through it" instead; nothing else in that article's content changed. Each opens in italics, "*From The Friday Letter, my weekly email for nonprofit founders.*", and closes with an inline link to subscribe. That link points to `#newsletter-heading` (the page's own footer signup, present on every page via `Base.astro`), not the original export's full homepage URL: since the signup already lives in the footer of the very article page the reader is on, a same-page anchor scrolls there directly instead of forcing a reload through the homepage first. "How a Small Nonprofit Can Start on YouTube" (Oct 9) names real channels (`youtube.com/@theweb3family`, Ask G-Pop's `youtube.com/@AskGpop`) in his own words about pacing himself every Friday and not wanting to trip any platform's algorithm. "How Much Should a Small Nonprofit Spend on a Website?" (Oct 17) is Christopher thinking out loud, in his own voice, about why the pricing moved from one flat rate to the three tiers (section 1, section 5 item 5), including his mentor's advice about free work versus paid work. "How to Measure Nonprofit Impact Beyond Views" (Oct 23) is built around a real phone line, 903-LOVEAID, for Love Aid Foundation; his own text never claims the line counts anything automatically, so the article doesn't make that claim either. The welcome email, issue 1, stays email-only and isn't an article.
- **The homepage FAQ was rewritten on a September 2026 build instruction**: all four questions and answers changed, and the section heading became "Have Questions?" (from "Straight answers"). Two of the requested answers used "we" ("You own everything we create," "You still keep everything we created"); both were adapted at the time to hold the first-person-singular rule in section 4, shipping as "You own everything I make," "You still keep everything," since Christopher speaks as one person on this site. Christopher later flagged that rule as unhelpful via a Vercel toolbar comment, so the "Web3" FAQ answer's line now reads "You own everything we make" again, on his direct request; the "You still keep everything" line hasn't had a fresh request to match, so it stays as is. See section 4 for the updated, non-absolute version of the rule.
- **Case studies** live at `src/pages/case-studies/`: `index.astro` (three short cards linking out, page heading "Nonprofits we're working with.", the same text the homepage now uses, see section 5 item 4; the index page used to keep its own distinct heading, "The work so far", with a subhead under it, "Three people who had the idea. Here is what got made." — both the old heading-swap and the subhead removal, plus a whole standalone "Last action" booking section that used to close the page ("Fifteen minutes on the phone, and you decide from there." + its own plain, non-popup CTA), came off a single later round of direct Vercel toolbar comments reviewing this page specifically; the index page now ends right after the three cards, with no CTA of its own) plus one full page per client (`love-aid-foundation.astro`, `ask-g-pop.astro`, `rap-frogs.astro`), not a collection like articles. Each full page: a breadcrumb (`Home → Case studies → [org]`), an `.eyebrow-person` (the person's name on one line, the organization on the next, differentiated by size, weight, and style rather than joined with a middle dot; see below — Love Aid Foundation's page is the one exception, org name only, no person-name line, see section 8), the serif headline, a `.case-facts` strip (client type only, see below), and a two-column `.split.split-swapped`: "Here is what landed" on the wide left side, "Sound familiar?" questions on the narrow right side. Immediately after the split (full width, spanning both columns): the page's one CTA, then, when a real quote exists, the client's quotes with a `<cite>` attribution line under each, then a "what this proves" block, a weekly delivery log shown as a horizontal timeline (see below), a short first-person note from Christopher next to the reused homepage portrait, a "Want to see more case studies?" heading, and the closing list of links to the other case studies. The homepage's own "Some of my clients" section links to each page by name, and reuses `.eyebrow-person`, using the same card content and structure as the case-studies index cards: the two briefly diverged (the homepage got new one-line headlines and a plain-text domain first, while the index page kept its old numeric stat and outcome-style copy) and were then brought back into parity on a direct follow-up request ("needs to match what we'll be putting on the homepage"). Both pages' cards now share:
  - A short, factual one-line headline naming what the client actually is (Christopher's own descriptions, not outcome-style copy). Originally "A nonprofit, combining music and charity" (Love Aid Foundation), "A program enabling youth mentorship with seniors" (Ask G-Pop, "with" rather than "by" on a direct Vercel toolbar request), "Brand refresh of a 20-year crime prevention IP" (Rap Frogs). **All three were rewritten on a further round of direct Vercel toolbar comments (Nov 2026), each explicitly "apply to all [client]'s cards" so both the homepage and case-studies index got the same text**: Love Aid Foundation → "A nonprofit driving impact through music and charity"; Ask G-Pop → "A nonprofit investing into America's future"; Rap Frogs → "Rap Frogs Yo! An upcoming nonprofit spreading awareness to the youth about drugs and crime" (the Rap Frogs comment carried no explicit "apply to all" note, unlike the other two, but was applied the same way for consistency with its siblings; flag before extending that assumption elsewhere).
  - The client's own live domain (`loveaid.foundation`, `askgpop.online`, `rapfrogs.online`) as a real external link (`.card-site`, opens in a new tab, `rel="noopener"`), with a small "↗" (`.link-out-icon`).
  - A card-corner button (`.card-btn`) in the card's bottom-right corner, linking to the case study page. A September 2026 build instruction ("Sitemap, meta tags, card links, touch targets") swapped the visible text from "Learn More" to a descriptive anchor ("See the Love Aid Foundation build," etc.) to fix a Lighthouse non-descriptive-link-text flag; Christopher asked directly to keep "Learn More" instead, so it reverted. A later direct Vercel toolbar request changed the visible text again, this time to "Click for more details." on all three cards on both the homepage and the case-studies index; a further direct request then dropped the trailing period, so it read "Click for more details" (no period); a further direct Vercel toolbar comment (Nov 2026, explicitly "apply across all case study ctas") changed it once more, to "Click for more info", again on all six cards (homepage and case-studies index, all three clients). If the button text changes again, flag it: this is now the fifth round on this one piece of copy. Each anchor still kept its own distinguishing `aria-label` ("Learn more about the Love Aid Foundation build," etc.) through all of this, so the three links still read as different destinations to a screen reader or crawler even though the visible text is identical across all three cards. Don't remove those `aria-label`s without a fresh, explicit request; that's the one piece of the Lighthouse fix still standing. **The button's padding and font-weight were reduced** (`padding:16px 28px`→`10px 18px`, `font-weight:700`→`600`) on a direct Vercel toolbar comment that the longer "Click for more details." text made the button look "way too thick." `min-height:56px` and `font-size:18px` were kept as they were: both are the section 7 accessibility floor (tap target and body text minimums) for this reader, not a styling choice, so they didn't move even though the request was for a smaller button overall.
  - No numeric stat and no separate description paragraph anymore; both are gone from both pages' cards.
  `.card` is a plain `<div>` now, not an `<a>`: with two real links inside it (the external site, and the card-btn anchor), nesting them both inside one outer `<a>` would be invalid HTML. Instead, the same September 2026 instruction made the whole card clickable to the case study page: `.card-btn::after` is a `position:absolute;inset:0` overlay, sized to `.card` (the nearest positioned ancestor, `position:relative`), so a click anywhere in the card reaches the anchor. `.card-site` is carved out of that overlay with its own `position:relative;z-index:2` so it stays independently clickable to the client's own domain, and every other child gets `pointer-events:none` so a click anywhere else on the card still passes through to the stretched anchor underneath. Hovering anywhere in the card, including the button, still lifts the whole card (`.card:hover`), since a CSS `:hover` on a parent element fires from a hover anywhere inside it, no extra rule needed. `.card-arrow`, `.card-more`, `.card-stat`/`.card-stat-num`/`.card-stat-label` were all fully removed from `src/styles.css`, not just left unused, once nothing referenced them anymore. `.card` is a flex column (`.cards` itself stretches every card in a row to the tallest one's height, the grid default); pinning the bottom-right corner used to be `.card-btn`'s own `align-self:flex-end;margin-top:auto`, which replaced an earlier `position:absolute` version on a September 2026 build instruction reporting the three "Learn More" buttons sitting at different heights across a row, since an absolutely-positioned button is placed relative to its own card's height and only lines up with its neighbors if every card already happens to be the same height for some other reason. The same spacing-token pass that introduced `--space-6` briefly regressed `.card-btn` back to a fixed `margin-top:var(--space-6)` instead of `auto`, which silently reintroduced the exact misalignment bug this fix was for; caught from a screenshot and restored to `margin-top:auto`. **`.card-site` later joined `.card-btn` in this same corner** (see section 5, item 4's card-site history) and the two have swapped which one claims the column's leftover space twice since: first `.card-site` took `align-self:flex-end;margin-top:auto` and sat above the button (with `.card-btn` on a plain `var(--space-2)` gap), then a follow-up request moved `.card-site` below the button instead, which moved `margin-top:auto` back onto `.card-btn` (now first in the DOM) and gave `.card-site` (now second) the plain `var(--space-2)` gap. Whichever of the two is later in the DOM order is the one that should carry the fixed gap, not the auto margin; the one earlier in the column claims the flexible space. If a future spacing pass touches either rule, keep exactly one of them on `margin-top:auto` and the other on a small fixed token, never both on auto and never both on a token; that was the original misalignment bug, and it reappears if the auto margin gets dropped from whichever element currently holds it without the other one picking it up. `.card-btn` also grew from `min-height:48px` to `56px` (padding `16px 28px`, up from `0 20px`) as part of the same touch-target pass; see section 7.
  - **No `.stat-row`.** All three pages tried it (a row of large rust numbers: weeks running, things delivered, dollars saved) and Christopher removed it entirely on direct feedback, calling the whole row redundant with the rest of the page. A September 2026 build instruction asked for it back, itemized; Christopher's own response was that he wasn't sure what to enumerate across three dissimilar clients and left it to judgment, so it's still not back, still by design. The class still exists in `src/styles.css` in case a future page has a real, isolated reason for one large number, but no current case study page uses it. What that same instruction verifiably improved instead: Rap Frogs' card/teaser stat changed from the confusing `4→1` numeral to a plain `4` with the label "calendars wrestled into one meeting," and Ask G-Pop's stat label became "saved by replacing flash drives with one printed sheet," both pulled straight from real lines already in each page's own "Here is what landed" list, not invented. Don't add a breakdown line under any stat (a website count, a video count, anything itemized) unless it's independently verifiable from that page's own content; Christopher has said plainly he doesn't know the itemized counts either.
  - **No visible client start dates anywhere on the site**, removed on a September 2026 build instruction: the old "Client since [Month Year]" fact-strip column (with its "N months and running" sub-line), and the "Client since [date]" line on the case-studies index cards and the homepage teaser cards, are all gone. `.case-facts` now holds one column, client type, on all three detail pages. The week count still lives inside the weekly log timeline's own circled numbers (see below); that's momentum, not a start date, and it stays. Don't reintroduce a start date anywhere without a fresh, explicit request; the `.case-fact-sub` class this used was removed from `src/styles.css`, not just left unused.
  - **The two-column split runs "Here is what landed" on the left (wide) and "Sound familiar?" on the right (narrow)** on all three pages, per Christopher's direct feedback: `.split.split-swapped` reverses which DOM child gets the 1.5fr/1fr width so the checklist keeps the wider column even though it's now first. Elsewhere on the site (homepage sections, articles) the label/eyebrow column stays narrow-left, body-wide-right as before; the swap is scoped to case studies only via that modifier class, not a global change.
  - **One CTA per page, not three.** These pages went from three CTAs down to one, across two rounds of direct feedback: first the CTA between "What this proves" and the weekly log was cut, then the closing CTA near the bottom was cut too. What's left sits right after the two-column split, spanning full width ("footer-wide," Christopher's own word for it) rather than nested inside the narrow "Sound familiar?" column, where it briefly lived. Don't add a CTA elsewhere on these pages without a fresh, explicit request; the trend across this feedback was fewer, not more.
  - **The CTA carries three lines**: the "Schedule a call with me" button, `or call/text (310) 703-6003` underneath it (third person, per the phone-number convention above), and the risk-reversal line `Try it out today. Month to month. Everything built is yours.` (the `Month to month. Everything built is yours.` part is a shortened version Christopher preferred over the original "Month to month. One email ends it. Everything built stays yours.", after seeing both live; `Try it out today.` was prefixed on a later direct request, see section 5; the price section's own paragraph on the homepage is untouched). Built from the shared `src/components/CallButton.astro` macro (`{{ button("content-cta", true) }}`), which also supplies `.call-alt` and, via the `riskReversal` argument, `.risk-reversal`.
  - **The CTA button opens Calendly's popup widget** instead of linking to the homepage's `/#booking` section, per direct request. Calendly's popup assets now load in `<head>` on every page (see section 9; not gated behind a `calendlyPopup` front matter flag anymore, since the footer's own booking button needs them everywhere the footer appears); the button itself is `<a href="https://calendly.com/aweb3dad/15-minute-greeting" onclick="Calendly.initPopupWidget({url:'...'});return false;">`, so it still goes straight to the real booking page if JavaScript is off. The case-studies index page used to keep its own CTA unchanged (still linking to `/#booking`, a plain link, not the popup); that whole closing section is gone now, see above, so there's nothing left on that page to carry the distinction.
  - **`.risk-reversal` is set at 14px, below the site's 18px accessibility floor (section 7), as a deliberate, confirmed exception.** It wrapped to two lines in the narrow "Sound familiar?" column at 18px; a request to shrink it to fit one line was flagged first, since it would break the floor, and Christopher confirmed explicitly: "it's meant to be disclaimer text anyway, so lower it." That's the only place on the site allowed below 18px. Don't extend the exception to any other text, and don't quietly raise it back to 18px thinking the small size was a bug.
  - **The weekly log section heading is "Preview of our nonprofit's progress"** (no separate intro paragraph underneath it anymore, and no "Every Friday, one email goes out..." sentence either; both were cut on direct feedback as redundant once the heading itself says what the section is). It's the same heading text on all three pages, matching the site's pattern of reusing generic section language across case studies ("Sound familiar?", "Here is what landed") rather than writing a bespoke heading per client.
  - **The weekly log is a horizontal timeline**, not a collapsed disclosure: every week is a circled number on a connecting line (`.log-timeline-scroll` > `.log-timeline` > `.log-timeline-item`), with the month named above the line only where it changes (a blank `&nbsp;` label holds the row's height the rest of the time), the date in rust below the circle, and the week's own line of copy under that. All entries render at once, in `overflow-x:auto`, so seeing the rest of the log is a scroll, not a click; no JavaScript, no expand state to manage. This replaced an earlier version that collapsed the whole log behind one native `<details>`/`<summary>` disclosure, on direct request with a reference screenshot of the style Christopher wanted. Each item also carries a `.sr-only` "Week N," label ahead of the visible date, so screen reader users keep the week number that the visual redesign dropped. Follow this same pattern (numbered circle, month label only at transitions, date, one line of copy) if a future case study adds its own log.
  - **The connecting line is drawn per item** (`.log-timeline-item:not(:last-child)::after`), circle center to circle center, not as one line spanning the whole row. An earlier version drew a single line across the full track width, which caused two different bugs in turn: first the line stopped partway through the log because the track (a block-level flex container) sized itself to its scroll parent's visible width rather than its own overflowing children; fixing that with `width:max-content` on `.log-timeline` then made the line run the full track width including empty column space trailing the last circle, since nothing follows it to connect to, which read as "the scroll goes too far." Per-item segments sidestep both: each one only draws when there's a next circle to reach.
  - The old "Week 25, and next Friday is already in motion." status line (`.log-status`, `.log-dot`) is gone, cut on direct feedback as no longer needed once the timeline itself shows the week count. Don't bring that class back; it's been removed from `src/styles.css`, not just unused.
  - The closing block reuses `/christopher.jpg` at a smaller size (`.portrait.portrait-sm`) next to one first-person sentence from Christopher ("Hi, I'm Christopher..."), inside `.author-note`, at the very end of the page, right before a "Want to see more case studies?" heading and the cross-links to the other case studies. It no longer sits next to a CTA of its own, since the page's one CTA sits higher up, right after the two-column split. Don't add a different photo or a synthetic person: the portrait already on the homepage is the only trust photo this site uses, per section 3.
  - No sticky elements anywhere on these pages (no sticky sub-nav, no sticky CTA bar). It fails the "would this look out of place printed and handed to someone?" test in section 3, even though it wouldn't touch the zero-JS rule. The repeated inline "Schedule a call with me" button is the mechanism instead.
  - No pulsing or otherwise animated status dot. `.log-dot`/`.log-status` stay static, per the no-animation-while-reading rule. The card grid may lift slightly on hover, a plain CSS transition already covered by the sitewide `prefers-reduced-motion` rule rather than gated individually.
  - When a client's quote doesn't exist yet, or was pulled for accuracy, leave the quote block out entirely rather than filling it with a placeholder note or inventing one. Don't attribute a pulled quote to whoever actually said it (e.g. a team member) without Christopher explicitly re-confirming that specific person is covered; a spec document proposing that attribution is not that confirmation.
  - Card images (a client's own logo or character art, or a screenshot of the built work) are planned but not implemented: none of that artwork has been supplied yet. Don't add placeholder art, a generated image, or a synthetic photo of a named client in the meantime; the cards stay text-only until real files exist.
  - Every name, quote, and organization must be real and attributed accurately. See section 8 for exactly who is covered and the Ask G-Pop quote correction.
  - The case-studies index cards' old circled corner-arrow affordance (`.card-arrow`) is gone, superseded by the card-btn anchor both pages' cards now share (see the "Some of my clients" bullet above for the current card design and button text).
  - **Each case study opens with one or two plain sentences answering "what did The Web3 Family build for this client?"**, right after the `.case-facts` strip and before the two-column split, added on a September 2026 build instruction aimed at both search engines and AI assistants extracting the page. First person plural since Dec 2, 2026 ("We built [client] a..."; it read "I built" before the switch to "we"), pulled from real, already-published facts on that same page, not new claims. Immediately under it, a prominent link out to the client's own live site (reusing `.card-site` and `.link-out-icon`, the same treatment the homepage/index cards use for the same domains) with descriptive anchor text ("See Love Aid Foundation live at loveaid.foundation"), `target="_blank"` and `rel="noopener"`.
  - **Page `<title>` and meta `description` for the homepage, the case-studies index, and all three case study pages were rewritten for SEO** on that same build instruction: more keyword-descriptive than the visible on-page headlines, which are untouched (the locked-copy rule in section 5 is about visible copy, not metadata). Don't further tune these without a fresh, explicit request; they're deliberately more conventional/keyword-forward than the plain-spoken on-page voice, which is an accepted tradeoff for a `<title>` tag specifically, not license to write body copy that way.
  - Follow the same rhythm when adding a case study: reuse `.prose`, `.log-*`, `.case-facts`, `.split`, `.promise`, `.breadcrumb`, `.author-note`, `.eyebrow-person`, and `.case-crosslinks` in `src/styles.css` rather than inventing new ones.
  - **`.promise` is explicitly excluded from the generic `.prose ul` rule** (`.prose ul:not(.promise)`), because the "Here is what landed" checklist sits inside a `.prose`-classed wrapper alongside real bulleted lists like `.proof-questions`. The generic prose-list rule adds a bullet-style indent and its own margin/max-width, meant for actual bulleted prose; `.promise` has its own custom layout (an outlined checkmark instead of a bullet) that don't need that indent, and the higher-specificity `.prose ul` selector was silently overriding `.promise`'s own margin, padding, and max-width, not just adding to them. This was a real reported bug (checklist visibly out of alignment with the rest of the page on a phone), not a style preference. If a new list gets added inside `.prose` with its own bespoke layout, exclude it the same way rather than letting the generic rule win by specificity.
  - **The "Want to see more case studies?" heading is set to look like an `h2`** via the `.crosslinks-heading` class (h2's font-size, weight, line-height, and letter-spacing, without its decorative underline), while staying an `<h3>` tag: case study pages run h1 straight to h3 with no h2 level anywhere else on them, and introducing an actual `<h2>` here would be the only one on the page. If a page ever needs a second heading sized like this, reuse the class rather than repeating the values.
- **Section padding is symmetric everywhere**: top and bottom padding on every `<section>` (and the homepage `.hero`) use the same value. An earlier deliberately asymmetric rhythm (a shorter "false bottom" on every section) was reversed on direct feedback that the top padding read as too wide; don't reintroduce the asymmetry.
- Numbered lists are only for real sequences. Do not add decorative numbering elsewhere.
- Do not add sections speculatively. No testimonials until they exist. No logo bars until there are logos. No statistics that have not been verified.
- If a request would break a rule in this file, flag it and ask.
- **Client card padding and gap are tighter on mobile** (`var(--space-4)`, 16px, down from 22px/18px), on a September 2026 build instruction ("Homepage order and iPhone") aimed at keeping the card set compact on a phone. Desktop sizing (`padding:28px`, `gap:22px` at `min-width:760px`) is unchanged. That same instruction also asked for a numeric stat per card and for the card link text to switch from "Learn More" to "See the build →"; both were declined and left as they are, confirmed directly: the stat row was already removed on Christopher's own feedback and deliberately kept off ("still by design," see the case-studies bullet below), and "Learn More" was itself restored on his direct request just one round earlier. If a future build instruction asks for either again, flag it rather than silently flipping either back; note that the button text has since changed again anyway, on Christopher's own direct request rather than a build instruction, to "Click for more details." (see section 10's card-btn bullet).
- **The case-study pages' two-column split stacks "Here is what landed" first on mobile, not "Sound familiar?"** The same "Homepage order and iPhone" instruction's acceptance checklist assumed the opposite order was correct; confirmed directly to leave it as is, since the current order is itself a direct, deliberate request from an earlier round and matches the desktop layout's left-to-right reading order. Don't flip it without a fresh, explicit request.
- **Other iPhone-specific checks from that same build instruction were already satisfied**, confirmed rather than changed: no `vh` units exist anywhere in `src/styles.css` to convert to `dvh`; every input and textarea sitewide is already 18px, above the 16px threshold that triggers Mobile Safari's auto-zoom; every tap target is already 48px or 56px, above the 44px minimum; and the hero portrait (112px on mobile) is modest enough that the headline still reads as the first substantial thing on the page, even though the portrait sits before it in source order, per the deliberate "portrait before any claim" rule in item 2 above.
- **`/support/` is a new page**, added Nov 2026 on a direct, fully specified request. Top to bottom: h1 "Support the Studio", a one-line intro, an author note reusing the case studies' `.author-note` portrait-and-line pattern, a "Where your tip goes" list (three short lines, plain `<ul>`), a "Give once" row and a "Give monthly" row of tip buttons, a Stripe disclaimer line, and a closing "Rather work together?" line with the standard `CallButton.astro` button. A plain "Support the studio" link sits in the footer's `.footer-info` column, under "Privacy Policy", on every page. **Not added to the hamburger/desktop nav**: the request asked only for a footer link, and nav changes need their own separate, explicit conversation per the standing rule in section 10.
  - **This replaced a first version built around a Ko-fi iframe** (`.kofi-panel`), shipped and opened as a PR, then superseded the same day by a fully respecified version before that PR was merged: Stripe Payment Links instead of Ko-fi, in two rows ("Give once": $10/$25/$50/Other amount; "Give monthly": $10/$25/$50), styled as `.tip-btn` buttons (cream fill, 2px forest border, 3px corners, 56px min-height) rather than an embedded iframe. The old `.kofi-panel`/`.kofi-note` CSS was removed outright, not left unused, same hygiene the repo already applies elsewhere.
  - **Every `.tip-btn` href is a literal placeholder** (`STRIPE_LINK_ONCE_10`, `_25`, `_50`, `_OTHER`, `STRIPE_LINK_MONTHLY_10`, `_25`, `_50`) in `src/pages/support.astro`, not a real URL. Nobody but Christopher can create Stripe Payment Links for his own account, and no Stripe connector or credential is available in this environment; inventing a URL here would be the same mistake the Splitform and GoatCounter placeholders warn against (section 8). Before this page is live, each placeholder needs to be swapped for the real Payment Link URL from Christopher's own Stripe dashboard. Don't invent one to fill this in.
  - **The disclaimer line under the buttons stays at 18px**, not a smaller disclaimer size: no request has given it the kind of explicit below-floor confirmation the case-study `.risk-reversal` exception got (section 7), so it holds the accessibility floor and reads smaller only by its muted color (`.tip-note`), the same de-emphasis trick the footer and captions already use.
- **`src/pages/404.astro` is a new custom 404 page**, added Nov 2026 alongside the support-page rebuild, on the same fully specified request. Astro builds `src/pages/404.astro` to `dist/404.html`, which Vercel serves automatically for any unmatched route on a static deployment; `vercel.json` needed no change for this. Top to bottom: h1 "You're in the right place.", a reassuring line that nothing is broken, four big link cards reusing the contact page's `.contact-ways`/`.way` pattern (Articles, case studies, home, contact), a "pick a time on my calendar" line with the standard booking button (`showPhone=false`, since the next line already covers the phone number), and a direct "Rather talk now? Call or text (310) 703-6003." line with real `tel:`/`sms:` links. It is left out of the page list in `src/pages/sitemap.xml.ts`, the same convention `/subscribed/` and `/subscribe-error/` already use.
  - **`<meta name="robots" content="noindex, follow">`**, not the sitewide `noindex` prop's bare "noindex" value, since a 404 page should still let crawlers follow its links (the four cards, the CTA) to the real pages they lead to. `Base.astro`'s head takes a `robotsMeta` prop for this: when set, it overrides the plain `noindex` boolean's output; `/subscribed/` and `/subscribe-error/` are untouched and still emit bare "noindex" via that boolean, since neither needed the "follow" distinction.
  - **A single inline `clarity("set","page_type","404")` call** sits at the bottom of this page only, so Christopher can filter Clarity recordings to real 404 hits. This calls the Clarity snippet already loaded sitewide (`Base.astro`), the same external dependency named in section 9; it is not a new script or a new dependency, just one more call into the one already there.

---

## 11. Out of scope for this site

Christopher also does embedded technical work for larger nonprofits with staff and compliance obligations. That is sold person to person with its own document. None of it belongs here, because its language would repel this buyer on sight.

Keep off this site: HIPAA, GLBA, PII, compliance, cybersecurity audits, CRM migration, Salesforce, board governance, capacity building, IT modernization, procurement.

---

## 12. Claims that must stay off the page

- Any promise that a grant will cover the cost, or that the service is free to the organization. No client has ever paid because of a grant. That model is untested.
- Regulatory compliance capability claims of any kind.
- Outcome metrics that have not been measured, such as hours saved or percentage increases in donations.
- Any client name, organization, logo, or quote without that specific person and organization's written permission. Four clients (Love Aid Foundation, Howard Eley/Ask G-Pop, Anthony Taylor/Rap Frogs, and School of Little Angels, confirmed by Christopher on Dec 3 2026) have given that permission and are named on the site; School of Little Angels has no case study page yet, so its one mention is its YouTube channel link in the donation page article; nobody else associated with those organizations is automatically covered by it. A quote from someone whose okay hasn't been confirmed stays unpublished, even if the quote itself is real and on file. Love Aid Foundation's founder withdrew his own permission to be named (see section 8); his name must not reappear anywhere on the site without a fresh, explicit confirmation from him through Christopher.
- LLC status, DBA registration, certifications, UEI, or CAGE codes that are not yet actually granted. The LLC and DBA were still in formation as of August 2026. List nothing as pending that has no application on file.
- Anything about cryptocurrency, tokens, or blockchain other than the FAQ's explicit denial.

**Coming, but not yet claimable.** Christopher is building interactive knowledge archives, where a founder's recordings and writing become something people can ask questions of. This will eventually be central to the positioning. It does not go on the site until one exists and a client has agreed to it being shown. A brand must deliver before it promotes.

---

## 13. Before merging

Confirm every time:

- Does it read cleanly at 375px width?
- Is all text 18px or larger?
- Does every color pair meet the ratios in section 6?
- Would an 87 year old understand every word?
- Does the page still have exactly one goal and one action?


## Article pages (added Oct 28 2026, on direct request)
the article page renders, in order: breadcrumb, date and minutes to read (plus
"Updated" when set), title, "The short answer" box from `summary`, cover
image from `image`/`imageAlt`, the article, the author note, a link to The
Friday Letter signup, the booking button, and up to three more articles.
It also emits BlogPosting and BreadcrumbList JSON-LD and sets og:type
article and og:image from `image`. Cover images are 1200x630 JPGs in public/images/articles/, named after the
article file, with an 800-wide `-800.jpg` copy beside each for phones. Since
Dec 11 2026 (see "AI article covers" below) new covers are AI-made scenes;
the two older Friday Letter covers stay typographic brand cards.

**All three live articles now use `summary`, `image`, and `imageAlt`.** The
patch that built this layout shipped the three cover JPGs (named after the
original newsletter export filenames, e.g. `my-first-newsletter-truly.jpg`)
but didn't wire any article's front matter to them; that wiring was added
separately, matching each image to its article by content. Each `summary`
is pulled straight from that article's own already-published text, nothing
new claimed. **The cover images carry the original Friday Letter subject
line** ("My first newsletter, truly," "Is $3,000 a month too much?," "Count
connections, not views"), not the current, SEO-rewritten on-page `<h1>` text
(e.g. "How a Small Nonprofit Can Start on YouTube"). They read as a stylized
pull-quote under the headline rather than a mismatch, since both describe
the same piece, but if a future article adds its own cover image, match the
image's own text to that article's real `<h1>` to avoid drifting the two
further apart.

**News articles (added Nov 19 2026, on a direct brief).** "5 nonprofit dates
to know before January 1, 2027" (`nonprofit-dates-december-2026.md`) is the
first one. Its words are Christopher's own, used exactly as supplied. Four
optional front matter fields came with it, all handled in
`src/pages/articles/[slug].astro`: `titleTag` (the `<title>` when it differs
from the `<h1>`), `category` (written into the structured data as
`articleSection`), `schemaType` (`Article` here; every other article stays
`BlogPosting`), and `faq` (a `FAQPage` JSON-LD block that repeats the
questions shown on the page). `shareImage` sets the link-preview image only,
and only once its file exists in `public/`; until then the preview uses the
standard share card. Source links in a news article are plain HTML anchors
with `target="_blank"` and `rel="noopener"`. The `<!-- YOUTUBE_EMBED -->`
comment in that article marks where its video goes once Christopher sends
the link.

**PostHog (added Nov 19 2026, on direct request).** Loaded on every page from
`Base.astro`, right after Speed Insights, sending to its own PostHog project,
"The Web3 Family" (project 750488, US cloud), kept apart from the client
projects in the same PostHog account. The `phc_` token in the snippet is a
public project key, safe in page code. It sets cookies, like Clarity and
Google Analytics. Christopher asked directly whether it needed a cookie
banner and chose cookies plus a Privacy page paragraph over a banner or
cookie-free mode, the same call already made for Clarity and GA in section 9.
This makes PostHog a fifth external dependency on the list in section 9 and
widens the cookie exception there to three tools.

**Privacy choices banner and PostHog consent mode (added Nov 19 2026, on a
direct brief).** This replaces the earlier "cookies plus a Privacy page
paragraph" setup for PostHog only. PostHog now starts every visit quiet
(`cookieless_mode: 'on_reject'`, `disable_session_recording: true`): zero
cookies, zero events, zero recording until the visitor chooses. A bar at
the bottom of every page (`#consent-bar` in `Base.astro`) offers Accept and
Decline as two identical buttons, on purpose. Accept calls
`opt_in_capturing()` and `startSessionRecording()`; Decline calls
`opt_out_capturing()`, which keeps PostHog counting the visit cookie-free,
with replay off. The choice is saved in `localStorage` under `w3f_consent`,
a named, confirmed exception to the no-localStorage line in section 9, and
reapplied on every page once PostHog loads. The footer's "Privacy choices"
button (a real `<button>`, styled like the footer links) reopens the bar.
The PostHog project ("The Web3 Family", 750488) has cookieless counting
switched on (stateful) and keeps recordings for 30 days, which the Privacy
page states. The contact form and the newsletter form carry `ph-no-capture`,
and every input is masked in recordings. The banner copy is Christopher's,
word for word, including its "we"; the Privacy page section was adjusted to
the page's own first person "I". Clarity and Google Analytics still load
outside this banner, unchanged; bringing them under it needs its own
explicit request.

**W3F logo rollout (added Nov 20 2026, on a direct brief with a supplied logo
kit).** The kit lives in `public/brand/` exactly as supplied (`svg/`, `png/`,
`favicon/`, `print/`, plus the brand sheet). These files are final: use them
as they are, with their colors, crop, and proportions untouched. The header
shows `svg/W3F_logo_horizontal_fullcolor.svg` (`.brand-logo`, alt "The Web3 Family", linked to `/`; see the size rule
below) in place of the old globe
badge and the "Christopher Clarke / The Web3 Family" text beside it; the
horizontal version fits on a phone too, so the icon-only fallback stays
unused. The footer shows `svg/W3F_logo_horizontal_reversed.svg`
(`.footer-logo`) above the existing footer lines, which are unchanged. The
favicon and touch-icon links, `theme-color`, the Organization `logo`, and the
article publisher logo all point into `public/brand/`. The default link
preview image is `public/brand/og-default.png` (1200x630, Deep Green with the
reversed horizontal logo about 900px wide, rendered once from the supplied
SVG); it replaced `og-share-v2.jpg` as the sitewide default, and articles
keep their own images. `public/images/w3f-signature-logo.png` is a plain copy
of `png/W3F_logo_icon_fullcolor_2x.png`; Christopher's Gmail signature points
at that exact address, so keep the path and file name. The logo carries its
own tagline, "Nonprofits, found & funded"; that lives inside the logo art,
and the written descriptor elsewhere stays "Creative Studio for Nonprofits"
until Christopher asks for a change. The About and 404 pages carried no logo
before this and still carry none.

**Default font size, forever (Christopher's direct rule, Nov 20 2026).** The
first logo rollout shipped the header logo at 197px wide, and Christopher
called the lettering "way too small": "we need a default font size forever
for old people, keep that as part of the notes." So the 18px floor in section
7 is the standing default for every piece of text on this site, and it also
covers words that live inside a picture, the logo included. The name inside
the horizontal logo is about 8% of the logo's width tall, so the logo is
sized by width to keep that name near 18px or larger: `clamp(210px, 64vw,
250px)` on phones (240px wide on a 375px phone), 240px from 760px up, and
300px from 1100px up; the footer logo runs up to 300px. Keep the logo at
these sizes or larger. The small orange tagline line inside the logo art is
part of the supplied drawing and stays as drawn; a larger tagline needs a
new logo file from Christopher. When any new text, label, caption, or image
with words is added, size it to this floor first and ask before going under
it.

**"Privacy choices" in the footer is a plain link now** (`<a
href="#consent-bar">`), changed Nov 20 2026 after Christopher said its text
formatting looked off next to its neighbors. It was a `<button>` styled to
look like a link; as a real link it takes the exact footer link styling in
every browser. The script in `Base.astro` still opens the bar on click. The
`.footer-link-btn` CSS is gone.

**Known and still open:** between 760px and about 968px wide (a tablet held
upright), the desktop menu plus the logo run wider than the screen. The old
header did the same at those widths. A fix means showing the hamburger menu
up to about 1000px, which is a menu change and needs Christopher's yes.

**Ko-fi is off the support page (Nov 20 2026, Christopher's direct request).**
The "Already use Ko-fi? Tip me there." link is removed from
`src/pages/support.astro`. The page's tip buttons are real Stripe Payment
Links now (one "Pick your amount" button for giving once, and $10, $25, $50
a month), so the placeholder note in section 10 is history. Keep Ko-fi off
the site until Christopher asks for it back.

**Unlisted draft articles (added Nov 23 2026, on direct request).** An
article with `draft: true` in its front matter still gets its own page, and
it stays off the Articles list, the "More from The Friday Letter" links, and
the sitemap. Its page carries `noindex` and a dashed "Draft preview" note at
the top. Removing the `draft` line publishes it. `.draft-slot` (a dashed
forest box) marks a spot still waiting on something from Christopher; use it
on drafts only. Article tables are styled now too (`.prose table`): on a
phone a wide table scrolls sideways inside its own box, with text held at
18px.

"How Much Does a Nonprofit Website Cost in 2026?"
(`nonprofit-website-cost-2026.md`) is the first draft. It was rewritten on
Nov 24 2026 to Christopher's second version, word for word: each section
pairs "According to [source]" with "According to me," his own take. The one
change from his text: his sign-off's em dash ("— Christopher") became a line
break, per section 4. Published Nov 24 2026 on
Christopher's direct request ("launch the new article"): `draft: true` is
gone, so it is on the Articles page, the more-articles links, and the
sitemap. The article's own "Book a free 15-minute call" link sits
above the page's standard booking button, so the page carries two booking
links; ask Christopher before trimming either.

**Code notes removed (Nov 24 2026, Christopher's direct request).** Every
comment was stripped from the website's code files (`src/`, `api/`,
`astro.config.mjs`): CSS notes, JavaScript notes, HTML comments, and the `#`
notes in article front matter. A build before and after was compared page by
page, and the only difference was the removed notes. This file is now the
one place the reasoning lives, so keep explanations here and keep new code
free of comments. Two markers went with them: the `<!-- YOUTUBE_EMBED -->`
line in `nonprofit-dates-december-2026.md` (the video belongs right after
that article's opening italic line) and the note beside `draft: true` in
`nonprofit-website-cost-2026.md` (removing `draft: true` still publishes it).

**Homepage rebuild, Nov 25 2026 (Christopher's brief plus a visual mockup).**
The brief and mockup arrived as `W3F_homepage_update.zip`; the mockup is a
picture of the goal, so the page was rebuilt in this site's own classes and
18px text floor. This entry replaces the older homepage notes in sections 1
and 5 wherever they differ. Christopher reviewed a preview and approved it
the same day ("merge"), so it is live.

- **Offer and prices.** Trial (free for 2 weeks), Family Package ($495 a
  month, "Most popular"), Family Package + Coaching ($1,495 a month). The old
  $500, $1,500, and $3,000 packages are gone from the homepage and from the
  Organization `priceRange` (now "$495 - $1,495"). The two Friday Letter
  articles that mention $500 and $3,000 are Christopher's own dated words
  and stay as written until he says to change them.
- **The trial link lives in one place:** `src/site.ts`, `STRIPE_TRIAL_LINK`.
  It is empty until Christopher sends his real Stripe checkout link. While
  it is empty, every "Start free trial" button opens the Calendly booking
  popup, so every button still works. Paste the Stripe link there and every
  trial button on the site switches to it. Keep invented links out of it.
- **Section order:** hero, client quote (hidden for now), "Donors check your
  website before they give." (three cards), "Everything your nonprofit needs
  to be found and funded." (four cards with simple line icons, on his
  request), "Nonprofits we've worked with", "How it works" (three numbered
  steps), "Available Packages" (forest band, `id="booking"`), "Have
  Questions?", and a centered closing band, "Ready to be found and funded?".
  All copy is word for word from the brief, including its "we" and "us".
- **Hidden until Christopher supplies them** (each is one field at the top of
  `src/pages/index.astro`): the client quote and its Google reviews link
  (`clientQuote`), each client's result and person line (`result`, `person`
  in `clients`), and the answer to "Can I edit the site myself?" (an FAQ
  entry with an empty answer stays off the page and out of the FAQ data).
  Love Aid Foundation's `person` stays empty for good unless its founder
  gives fresh permission through Christopher (section 8).
- **Kept from the old page on purpose:** the weekday tiles and the orange
  squiggle on the package cards (Trial and Family Package show Monday to
  Thursday as dashed outlines, the Coaching card draws one squiggle at a
  time), the client logo watermarks on the three client cards, each client's
  existing one-line description, and the "Available Packages" and "Have
  Questions?" capital letters. The mockup shows the cards plainer; ask
  Christopher before removing any of these.
- **Client cards on the homepage** now end with a text link, "See the full
  story". The "Family Package" label from the mockup was removed on
  Christopher's direct request (Nov 25 2026); keep package names off the
  client cards. The cards on `/case-studies/`
  keep their "Click for more info" button, since the brief said to leave the
  case-study pages as they are.
- **Header and footer, on every page:** the orange header button reads "Start
  free trial" (its text is charcoal now, matching the 5.08:1 contrast in
  section 6). The footer button reads "Start free trial" and the footer has
  Instagram and Facebook text links. Buttons inside other pages still read
  "Schedule your call today". The header stays in the normal page flow; the
  brief asked for a sticky header and also asked to keep the header working
  as it does today, and a fixed header would cover about an eighth of a
  phone screen, so this waits on Christopher's call.
- **Backgrounds:** the faded logo textures live in `public/brand/textures/`.
  They show on the hero from 1200px wide, and on the package band and footer
  from 760px wide, so words on a phone sit on a clean ground.
- **New tokens:** `--cream-light` (#fbf6f0, card fill; muted text on it is
  10.59:1) and `--land` (#1c6a50, checkmarks; 5.53:1 on cream).
- **Homepage title and description** are the brief's. A `FAQPage` data block
  on the homepage repeats the visible questions.
- **Checked:** zero sideways scroll at 320px and 390px, the headline is 38px
  on a phone, Lighthouse accessibility 100 and SEO 100, performance 99 on
  desktop and 87 on a simulated phone (the old homepage scored 86 in the
  same test; fonts and the Calendly styles are the slow part). The copy
  says "Cancel before day 14" on the Trial card and "billing starts on day
  15" in the FAQ; ask Christopher which day is right.

**Typography, Direction 1 "Warm Civic" (Nov 30 2026, Christopher's choice
from the W3F Type System artifact).** Lora and Inter are gone from the site.
Public Sans carries headlines (800, line-height 1.08, tracking -0.025em on
h1, balanced line breaks) and all body and label text. IBM Plex Mono 600
with tabular lining numbers carries prices and stats: the package prices,
the weekday tiles, step numbers, timeline numbers, and `.stat-num`. A price
that is a word ("Free") stays in Public Sans via `.fig-word`. Both fonts are
free and self-hosted through `@fontsource-variable/public-sans` and
`@fontsource/ibm-plex-mono` (imported in `Base.astro`), so Google Fonts is
off the external dependency list in section 9. The stacks live in
`--font-display`, `--font-body`, and `--font-mono` in `src/styles.css`. The
artifact's smaller sizes (13 to 16px) were held at the 18px floor. GT
America and MCKL Fort are paid upgrades from the artifact's Direction 2 and
stay off the site unless Christopher buys them and asks.

**Header button reads "Book a call" (Nov 30 2026, Christopher's direct
request).** The orange button at the top right of every page, in both the
desktop menu and the phone menu, now says "Book a call" and opens the
Calendly booking popup (`callLink` in `src/site.ts`). The footer button and
the homepage trial buttons still say "Start free trial" and follow
`trialLink`.

**Privacy bar removed (Nov 30 2026, Christopher's direct request: "I hate
that privacy bar, can we remove it?").** The Accept/Decline bar, its script,
its CSS, and the footer's "Privacy choices" link are gone from every page.
This replaces the Nov 19 consent-banner setup above. PostHog now runs in
`cookieless_mode: 'always'` with `disable_session_recording: true`: it counts
every visit anonymously, sets zero cookies, and records zero sessions, so
every visitor shows up in the count. Microsoft Clarity stays the one session
recording tool. The `w3f_consent` localStorage key is retired. The reasoning
given to Christopher (general guidance, with a lawyer as the final word): the
CCPA's size thresholds leave a one-person studio outside it, EU cookie rules
matter little for an LA audience, and the one real exposure, California
lawsuits over session recordings, sits with recording tools, which is why
PostHog's recordings went off with the bar. The Privacy page's PostHog
paragraph was rewritten to match. Bringing a bar back, or putting Clarity
and Google Analytics behind one, needs its own explicit request.

**Client work section redesign (Dec 1 2026, Christopher's brief in the
"Client Work Section" artifact).** The homepage "Nonprofits we've worked
with" band now shows each client as a screenshot card: a small browser frame
holding a real screenshot of the client's live homepage
(`public/clients/loveaid.jpg`, `askgpop.jpg`, `rapfrogs.jpg`, plus `-800`
versions for phones, all from the screenshots Christopher supplied), a green
tag line, the client name, a one-line description, "See the full story"
(to the real `/case-studies/` page), and the client's own site. The heading
carries an orange underline under "worked with" in place of the usual short
orange bar, with the line "Real sites, built and kept fresh one Friday at a
time." All copy is Christopher's, word for word. Classes are `.work-*` in
`src/styles.css`; on desktop the three cards line up row by row through CSS
subgrid. Text in the design that was set at 11.5 to 16.5px runs at 18px here,
per the font-size rule. The old homepage card fields (`result`, `person`) and
their CSS (`.card-result`, `.card-meta`, `.card-btn--link`) are gone; the
`/case-studies/` index keeps its own cards, watermarks and orange top borders
included, untouched.

**Cost guide merge and the Family Newsletter (Dec 1 2026, Christopher's
"Articles This Week" brief).** The two website-cost articles are one guide
now: `src/content/articles/nonprofit-website-cost.md` at
`/articles/nonprofit-website-cost/` (no year in the address; the year stays
in the title). The Oct 17 Friday Letter piece about the old $500 and $3,000
pricing is retired, along with its cover image. `vercel.json` sends four old
addresses there permanently: `/articles/nonprofit-website-cost-2026` and
`/articles/how-much-should-a-small-nonprofit-spend-on-a-website`, each with
and without the trailing slash. The guide carries `updated: 2026-12-01`, its
facts were re-verified by Christopher on Dec 1 2026, and only the lines his
brief listed changed: the Family Package at $495 a month, a homepage link
under that paragraph, Project Cost Estimator's typical costs and monthly
running cost, the new HyperArts figures, TechSoup and Squarespace replacing
The Nonprofit Guide, Stripe's 2.2% plus 30 cents rate, a donation fee table,
three FAQ entries, and a six-item source list. The newsletter is now the
Family Newsletter everywhere a reader sees it (the footer signup, the
article page lines and Blog schema, the 404 card, and the two remaining
newsletter articles). The two cover images still read "The Friday Letter"
inside the art, and their alt text describes that art as it is.

**Two drafts waiting on Christopher's words (Dec 1 2026).**
`nonprofit-donation-page.md` (planned for Fri Dec 4) and
`free-tools-for-nonprofits.md` (planned for Fri Dec 11) carry
`draft: true`. Every "According to [source]" line, link, and source is his,
word for word. Each "[Your words ...]" and "[Your sign-off]" spot sits in
its own `.draft-slot` box, with any link that followed it moved to the next
paragraph. When he sends his lines, put each one back into the "According
to me" paragraph, rejoin the link, and remove `draft: true` only for the
article he names.

**Content plan folder (Dec 2 2026, Christopher's direct request: "set up my
December and toss it all in my GitHub repo for safe storage").** Monthly
content plans live in `content-plan/`, one folder per month
(`content-plan/2026-12/`): `calendar.md` (what publishes when), `fact-bank.md`
(every verified fact with its source, by ID), `leave-out.md` (popular stats
that stay off the site), `before-publishing.md` (holds and fixes), and
`videos.md`. The folder sits outside `src/`, so Astro never builds it and
none of it reaches the site. When writing an article from the plan, take
facts only from that month's `fact-bank.md`, cite the source in the article,
and keep everything in `leave-out.md` off the page. Christopher's own words
rule still applies: the plan gives topics and facts, and his "According to
me" lines still come from him.

**"From The Web3 Family" label and the two drafts filled in (Dec 2 2026,
Christopher's "Article Answers" brief).** Every "According to me:" label in
the articles now reads **From The Web3 Family:** with the small W3F icon
(`public/brand/svg/W3F_logo_icon_fullcolor.svg`, 28px, `alt=""` since the
words name the brand) right before it, so his take reads as the brand's and
the logo is recognized. One shared class, `.from-w3f` in `src/styles.css`,
keeps the icon and words on one line at 18px, bold, forest. It applies in
`nonprofit-website-cost.md` (label only), `nonprofit-donation-page.md`, and
`free-tools-for-nonprofits.md`. The "According to [source]" labels stay as
they are. Both drafts now carry his own answers, written in "we" on his
request, and end with the sign-off "Try us out." plus the free-trial link and
phone line. `nonprofit-donation-page.md` is published (dated Dec 4 2026).
`free-tools-for-nonprofits.md` keeps `draft: true` until the Zeffy, Stripe,
Canva, and YouTube Nonprofit Program facts are re-checked on each vendor's own
page (`content-plan/2026-12/before-publishing.md`). In the free tools draft,
the Zeffy answer itself links to the donation page article, so the separate
"Read ..." line that used to follow that box was dropped to avoid the same
link twice. His answers are saved word for word in `content-plan/answers.md`.
School of Little Angels is linked in the donation article's YouTube answer on
his direct request. He confirmed on Dec 3 2026 that the school is cleared to
be named, and section 12's list now includes it.

**The site speaks as "we" (Dec 2 2026, Christopher's direct request: "we for
everything, since it's not me anymore").** Section 4's default is now first
person plural. Switched to "we/us/our": the footer newsletter signup, the
contact page (subhead, calendar card, form label, sent message), the 404 page
cards and heading, the support page's "Our business phone line," the About
page's intro and its "What we do" and "Nonprofits we work with" headings, the
subscribed and subscribe-error pages, the homepage FAQ question "What do you
need from us?", the Privacy page, the three case study openers ("We built
..."), the "From The Web3 Family" paragraphs in the cost guide (plus its "See
our packages" line), and the two new articles' descriptions and "our guide"
line. Kept in "I" on purpose: the About page's personal story, work history,
and "Where to find me"; every "Hi, I'm Christopher..." author note on the
articles, case studies, and support page; the client quote on the Love Aid
Foundation page; reader-voice lines like "How Do I Set Up..." and "Can I edit
the site myself?"; the cost guide's "I've been building websites for 20
years" (a fact about Christopher, since the studio itself began in 2024) and
its sign-off ("I'd love to hear about your mission... call or text me"),
which sits outside the "From The Web3 Family" paragraphs; and the dated
newsletter letters (YouTube, Oct 9; Impact, Oct 23) and the Dec dates news
article. Each of those waits on his call.

**Booking and trial clicks are tagged for PostHog (Dec 3 2026, Christopher's
direct request).** Every "Book a call" link carries
`data-ph-capture-attribute-cta="book_call"` and every "Start free trial" link
carries `data-ph-capture-attribute-cta="start_trial"`. PostHog's autocapture
reads these as a `cta` property on each click, so a click on either button
counts as real interest, the clearest sign of a real visitor. They come from
`callLink` and `trialLink` in `src/site.ts`, plus the three hand-written
booking links in `CallButton.astro`, `about.astro` and `contact.astro`. They
are plain HTML attributes and add no script. Any new booking or trial button
gets the same attribute.

**Finished bookings are counted in PostHog (Jan 1 2027, Christopher's direct
request).** Taps showed interest only, so a small inline script in
`Base.astro` listens for Calendly's own "event scheduled" message from the
popup and sends PostHog one `call_booked` event with the button's `cta` and
`placement`. It sends zero names, emails or meeting details, and accepts the
message only from calendly.com. This script is a named exception to the
zero-JavaScript rule in section 9. Bookings made from a Calendly link in an
email or on social media happen away from the site, so they stay uncounted
here. To see where a booker came from, look up the first page view of the same
visitor that day. The Privacy page's PostHog paragraph says bookings are
counted.

**Homepage: seven sections, each used once, and the phone bottom bar (Dec 6
to Dec 8 2026, Christopher's "W3F Site Update Build Brief", approved by him on
Dec 6 and Dec 7).** This replaces the Nov 25 section order, the "portrait
before any claim" order in section 5 item 2, and the "no sticky elements"
notes in section 10. Why, per the brief: half of phone visitors stop around
41% of the page, so price, proof, and the button sit in the first stretch,
and repeating one action beats offering several different ones. The order:
1. **Hero:** a portrait row (`.hero-who`: the portrait as a 56px circle with
   a forest ring, "Christopher Clarke" in bold, "Creative Studio for
   Nonprofits" in rust); "Websites and donation pages for small
   nonprofits." (34px on phones); "$495/mo" in IBM Plex Mono then "after a
   free 2-week trial. A finished piece every Friday."; ONE full-width orange
   "Book a free 15-minute call" (`callLink`, `book_call`, placement `hero`);
   and "A free chat with Christopher. Card details stay with you." No phone
   line and no chips: the bottom bar's Call button covers the phone. Phone
   header padding is 12px. (A Dec 7 version had three small client
   screenshots in the hero; the Dec 8 brief moved the client work to section
   2 instead.)
2. **Nonprofits we've worked with:** the `.work-*` screenshot cards, moved up.
   On phones each screenshot is 160px tall.
3. **Available Packages** (`id="booking"`), moved up. The Trial card keeps
   "Start free trial" (`start_trial`); the Family Package and Coaching cards
   both say "Book a free 15-minute call" (`book_call`). The "Need more
   one-on-one time?" box stays.
4. **What we build:** the four service cards, reworded: Website "Built to
   earn donor, partner, and funder trust at first glance."; Donation page
   "Clear, one-tap giving that helps supporters finish every gift."; Deck and
   brand book "Grant-ready materials funders and partners take seriously.";
   Videos "Warm, clear stories ready for your website and social channels.";
   plus "Everything is saved to your nonprofit's own Google Drive." This
   absorbs the old "Donors check your website before they give." section,
   which is gone.
5. **How it works** (on the `.band` ground for alternation): "Book a free
   15-minute call" / "Tell us about your mission."; "Your first piece arrives
   Friday" / "A finished page, deck, or video in your inbox."; "Keep going
   month to month" / "Stay as long as it's working for you."; then a 48px
   portrait beside "Hi, I'm Christopher. You text or call, and I pick up."
   (`.steps-note`).
6. **Have Questions?:** four answers (free trial, who owns the website,
   cancelling, Web3 meaning), with the `FAQPage` data matching. "What do you
   need from us?" left the homepage; /founders/ already ends with it.
7. **Closing band:** "Ready to be found and funded?", "Two weeks free. A
   finished piece every Friday.", the same orange "Book a free 15-minute
   call" (placement `closing`), and "Or call or text Christopher: (310)
   703-6003". Then the footer, as it is.
Removed from the homepage: the "Hi, I'm Christopher" card, the "What it
costs" card, the standalone Love Aid Foundation card, the "Donors check your
website" section, and the closing "Start your 2-week free trial" button.
`.founder-card` and `.price-peek` stay in `src/styles.css` for /start/ and
/founders/.
- **Homepage copy, "Share your nonprofit's mission" (Dec 8 2026, approved by
  Christopher on Dec 7; the headline and subhead are his own words; this copy
  wins over the section text above wherever they differ, and it replaces the
  locked headline in section 5).** Every line points back to one idea: we
  help founders share their nonprofit's mission. It replaced a same-day "You
  can see it" draft. Written with one thought per sentence, plain words, real
  objects (a link, a phone, an inbox), hand verbs (send, tap, post, hand), few
  commas, and zero long dashes. Used exactly as written:
  - Hero: the portrait row links to `/about/`; H1 "We help you share your
    nonprofit's mission."; subhead "With progress shared to you and your team
    every Friday."; "$495/mo" (IBM Plex Mono) "after a free 2-week trial.";
    button "Book a free 15-minute call" (`book_call`, placement `hero`);
    under it "Talk with Christopher about your mission. It's free."
  - Nonprofits we've worked with: subline "These founders share their
    missions with these sites every day." On a 390px phone "See the full
    story" and the client's site link share one line (`.link-arrow` keeps the
    arrows snug); on narrower phones the pair wraps.
  - Available Packages: intro line "Pick how much help you want. Stay month to
    month and keep everything we make." Card copy unchanged.
  - "Everything you need to share your mission": six cards
    (`.info-cards--six`, 3 x 2 on desktop): Website "Send people one link that
    tells your whole story."; Donation page "Supporters tap give and finish
    their gift in seconds."; App (phone-outline icon) "Put your program right
    on people's phones."; Social media posts (speech-bubble icon) "Post every
    week so supporters see what you're doing."; Videos "Share your story in
    your own voice."; Deck and brand book "Hand funders something you're proud
    of."; then "Everything lives in your nonprofit's own Google Drive."
  - How it works: "Tell us your mission." / "Book a free 15-minute call and
    tell us what you want people to know."; "Get something to share every
    Friday." / "A finished page or video or post shows up in your inbox.";
    "Keep sharing month to month." / "Every Friday adds to the last so more
    people see your mission."; then a three-stop timeline in the case-study
    timeline style (`.log-timeline.stops-timeline`, stacked on phones, across
    on desktop): Week one "You text your board a link to your new home page.",
    Month one "A donor asks about your work and you send them one link.",
    Month six "People find your mission on your site and in their feed every
    week."; then the 48px portrait line "Hi, I'm Christopher. Text or call me
    anytime and I'll pick up."
  - Have Questions?: "How does the free trial work?", "What do you need from
    me?" ("Just your thoughts. You tell us your mission and we handle the
    rest."), "Who owns what you make?", "How does cancelling work?", with the
    `FAQPage` data matching. "What does the Web3 in Web3 Family mean?" moved to
    the About page, as its own short section before "Let's talk about your
    mission".
  - Closing band: "Ready to share your mission?", "Two weeks free and
    something new to share every Friday.", "Book a free 15-minute call"
    (placement `closing`), and "Or call or text Christopher at (310)
    703-6003".
  - Buttons across the site: the header button (desktop and phone menu) reads
    "Book a free call"; the footer button reads "Book a free call" (`callLink`,
    placement `footer`) in place of "Start free trial". "Start free trial" now
    lives only on the Trial package card.
- **Dec 9 2026 edits (Christopher's direct request, over the copy above):**
  the line under his name in the hero reads "Creative studio for your
  nonprofit" (hero only; the footer, `<title>`, and schema keep "Creative
  Studio for Nonprofits"); the line under the hero button reads "Talk with me
  about your mission. It's free."; the client band heading reads "Nonprofits
  we're working with." (he typed "Nonprofit's", read as the same stray
  apostrophe fixed once before in section 5); and the whole "How it works"
  section (three steps, the Week one / Month one / Month six timeline, and the
  portrait line) is gone, with its CSS (`.steps`, `.stops-timeline`,
  `.steps-note`, `.steps-photo`). The six build cards now sit on the `.band`
  ground so the page still alternates: hero, band, ink, band, plain, band.
  Same day, a second round: the hero line is title case, "Creative Studio
  for Your Nonprofit"; the orange underline covers "we're working with." in
  the client heading; and a spacing pass made every section symmetric. Each
  content section has 48px above and below its content on phones and 96px
  from 760px up (`--gap`); the hero has 24px on phones and 64px from 760px
  up, kept tighter so the button stays on the first screen. The build cards
  had lost their top padding (`.section-tight`, made for a section that
  follows one of the same color) and sat flush against the forest packages
  band; that class is gone. The closing line under the last button no longer
  adds 14px of extra space at the bottom.
- **Phone bottom bar** (`.mobile-bar` in `Base.astro`, every page, below
  760px only): "Book a free call" (orange, two thirds, `callLink`,
  `book_call`, placement `bottom_bar`) and "Call" with a phone icon (one
  third, `tel:`, `call_tap`, placement `bottom_bar`). 56px buttons. On the
  homepage it stays hidden while the hero button or the closing button is on
  screen (each carries `data-hides-bar`), so only one booking button shows at
  a time; on every other page it appears after the first screen of
  scrolling. It also hides while any form field has focus, so it never
  covers what someone types (WCAG 2.4.11), and `html` carries
  `scroll-padding-bottom` equal to its height. It slides with a 200ms
  transform, which the sitewide `prefers-reduced-motion` rule turns off.
  Hidden, it carries `inert`, so it leaves the tab order. The footer has
  extra bottom padding on phones so its last line sits above the bar.
  Christopher approved this sticky bar directly; any other sticky element
  still needs its own request.
- **The bar's script is a named exception to the zero-JavaScript rule in
  section 9**, approved by Christopher on Dec 7 2026: one small inline
  `IntersectionObserver` script right after the bar in `Base.astro`. Without
  JavaScript the bar simply stays visible. No other page script comes with it.
- **Click tracking:** every `tel:` and `sms:` link on the site carries
  `data-ph-capture-attribute-cta="call_tap"` (bottom bar, footer, the shared
  call buttons, About, Support, 404, Privacy, Contact), since phone taps count
  as real interest. Booking buttons also carry
  `data-ph-capture-attribute-placement`: `hero`, `closing`, and `bottom_bar`,
  so PostHog can show which spot gets used. Any new phone, text, or booking
  link gets the same attributes.

**Client preview pages (Dec 8 2026, Christopher's direct request).**
`/preview/once-safe/` (`public/preview/once-safe/index.html`, a static page
with its own photos and video) shows Once Safe Foundation the short and its
four draft articles as tabs (Short first and open by default; the keyword tab
was removed on Dec 9 on Christopher's request), in Once Safe's own purple,
with the W3F logo at the top. It is a private review page: `noindex` in the
page and an `X-Robots-Tag` header for `/preview/*` in `vercel.json`, out of
the sitemap, linked from nowhere; Christopher sends the link himself. Since it
shows Once Safe's name only to Once Safe, it sits outside the section 12 rule
about naming clients in public. A fixed bar at the bottom asks "What do you
think?" with two plain email links, "I like it" and "Can you switch it up?",
each opening the visitor's email app with a message to
christopher@theweb3family.com already filled in. Christopher asked for plain
email links only (no form service, so nothing arrives unless the client sends
it). The page's small inline scripts (tabs, copy buttons) are a named
exception to the zero-JavaScript rule for preview pages. Wide tables scroll
inside their own box on phones. The short carries a poster thumbnail
(`video/short-thumbnail.jpg`, 1080x1920: the boardwalk sunrise photo, "3 signs
your therapist crossed a line" in Public Sans, a Once Safe purple label, and
"20 seconds" and oncesafe.org kept above the player controls). For a new
client preview, copy the folder and change the content and colors.

**One simple price line (Dec 11 2026, Christopher's direct request).** The
site shows one price line everywhere: "Plans start at $495 a month, with a
free 2-week trial." The full package details are saved for the 15-minute
call. On the homepage, one forest band (`id="booking"`) holds one cream card,
"What it costs" (`.cost-card`): the price line, the weekday tiles, four
checkmarks (a finished piece every Friday; websites, donation pages, decks,
brand books, and videos; everything saved to your own Google Drive; month to
month, billing starts on day 15), and the trial button with the phone line.
This replaces the Trial, Family Package, and Family Package + Coaching cards,
the "Need more one-on-one time?" box, and the "Pick how much help you want"
intro line; their CSS (`.price-card*`, `.price-badge`, `.price-figure`,
`.price-sq` and its squiggle animation, `.price-more`, `.btn-cream`,
`.packages-intro`) is removed. The hero's price line reads the same.
The trial wording is "billing starts on day 15" everywhere, so the old
"Cancel before day 14" line is gone, and the homepage FAQ answer now opens
"You get two weeks free." The Organization schema `priceRange` is "From
$495". Every trial button reads "Start my free 2-week trial" (header, phone
menu, footer, and the price blocks), with "2-week" wrapped in `<span class="nowrap">`
so it stays on one line. (A true non-breaking hyphen, `&#8209;`, was tried
first: Public Sans has no glyph for it, so the browser drew that one
character in a fallback font.) The price blocks use one shared component,
`src/components/TrialCta.astro` (inside `src/components/CostCard.astro`, the whole "What it costs" card): the trial button, then "or call or text
(310) 703-6003". While `STRIPE_TRIAL_LINK` in `src/site.ts` is empty, that
is the only button, since the trial button opens the Calendly popup until
then. Once the Stripe link is pasted there, a small "Book a free 15-minute
call" link appears under the trial button in every price block and in the
footer, with no other edit. The hero button, the closing band button, and
the phone bottom bar still read "Book a free 15-minute call."

**Scheduled publishing (Dec 10 2026, Christopher's direct request).**
`.github/workflows/scheduled-publish.yml` runs every 12 hours (midnight and
noon UTC, which is 4 PM and 4 AM Pacific) and can also be run by hand from
the Actions tab. It merges every open, non-draft pull request that carries
the `scheduled-publish` label once the date on its `Publish on: YYYY-MM-DD`
line (in the pull request description, Pacific time) has arrived. Merging to
main deploys through Vercel as usual, so a scheduled article goes live about
4 AM Pacific on its date. One article goes in one pull request, and each
article's `date` front matter matches its publish date. To hold an article,
remove the label or turn the pull request into a draft. To publish one early,
merge it by hand.

**Client heading and wide cost card (Dec 22 2026, Christopher's direct
requests).** The homepage client heading reads "Some of the nonprofits we work
with" (underline on "we work with"), since he wanted it clear that these three
are a sample ("make clear it's not all... maybe 'some'"). The `/case-studies/`
heading and the footer label keep their own wording until he asks. He chose
the single "What it costs" card over a two-card layout because "Plans start
at" hints at more, and the $1,495 Coaching price stays off the homepage. On
his note that the card needed to be longer, the homepage card now spans the
full content width from 900px up (`wide` on `CostCard.astro`,
`.cost-card--wide`): price line, weekday tiles and trial button on the left,
the four checkmarks on the right behind a hair rule. Phones keep the stacked
card. Other placements of `CostCard` stay narrow unless they pass `wide`.

**The cost card heading reads "Pricing" (Dec 22 2026, Christopher's direct
request: "just say 'Pricing'").** It replaced "What it costs" on the card in
`CostCard.astro`. Earlier notes that call it the "What it costs" card mean
this same card.

**AI article covers and image SEO (Dec 11 2026, Christopher's direct request:
"we need images for my articles... sitemap and all that, articles need to be
ranked").** Article covers are now warm documentary-style scenes made with
Seedream 5.5 on WaveSpeed (about 2 cents each) in the brand colors, replacing
the typographic-card rule for new articles. This is a named exception to
section 3's "no stock photography" and "the portrait is the only photograph"
rules, scoped to article covers only: the homepage, About, case studies,
contact and support pages keep real photos and real client screenshots, and
no AI image ever shows a real client, Christopher, his studio, or a fake
testimonial. On Christopher's direct request (Dec 11 2026), covers carry no AI
caption or label. Each cover is 1200x630 (Google Discover
and link previews) plus an 800-wide `-800.jpg` copy that phones load through
`srcset`; both stay near or under 100 KB and 50 KB. Check every cover at full
size before it ships: AI text often comes out garbled, so keep on-screen words
to one or two quoted words, or none. The article page now marks the cover
`fetchpriority="high"`, gives the schema image as an ImageObject (1200x630), and sends `og:image:width`/`height`; every indexable page
sends `robots: index, follow, max-image-preview:large`; and the sitemap lists
each article's cover under `image:image` and uses `updated` as `lastmod` when
it is set.

**Covers show the reader (Dec 27 2026, Christopher's direct request: "I want
them to look more like the people who will be reading").** Every article cover
shows the article's topic and a person like the founder reading it: 60 or
older, capable, busy with the task the article is about, in a lived-in home,
office or community space, with a mix of backgrounds and genders across the
set. Keep the whole head in frame and turn screens away from the camera.
Seven covers were remade this way: donation receipt, December dates, donation
page, website builder, thank-you letter, YouTube, and measuring impact. The
last two replaced the old typographic "Friday Letter" cards.
Same day, second round ("camera aware... they aren't paid actors"): all 12
covers now look like a friend's snapshot. The person has paused mid-task,
looks straight into the camera, and is proud, a little bashful and happy.
Give each person a different expression, with uneven smiles and real skin.
These people are AI-made, so the pictures stay on article covers, and their
captions, alt text and nearby words describe the scene only. Calling any of
them a client, or pairing one with a quote or review, would be a fake
testimonial (section 12). Real client photos are welcome once they exist.
Christopher's rule for where they go (Dec 27 2026): "They're more like stock
photos, so go ahead and post them where necessary. Not where the clients
are." They show on each article and beside each title on `/articles/`. Keep
them off every section or page that shows clients: the homepage client cards,
the case studies, and anything near a client quote or the Google rating.
The website examples article is about three real clients, so its cover is a
picture of their real homepages from `public/clients/`.

**Case study pages brought up to Dec 18 2026 (Dec 22 2026, Christopher's
direct request: "build the right shit" from his EOW emails).** Each weekly
timeline now runs through Dec 18 2026, one line per week, written from his
own Friday EOW emails (Aug 28 to Dec 18). Each page also has a hero card
(`src/components/CaseHero.astro`, `.case-hero` in `src/styles.css`): the
client's site screenshot from `public/clients/` on the left and a plain text
list, "What we look after, every week," of the sites, channels and phone
line we run. Text labels only; social logos and a pop-up viewer from the Dec
17 plan wait on Christopher's yes. Titles and descriptions follow
`research/case-study-keywords.md`; the H1s are unchanged. Kept off the
pages on purpose: YouTube and social growth numbers (his Dec 17 call), the
Love Aid founder's name, team members' names and quotes, legal, money and
grant details. One number is on the Love Aid page: Google showed its pages
404 times in the week of Dec 10 to 16, up from 111, from that week's EOW.
Ask G-Pop's page still says "ten-track album" while the EOW stats call the
YouTube upload "Full Album (6 Tracks)"; ask Christopher which is right.
The Love Aid and Ask G-Pop screenshots predate their Dec 11 redesigns and
need fresh captures.

**"See the work" galleries on the case study pages (Dec 22 2026,
Christopher's direct request: "I just want to show more... all their assets
everywhere").** Each case study page now has a gallery
(`src/components/CaseGallery.astro`, `.case-gallery` in `src/styles.css`)
between the two-column split and the booking button: pictures of the
client's web pages, videos and short videos, each a plain link that opens
the real thing in a new tab. Pictures live in `public/clients/work/`, named
after the YouTube video id or the page. This is a named exception to "the
portrait is the only photograph," scoped to client work shown as work, the
same footing as the homepage screenshot cards. Zero JavaScript, text at
18px. The three hero screenshots in `public/clients/` were retaken the
same day, so the homepage cards show the current sites too. Left out on
purpose: the loveaid.tv screenshot (it shows other artists' music video
covers), the Rap Frogs preview video (it carries a tool watermark), and
channel-page screenshots. Still to add once the files and each client's
okay are in hand: the Rap Frogs flyer, the Ask G-Pop brand book and
business card, and Instagram, Facebook and LinkedIn posts.

**Client type strip and weekly timeline removed from the case study pages
(Dec 22 2026, Christopher's direct request: "we don't need client type on
there, and we don't need the timeline").** This replaces the timeline notes
in section 10 and the Dec 22 timeline entry above. Each page now runs:
breadcrumb, name, headline, opening line, hero card, "See the work"
gallery, "Here is what landed" beside "Sound familiar?", the one booking
button, "What this proves," Christopher's note, and the links to the other
case studies. The `.log-timeline*` and `.case-fact*` CSS is gone. The
week-by-week lines written from the EOW emails remain in git history
(commit 0940084) for reuse in articles or reports.

**Case studies speak in the present tense (Dec 22 2026, Christopher's
direct note: "these are my active clients... kept in mind for tense, and
don't be redundant").** All three clients are active, so each page says "we
build and run," "every Friday," and "so far." The list heading reads "What
we've made together so far." Each thing appears once per page: sites,
channels and the phone line live in the hero card, videos and pages in the
gallery, and the checklist holds only what a picture leaves out (decks,
plans, the app, the trademark, the flyer). The "See [client] live at"
line under the opening sentence is gone, since the hero card links the
site. This replaces the "We built ..." opener rule in section 10.

**Case study trims (Dec 22 2026, Christopher's direct notes).** Ask G-Pop's
one address is askgpop.com, everywhere on this site: the case study, the
homepage card, the case-studies card, the footer link and the website
examples article. Keep askgpop.online off the site. The "Immigrants Become
Millionaires" short is off the Ask G-Pop gallery. The Love Aid music video
("Unconditional Love") and teaser ("Why We're Building This") are off the
Love Aid gallery, since the studio made neither. Show only work the studio
made. Each checklist is cut to its three or four strongest lines, following
`research/case-study-deep-research-report.md`: lead with the outcome, show
real before-and-after shifts, and keep the page short.

**Site structure pass (Dec 27 2026, Christopher's direct request: "You
frigging help me. How should the dang site be structured").** Based on a
walk through all 22 sitemap pages as eight kinds of visitor, DataForSEO, and
four competitor pages. Built on a preview; it goes live only on his "merge."
- The homepage H1 says what we do, "Websites and donation pages for small
  nonprofits.", and "We help you share your mission" moved to the subhead.
- The price match is public, from his own words ("I'll match whatever market
  price is"): "Tight budget? Show us any quote and we'll match it." He also
  said he would work for free. That stays off the page (section 12) and is
  offered on the call.
- `/nonprofit-website-design-los-angeles/` is the Los Angeles search page,
  linked from the homepage and the footer and kept out of the menu.
- The client cards live in `src/components/WorkGrid.astro`, shared by both.
- The trial wording says it starts with a 15-minute call while
  `STRIPE_TRIAL_LINK` is empty. Update the homepage FAQ when it is filled.
- The Love Aid quote on the homepage carries title and organization only.
  The Google link says the rating and leaves reviewers' names and words off,
  since written permission from them is still needed.
- `thank-you-letter-to-donors.md` now holds three letters to copy.

**Behind-the-scenes SEO fixes (Jan 1 2027, Christopher's direct request: "Do
your thing").** From the full review in `research/seo-plan-2027-01.md`. The
words on the pages stay as they were.
- Each article picks its own "More from the Family Newsletter" links with an
  optional `related` list of article file names in its front matter. An
  article without one shows the newest three. Drafts are always skipped.
- The cost guide's hidden `faq` data is gone: those questions never showed on
  the page. Use `faq` only when the page shows the same questions.
- The receipt and thank-you articles carry a shorter search title
  (`titleTag`); their headings are unchanged.
- The homepage data adds a `WebSite` block, says "a creative studio for
  nonprofits" in place of "one-person", and lists Los Angeles, Inglewood and
  the United States as areas served.
- Article author data and the name in the author note link to `/about/`.
- The sitemap leaves `lastmod` off fixed pages, since the build time was a
  false date. `/articles/` uses its newest article's date.
- The contact page fits phones down to 320px wide.
- Still waiting on Christopher: the $200 website line in the cost guide
  against the $495 plan, page titles, and the content changes in the plan.
