# Tracking plan: what to measure next (draft, Dec 22 2026)

Why: grant forms, clients and our own decisions all ask for numbers. Today only
PostHog pageviews exist, and Google shows no ranked keywords.

## Add, in this order
1. **Google Search Console. Already connected** through Windsor for
   theweb3family.com, askgpop.online, loveaid.foundation and two other
   sites (rap-frogs.online is missing: add it). Pull it weekly.
2. **Weekly rank check.** Run DataForSEO ranked_keywords plus 10 target phrases
   (for example "nonprofit website Inglewood") every Monday; save to
   `research/rank-log.csv`. About 5 cents a week.
3. **Conversion events in PostHog.** Click tags already exist (`book_call`,
   `start_trial`, `call_tap`). Add dashboard: weekly clicks per tag, plus
   newsletter signups and checkup runs (`checkup_started`, `checkup_completed`).
4. **Source tags.** Add UTM tags to every link in LinkedIn comments, Threads,
   emails and the newsletter so Direct traffic splits into real sources.
5. **Social numbers.** Metricool is connected: weekly followers, reach and link
   clicks per network.
6. **Client proof.** Same Search Console and PostHog setup for Ask G-Pop, Love
   Aid and Rap Frogs, shared with each founder, for case-study numbers.
7. **Weekly one-page report.** Monday summary file in `research/` pulling items
   1 to 5, ready to paste into grant forms.

## Needs Christopher
- Add rap-frogs.online to Search Console.
- Approve UTM naming (source, medium, campaign).
