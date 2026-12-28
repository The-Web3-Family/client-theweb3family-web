export const STRIPE_TRIAL_LINK = '';

export const GOOGLE_REVIEWS = 'https://www.google.com/maps?cid=12481068227476563618';

export const CALENDLY = 'https://calendly.com/aweb3dad/15-minute-greeting';

export const callLink = {
  href: CALENDLY,
  onclick: `Calendly.initPopupWidget({url:'${CALENDLY}'});return false;`,
  'data-ph-capture-attribute-cta': 'book_call',
};

export const trialLink = {
  ...(STRIPE_TRIAL_LINK ? { href: STRIPE_TRIAL_LINK } : callLink),
  'data-ph-capture-attribute-cta': 'start_trial',
};
