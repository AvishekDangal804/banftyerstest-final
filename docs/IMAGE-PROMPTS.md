# BANFF — Gemini image prompts

Images still to replace, in priority order. Each one lists the file name to save
it as, the aspect ratio to pick in Gemini, and where it appears on the site.
Send the files back with these exact names and they can be dropped straight in.

---

## How to get the BANFF logo into images

Gemini can't draw the BANFF logo from memory, and it often misspells or warps
lettering. Use two different approaches depending on the surface:

**1. Tyre sidewalls: the word BANFF only**
Ask for plain raised lettering: `the word "BANFF" in bold italic capital letters
moulded into the sidewall`. A short single word is the most reliable thing AI can
spell. It also matches the style of the official logo (bold, italic, uppercase).
Don't ask for "Tyres & Wheels" or the B emblem on a curved sidewall: it will warp.

**2. Flat surfaces (vehicle doors, wall signs, banners): upload the real logo**
Attach the official logo file (`public/logo.png`, or the original logo on its
dark background) to the Gemini chat and say:
`Use the attached logo exactly as provided. Do not redraw, restyle, recolour or
change its proportions. Place it as a [door decal / illuminated wall sign].`

**Always check before sending.** Zoom in on every piece of lettering. Reject any
image where BANFF is misspelled, mirrored or the logo is distorted. If it's close,
reply with: `Fix the lettering so it reads exactly "BANFF". Keep everything else
identical.`

> Note: the earlier fleet photo used a different mark (a navy/green "Banff"
> wordmark). Stick to the official **BANFF Tyres & Wheels** logo everywhere so the
> brand stays consistent.

---

## Shared style blocks

Paste the matching block at the start of each prompt.

**STUDIO-LIGHT** (product shots: clean, modern-minimal, matches the product cards)

```
Professional commercial tyre product photography, photorealistic, high detail. Seamless light grey studio backdrop (#eef1f4) with a soft floor shadow. Large softbox key light from the upper left, gentle fill, crisp highlights on the rubber. Tyre centred with generous even space around it, three-quarter front angle, sharp focus across the whole tyre. Clean, premium, modern minimal. No people, no props, no watermark, no text except the sidewall lettering described.
```

**STUDIO-DARK** (tread close-ups and brand imagery: matches the hero)

```
Cinematic automotive photography, photorealistic, high detail. Dark moody studio with deep navy-blue and charcoal tones (#0e2238 navy, near-black shadows). Dramatic rim lighting with a cool blue edge light and a faint green accent reflection. No people, no watermark, no text except the lettering described.
```

**OUTDOOR** (lifestyle and on-road shots)

```
Cinematic automotive lifestyle photography, photorealistic, shot on a full-frame camera. Golden hour or blue hour light, natural colour grade with slightly cool shadows. Vehicle sharp, background with gentle depth of field. Generic, unbadged modern vehicle with no manufacturer logos and a non-identifiable grille. No people visible, no watermark, no text except the lettering described.
```

---

## 1. Product photos: 7 models × 2 images (highest priority)

For each model, make the **studio shot first**, then in the **same Gemini chat**
ask for the tread close-up with `Now show the exact same tyre: ...`, so the tread
design matches between the two.

- Studio shot: **4:3**, save as `products/<name>.jpg`
- Tread close-up: **4:3**, save as `products/<name>-tread.jpg`

Tread close-up prompt (use it after each studio shot):

```
[STUDIO-DARK] Now show the exact same tyre: tight close-up of the tread pattern, camera angled across the tread face so the blocks, grooves and sipes recede into soft focus. Raking side light picks out the depth of every groove. Fill the frame with tread, no wheel visible.
```

### Trail-A/T (all terrain): `trail-at.jpg`
```
[STUDIO-LIGHT] A 4x4 all-terrain tyre mounted on a matte black multi-spoke alloy wheel. Tread: interlocking chunky blocks with zig-zag sipes, stone ejectors in the grooves, and moderately aggressive shoulder blocks that wrap onto the sidewall. The word "BANFF" in bold italic capital letters moulded into the upper sidewall, white raised lettering.
```

### Road-H/T (highway terrain): `road-ht.jpg`
```
[STUDIO-LIGHT] A 4x4 / SUV highway-terrain tyre mounted on a satin graphite alloy wheel. Tread: continuous circumferential ribs with four straight grooves, fine sipes, smooth quiet-looking shoulder. The word "BANFF" in bold italic capital letters moulded into the upper sidewall, black raised lettering.
```

### Mud-MT (mud terrain): `mud-mt.jpg`
```
[STUDIO-LIGHT] A 4x4 mud-terrain tyre mounted on a black beadlock-style wheel. Tread: very large staggered lugs with wide open voids between them, and heavy sidewall lugs. Clean tyre, no mud. The word "BANFF" in bold italic capital letters moulded into the upper sidewall, white raised lettering.
```

### X-Terrain (off-road): `x-terrain.jpg`
```
[STUDIO-LIGHT] An extreme off-road 4x4 tyre mounted on a matte bronze alloy wheel. Tread: aggressive hybrid pattern between all-terrain and mud-terrain, with big shoulder scallops, deep grooves and armoured sidewall lugs. The word "BANFF" in bold italic capital letters moulded into the upper sidewall, white raised lettering.
```

### Touring L/S (luxury sport): `touring-ls.jpg`
```
[STUDIO-LIGHT] A low-profile passenger car touring tyre mounted on a polished silver multi-spoke alloy wheel. Tread: asymmetric sporty pattern with a solid centre rib, three wide circumferential grooves and angled outer shoulder blocks. Sleek and refined. The word "BANFF" in bold italic capital letters moulded into the sidewall, black raised lettering.
```

### Van-Commercial: `van-commercial.jpg`
```
[STUDIO-LIGHT] A light commercial van tyre mounted on a plain silver steel wheel. Tread: robust rib pattern with four circumferential grooves and reinforced shoulder blocks, practical and durable looking. Tall sidewall. The word "BANFF" in bold italic capital letters moulded into the sidewall, black raised lettering.
```

### Super-Single (heavy duty): `super-single.jpg`
```
[STUDIO-LIGHT] A wide-base heavy-duty truck super-single tyre mounted on a polished aluminium 10-stud truck wheel. Tread: wide flat footprint with several straight circumferential ribs and deep grooves. Massive, industrial and powerful. The word "BANFF" in bold italic capital letters moulded into the sidewall, black raised lettering.
```

---

## 2. Range cards: 3 images

Shown as tall cards with the range name over the bottom third, so keep the
subject in the **upper two-thirds**. Pick **4:5**.

### 4x4 & SUV: `ranges/4x4-suv.jpg`
```
[OUTDOOR] A dark grey dual-cab 4x4 ute driving along a red dirt outback track at golden hour, dust trailing behind, three-quarter front view from a low angle. Chunky all-terrain tyres clearly visible. Subject in the upper two-thirds of the frame, darker ground in the lower third. The official BANFF logo (attached) as a door decal on the front door — use the logo exactly as provided.
```

### Passenger & Touring: `ranges/passenger.jpg`
```
[OUTDOOR] A sleek dark blue sedan driving on a winding coastal highway at blue hour, motion blur on the road and background, three-quarter front view. Low-profile tyres on silver alloy wheels clearly visible. Subject in the upper two-thirds, darker road in the lower third.
```

### Commercial & Heavy Duty: `ranges/commercial.jpg`
```
[OUTDOOR] A white commercial van parked beside a heavy truck at a modern logistics depot at dusk, warm depot lights, wet asphalt reflections. Tyres clearly visible on both vehicles. Subject in the upper two-thirds, darker ground in the lower third. The official BANFF logo (attached) on the van's side panel — use the logo exactly as provided.
```

---

## 3. Homepage "On the road" section: 3 images

Replaces the low-res tread crop, the Wrangler crop and the repeated X-Terrain photo.

### Large image, sidewall detail: `story/sidewall.jpg`, **16:9**
```
[STUDIO-DARK] Extreme close-up of a 4x4 tyre sidewall and shoulder, with the word "BANFF" in bold italic capital letters moulded into the rubber, crisp and perfectly spelled, lit by a raking blue rim light that picks out the raised lettering and the shoulder tread blocks. Shallow depth of field.
```

### Small image 1, on the road: `story/highway.jpg`, **4:3**
```
[OUTDOOR] Low-angle close shot of an SUV's front wheel and tyre rolling along an open highway at sunset, motion blur on the road surface, tread and sidewall sharp.
```

### Small image 2, off road: `story/offroad.jpg`, **4:3**
```
[OUTDOOR] Low-angle close shot of a 4x4's front tyre climbing over rocks on a rugged mountain trail, dust in the air, tyre and tread sharp, rocks in the foreground.
```

---

## 4. About page: 2 images

### About header: `about/hero.jpg`, **16:9**
```
[STUDIO-DARK] A modern tyre showroom / warehouse interior at night, rows of tyres on tall dark steel racks receding into the distance, polished concrete floor with reflections. On the back wall, the official BANFF logo (attached) as an illuminated sign — use the logo exactly as provided. Keep the left half of the frame darker for headline text.
```

### Brand section image: `about/brand.jpg`, **4:3**
```
[STUDIO-DARK] A neat stack of five new 4x4 tyres on a dark studio floor, each showing the word "BANFF" in bold italic capital letters on the sidewall, rim light along the tread edges, light haze in the background.
```

---

## 5. Wheels page teaser: 1 image

BANFF Wheels isn't released yet, so this must **not** show a specific wheel design.

### `wheels/teaser.jpg`, **16:9**
```
[STUDIO-DARK] A single alloy wheel almost entirely in shadow, only a thin sliver of its rim edge and two spokes catching a sharp blue rim light, the rest dissolving into darkness. Mysterious "coming soon" mood. The design must be unreadable. Keep the left half of the frame dark for headline text.
```

---

## 6. Homepage enquiry banner: 1 image

### `cta/background.jpg`, **16:9**
```
[STUDIO-DARK] A wide, dark, atmospheric shot of a row of 4x4 tyres lined up on a reflective studio floor, shot from low and to the side so they recede into fog on the right. The left two-thirds of the frame is mostly dark empty space for text.
```

---

## Not needed from Gemini

- **Social share image (1200×630):** made on the site side from a hero image plus the real logo, so the logo is pixel-perfect.
- **Site logo and favicon:** already use the official logo file.

---

## Checklist before sending

- [ ] BANFF spelled correctly and not mirrored on every image
- [ ] Uploaded logo not redrawn, recoloured or stretched
- [ ] No other brand names, car badges or recognisable grilles
- [ ] Highest resolution Gemini offers (ideally 2000px+ on the long side)
- [ ] Files named exactly as listed above
