# BANFF website — information required from the business

The site is built so that nothing is invented. Every item below currently shows
as a clearly marked placeholder (italic, dashed underline, in square brackets)
until verified information is supplied.

## 1. Product data (highest priority)

Seven models are live in `src/data/products.ts`, named from the supplied
product sheet: Trail-A/T, Road-H/T, Mud-MT, X-Terrain, Touring L/S,
Van-Commercial and Super-Single. Only the name, tyre type and photo are
confirmed. For each model, supply:

- [ ] One-sentence summary + overview paragraph(s)
- [ ] Intended vehicles (currently inferred from the tyre type)
- [ ] Key features (title + short description), verified only
- [ ] Available sizes, with load index, speed rating and construction per size
- [ ] Technical specifications (e.g. tread depth, construction, any certifications)
- [ ] Tread pattern close-up for each model
- [ ] Higher-resolution studio photos (current ones are cropped from one contact
      sheet and upscaled 2x, roughly 340px originals)

Also confirm whether "BANFF 4x4/SUV" on the sheet is a model or a range name.
It is used as the 4x4 & SUV range image. The unlabelled three-tyre group, the
unlabelled single studio tyre and the tread close-up are used as brand imagery,
not assigned to a model.

## 2. Product ranges

`src/data/ranges.ts` groups the models into 4x4 & SUV, Passenger & Touring,
and Commercial & Heavy Duty. That grouping is an editorial choice: confirm or
regroup.

## 3. Photography

Only one vehicle photo has been supplied. Hero slides 2 and 3 use crops of it.

- [ ] Two or more additional high-resolution hero photos (min. 2400px wide, vehicle as subject, no text in the image)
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
