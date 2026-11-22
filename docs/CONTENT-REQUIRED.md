# BANFF website — information required from the business

The site is built so that nothing is invented. Every item below currently shows
as a clearly marked placeholder (italic, dashed underline, in square brackets)
until verified information is supplied.

## 1. Product data (highest priority)

Edit `src/data/products.ts` — one entry per BANFF tyre model. For each model:

- [ ] Model name and URL slug
- [ ] Range it belongs to
- [ ] One-sentence summary + overview paragraph(s)
- [ ] Intended application and vehicle types
- [ ] Key features (title + short description), verified only
- [ ] Available sizes, with load index, speed rating and construction per size
- [ ] Technical specifications (e.g. tread depth, construction, any certifications)
- [ ] Studio product photo (transparent or white background, min. 1600px)
- [ ] Tread pattern close-up photo
- [ ] Optional additional gallery images

Delete the three `placeholder-model-*` entries once real models are added.

## 2. Product ranges

Edit `src/data/ranges.ts`. The current ranges (4x4 & All-Terrain,
Passenger & SUV, Light Commercial) carried over from the original scaffold and
are **not confirmed**.

- [ ] Confirm the actual BANFF ranges (add, remove or rename)
- [ ] One-line summary and short intro for each range
- [ ] A representative photo for each range
- [ ] Set `confirmed: true` once verified

## 3. Photography

Only one vehicle photo has been supplied. Hero slides 2 and 3, the range cards
and the storytelling section use crops of that one image.

- [ ] Two or more additional high-resolution hero photos (min. 2400px wide, vehicle as subject, no text in the image)
- [ ] Tread / sidewall detail photography
- [ ] Optional lifestyle or on-road photography

Hero slides are edited in `src/data/home.ts`.

## 4. Brand and company information

- [ ] Brand positioning headline and 3–4 verified selling points ("Why BANFF" on the home page — `src/data/home.ts`)
- [ ] Company background (who is behind BANFF, when established)
- [ ] Where BANFF tyres are designed, manufactured and tested
- [ ] Verified certifications / quality standards, if any
- [ ] Mission and brand values
- [ ] Markets BANFF serves

## 5. Contact and social

Edit `src/data/site.ts` → `contact` and `social`. Anything left `null` stays hidden.

- [ ] Public email address
- [ ] Phone number
- [ ] Address (if it should be public)
- [ ] Business hours
- [ ] Social media links

## 6. Before launch (technical)

- [ ] **Contact form delivery is not connected.** `src/app/api/contact/route.ts`
      only logs enquiries. Choose an email provider (e.g. Resend, Postmark) and the
      inbox enquiries should go to.
- [ ] Confirm `https://banfftyres.com.au` as the production domain (used for canonical URLs, sitemap and Open Graph).
- [ ] BANFF Wheels: when ready, add wheel products with `kind: "wheel"` in
      `src/data/products.ts` (and wheel ranges in `src/data/ranges.ts`). The
      `/wheels` page lists them automatically; add `/wheels/[slug]` detail pages
      by mirroring `src/app/tyres/[slug]`.
