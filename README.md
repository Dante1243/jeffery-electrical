# Jeffery Electrical Services: website mockup

One-page mockup for **Jeffery Electrical Services**, Redcliffe WA (the Perth one, not Redcliffe in Queensland). I found no website of their own.

- Mobile: 0428 356 092
- Email: brett.jeffery@iinet.net.au
- ABN: 62 604 784 189

Plain HTML, CSS and JavaScript, no build step. Open `index.html` to view it.

Two things change light and dark mode, and both say so: the sun/moon toggle in the header, and the light switch in the hero, which also turns the drawn lamp off. Tapping a service on the switchboard starts the enquiry for it.

## Page

`index.html`: hero, services, how a job runs, hours, contact form, footer. One page, because the only content published about them is a directory listing.

## Pitch points (checked 25 Nov 2026, on the desktop and phone versions)

Reload the listings before calling, in case they've been fixed.

- **"Visit Website" goes to a "404 – Page Not Found".** The button is on their Yellow Pages, TrueLocal and Whereis listings (it says "Website" on a phone), and it points at an old TrueLocal address that no longer works. Best opener.
- **The call button on all three dials (07) 3059 3093.** 07 is the Queensland area code. Their own mobile appears once, as text in the FAQ lower down. On their own site, customers call them directly.
- **The listing says they give "the best-quality services across Victoria".** Same wording on Yellow Pages, TrueLocal and Whereis. Their own site would say Redcliffe WA.
- The mockup has tap to call, text, and an enquiry form.

### Don't say

- "Nobody can find you." They're on Yellow Pages, TrueLocal and Whereis, and all three show the same good review.
- "Your TrueLocal listing is gone." It's live at a new address. Only the "Visit Website" link is dead.
- "The (07) number doesn't work" or "isn't yours". It wasn't rung, and it may forward to them.
- "You have no logo." There's one on the listings.
- "You don't have a website." Say "I couldn't find one". Google and Facebook weren't searched directly.
- Anything about the missing licence number as an accusation (see below).

## Confirm with the owner (important)

- **Licence number.** WA electrical contractors must show their EC number in advertising, so it has to go on the site before launch. I couldn't confirm it, so it isn't used. The dead TrueLocal address contains "ec-11741", which might be it. To check, search `EC11741`, then `EC011741`, at https://ols.demirs.wa.gov.au/search. (Not done: that search is a form, and forms on live sites were off limits.) I saw no EC number in the Yellow Pages listing's text.
- **24 hours, 7 days.** On all three listings, but check it's true before launch.
- **Services, free estimates, risk assessment, and "respectful, reliable and skilled".** All from the listing's "About" text, the same text that says Victoria, so a directory may have written it. Read it to them.
- **Order of a job** (estimate, risk assessment, work). The listing gives the three facts. The order is mine, apart from the risk assessment coming before work.
- **Texts.** The Text button uses their mobile. Check they want texts.
- **Logo and colours.** Ask for the original logo. The one on the listings is 138 x 50 pixels and may have been made by the directory.
- **Photos.** None of their own found.
- **Who to name, and the street address.** The listings give 6 Rason Place, Redcliffe. It may be a home, so it's left off. The site shows only Redcliffe WA 6104.
- **Service area.** Not stated anywhere reliable, so not on the site.
- **The review.** One, by "June", 26 Aug 2025. Not used. Ask if they'd like it on the site.

## Sources for facts

| Fact | Source |
|---|---|
| Name, mobile, email, suburb | Yellow Pages listing, FAQ and details |
| Trading since 2015, ABN, postcode 6104 | Australian Business Register: ABN 62 604 784 189 active from 16 Mar 2015, WA 6104, business name Jeffery Electrical Services registered 17 Mar 2015. Yellow Pages also says 2015 |
| Locally owned, free estimates, open 24 hours 7 days, homes and businesses | Yellow Pages listing details |
| Services, risk assessment, little disruption, "respectful, reliable and skilled" | Yellow Pages "About" text |

- Yellow Pages: https://www.yellowpages.com.au/redcliffe-wa/bpp/jeffery-electrical-services-580272561
- TrueLocal: https://www.truelocal.com.au/redcliffe-wa/tlp/jeffery-electrical-services-580272561
- Whereis: https://www.whereis.com/redcliffe-wa/wip/jeffery-electrical-services-580272561
- ABN Lookup: https://abr.business.gov.au/ABN/View?id=62604784189
- Licence number rule: "Guidelines for inclusion of licence numbers in advertising", WA Building and Energy. Read as a search summary, not the full document.

The three directories share one set of text, so they count as one source. The listing also claims "heaps of accolades" and a "long list of loyal and happy customers". Neither is used, as nothing backs them up.

## Sources for images

- `images/logo.svg`: redrawn in vector from the small logo on the listings (white on blue #175ED0). The site's blue is sampled from it.
- `images/favicon.svg`, `images/og.png` (link preview), the lamp, switch, switchboard and icons: drawn for this mockup.
- The listings also show a photo of a worker in a hard hat. It looks like a stock photo, so it isn't used. No photos were copied from anywhere.

## Still trading?

ABN active, listing live, and a review dated 26 Aug 2025, so it looks like it. The mobile wasn't rung. No one was contacted.

## Before launch

- Add the EC number and remove the `noindex` line.
- The preview card (og: tags) assumes the site lives at `https://dante1243.github.io/jeffery-electrical/`.
- The form opens the visitor's email app. Connect a form service for a real send.
