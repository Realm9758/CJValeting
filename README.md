# CJ Valeting Services

Single-page site for a real valeting business in Newport, Wales. Next.js App Router, TypeScript, ready to deploy on Vercel with no configuration.

- **Business:** CJ Valeting Services, Arc car wash, 227 Cardiff Road, Newport NP20 3AG
- **Phone:** 07555 721585
- **Email:** cjvaletingservices@gmail.com
- **Instagram:** [@cjvaletingservices](https://www.instagram.com/cjvaletingservices/)
- **Facebook:** [CJ Valeting Services](https://www.facebook.com/p/CJ-Valeting-Services-100063748534405/)

## Run it

```bash
npm install
npm run dev
```

## Where the words live

Every string and every fact is in [content/site.ts](content/site.ts), with the source of each claim noted inline. [app/page.tsx](app/page.tsx) holds no copy. The rule is: nothing may be invented. Sources used:

- The vymaps.com listing, which mirrors the business's own old Facebook page (the About sentence verbatim, address, phone, email, the named services)
- The localmobilecarvaleting.co.uk listing (address including the car wash site name, phone, Mon to Sat opening hours, the 4.9 rating from 88 reviews)
- The Cylex Newport AI review summary and the Yell listing (owner's first name Craig, the two verbatim review quotes, ceramic coating)
- The business's own Facebook photos (the three work shots and their post dates)

## Address note

vymaps says **Arc car wash, 227 Cardiff road**; localmobilecarvaleting says **IMO Car Wash, 227 Cardiff Rd** (IMO rebranded to Arc). The owner's own photos show Arc's Ceramic XTR and Quick Pay signage on the forecourt, so the site says Arc. Worth confirming with the owner.

## Facts the owner has not published

These are omitted from the page rather than invented:

| Fact | Status |
| --- | --- |
| Year established | Not stated on any listing |
| Prices | Never published; the page says to ring for a quote |
| Sunday opening | The one directory row for Sunday is garbled, so the page lists Mon to Sat only |
| Logo | No asset supplied; the site draws its own CJ mark |
| Domain name | None confirmed; structured data ships without a `url` |

Reviewer names for the two quotes were not retrievable, so quotes are attributed to the platform only.

## Photos

The three photos in `public/work/` were cropped out of the owner's Facebook post screenshots (deep red Porsche Taycan, posted 16 April; black McLaren 570S, posted 1 January). Facebook viewer controls overlaying two of the photos were cropped out, which cost a strip off the top of both Taycan shots. If the owner sends originals off his phone, drop them in as replacements.

## Design

Same professional dark canon as the Showroom Shine site, reused at the client's direction ("similar to the website u made for showroomdetailing", 13 Aug 2026): graphite ground, hairline rules, photography-led hero, wide-stretched grotesk display type. Identity diverges through the claret accent, sampled from the deep red Taycan in the owner's own hero photo.
