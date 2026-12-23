# Case study hero with client socials

Saved Dec 17 2026 from Christopher's voice note. Plan only; nothing is built yet.

## What Christopher asked for

- The case study (portfolio) pages show what we manage for each client.
- Growth numbers for the YouTube channels stay off the site until the
  channels grow fast.
- Each case study page opens with a hero card:
  - Left: a screenshot of the client's website.
  - Bottom left of the card: a row of the client's social accounts
    (Facebook, Instagram, YouTube, and so on), each showing that we manage
    it, with a screenshot of the profile banner where it helps.
- Clicking the website or a social account opens it in a window on our
  page (an iframe in a pop-up), so visitors stay on theweb3family.com.

## Notes before building

- **Social logos vs. the "no icon sets" rule.** CLAUDE.md section 3 says
  "Icon sets. Checkmarks and numbers only." Social logos are an icon set,
  so this needs Christopher's yes as a named exception, scoped to the case
  study hero. Plain text labels ("YouTube", "Instagram") are the fallback.
- **Many sites refuse to load inside another site's window.** Facebook,
  Instagram, YouTube channel pages, TikTok and X block it. What works:
  - YouTube: an embedded video or playlist plays in the pop-up.
  - Client websites we built on Vercel: these load in the pop-up, as long
    as their own security settings allow it (check each one).
  - Everything else: the pop-up shows the banner screenshot with an
    "Open on Instagram" button that opens a new tab.
- **The pop-up adds JavaScript.** It becomes a named, page-scoped
  exception to the zero-JavaScript rule, like the checkup page. It needs a
  close button, the Escape key, focus kept inside, and 18px text.
- **Screenshots are client work, so they stay within section 8 and 12.**
  Love Aid Foundation's founder's name and face stay off the site. Check
  each banner screenshot for people's names or faces before it goes up.
- **Second photo rule.** Screenshots of client sites already appear on the
  homepage cards, so this follows that pattern.

## Known client accounts (from the repo)

| Client | Website | Socials on file |
| --- | --- | --- |
| Love Aid Foundation | loveaid.foundation | youtube.com/@loveaid2027 |
| Ask G-Pop | askgpop.online | youtube.com/@AskGpop |
| Rap Frogs | rapfrogs.online | none on file yet |

Christopher to send: the full list of each client's social accounts
(Facebook, Instagram, TikTok, X, LinkedIn) and which ones we manage.

## Steps

1. Get the account list from Christopher.
2. Take a 1568x980 website screenshot and a banner screenshot for each
   account, saved under `public/clients/`.
3. Build the hero card on `/case-studies/[client]/`: screenshot left,
   account row bottom left.
4. Build the pop-up with the fallbacks above.
5. Check at 375px and 1280px, 18px text, zero sideways scroll, keyboard use.
6. Add a dated CLAUDE.md note covering the icon and JavaScript exceptions.
