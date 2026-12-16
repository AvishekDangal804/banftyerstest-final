# Homepage hero video

The homepage hero plays a muted, looping background video on desktop and
tablet. Phones, slow connections, data-saver mode and visitors who prefer
reduced motion see a still image (the video's first frame) instead.

Everything is configured in one place: `heroMedia` in `src/data/home.ts`.

## Current files

| File | Purpose |
|---|---|
| `public/videos/banff-hero.webm` | VP9 video, used by Chrome, Edge and Firefox (≈2.4 MB) |
| `public/videos/banff-hero.mp4` | H.264 video, used by Safari and as the fallback (≈3.4 MB) |
| `public/images/hero/banff-hero-poster.jpg` | First frame: poster while loading, and the still fallback |

The current clip is an AI-generated placeholder (Dreamina) and still carries
the "Dreamina AI" watermark. Replace it before launch, and check that your
video's licence allows commercial use on a website.

## Replacing the video

1. Export the final clip: no audio, 8–15 seconds, at least 1280 px wide,
   landscape (16:9). Keep important detail away from the bottom 20% and the
   far right edge: the tyre finder and pause button sit there.
2. Encode it with [ffmpeg](https://ffmpeg.org/) (the source file is `final.mp4`):

   ```
   ffmpeg -i final.mp4 -an -r 30 -c:v libx264 -preset slow -crf 26 -profile:v high -pix_fmt yuv420p -movflags +faststart banff-hero-v2.mp4
   ffmpeg -i final.mp4 -an -r 30 -c:v libvpx-vp9 -b:v 0 -crf 41 -row-mt 1 banff-hero-v2.webm
   ffmpeg -i final.mp4 -frames:v 1 -q:v 2 banff-hero-v2-poster.jpg
   ```

   Aim for 2–4 MB per video file. If one is larger, raise the `-crf` number
   by 2 and encode again.
3. Copy the files into `public/videos/` and `public/images/hero/` under the
   new names (new names stop browsers showing a cached old copy).
4. Update the three paths in `heroMedia` in `src/data/home.ts`. If the
   vehicle sits off-centre, adjust `position` (for example `"62% 50%"`) so it
   stays in frame on narrow screens.
5. Delete the old files.

## Switching back to a still image

Remove the `video` line from `heroMedia` and point `image.src` at any photo.
