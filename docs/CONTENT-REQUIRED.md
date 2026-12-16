# BANFF website: sample content to replace before launch

The site is currently filled with **realistic sample content** so every page
looks complete. None of it has been verified. Replace every item below with
BANFF's real details before the site goes live: publishing invented product
specs, company facts or contact details could mislead customers.

In the code, every sample block is marked with a `SAMPLE CONTENT` comment.

## 1. Contact details: `src/data/site.ts`

| Field | Sample value | Notes |
|---|---|---|
| Email | sales@banfftyres.com.au | Uses BANFF's domain; confirm the inbox exists |
| Phone | (03) 5550 4120 | ACMA number reserved for fiction, so it can't reach anyone |
| Address | Melbourne, Victoria | City only, no street address |
| Hours | Mon–Fri 8:00am–5:00pm AEST | |
| Social links | none | Add real URLs to show them in the footer |

Shown in the footer and on the Contact page.

**The contact form does not send email yet.** `src/app/api/contact/route.ts`
only logs enquiries. Connect an email provider and the receiving inbox before launch.

## 2. Product data: `src/data/products.ts`

The tyre range now comes from the factory catalogue: 38 patterns and 351 sizes,
transcribed and cross-checked. Corrections and open questions are listed in
`docs/CATALOGUE-NOTES.md`. Please review that file with the factory.

- [ ] Confirm the factory catalogue is the current, complete BANFF range
- [ ] Confirm the vehicle types shown for each model (derived from the catalogue category)
- [ ] Product photos without the factory's zoom circles or sidewall branding (see section 6)

Any field left empty (`[]`) is hidden on the page, so it's safe to delete
sample data you can't replace yet.

## 3. Homepage: `src/data/home.ts`

- [ ] "About BANFF" intro paragraphs
- [ ] "Why BANFF" headline, description and 4 selling points
      ("Engineered for local roads", "Tested before release",
      "One brand, every vehicle", "Support nationwide")

The stats row (tyre models, ranges, sizes) is counted automatically from the
product data, so it updates when real sizes are added.

## 4. About page: `src/app/about/page.tsx`

- [ ] Brand story: the origin of the BANFF name, the current line-up
- [ ] "BANFF at a glance" facts: **founded 2019**, **20+ years' experience**,
      partner manufacturing, batch quality inspection
- [ ] The four values (Dependability, Honest value, Real support, Always improving)

## 5. Site description: `src/data/site.ts`

- [ ] `description` (used for Google and social sharing) and `footerBlurb`
      describe BANFF as developing tyres "for Australian roads". Confirm the wording.

## 6. Images

Only the Gripper A/T A33 has a product photo; the other 37 models show a
"Photo coming soon" graphic. The catalogue photos have tread close-up circles
printed over the tyres and the factory brand on the sidewall, so they can't be used.

- [ ] Ask the factory for its original, clean product renders (no circles, no sidewall
      branding, or with BANFF branding). Save each as a 1200×1000 image on the stone studio backdrop at
      `public/images/catalogue/<slug>.jpg` and set `studioPhoto: true` on the model.
- [ ] Hero ute and mud-tyre images are 1408px; upscale 2x for sharper display
- [ ] **AI-generated scenes must be checked or replaced before launch:** the
      warehouse, the workshop (the SUV resembles a Porsche Cayenne) and the
      outback ute (resembles a Ford Ranger). Use real photos where possible.
      Save replacements under new file names so cached copies aren't served.

## 7. Before launch (technical)

- [ ] Connect contact form email delivery (see section 1)
- [ ] Confirm `https://banfftyres.com.au` as the production domain
- [ ] BANFF Wheels: when ready, add wheel products with `kind: "wheel"` in `src/data/products.ts`
