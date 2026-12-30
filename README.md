# Facebook Video Download API for Python and Node.js, Live recordings included

`facebook-suprsonic` downloads public Facebook Page videos, Facebook Reels, `fb.watch` short links, and finished Facebook Live recordings (up to 12 hours, standard H.264/AAC MP4 or MP3/M4A audio), transcribes audio directly from the URL, and generates SRT/WebVTT subtitles.

Zero runtime dependencies (Node 18+ `fetch`), no Facebook login, no session cookies, no headless browser, and no residential proxies to maintain.

Need a browser workflow for bulk Facebook downloads or Live archives? Use [suprsonic.ai/facebook-video-downloader](https://suprsonic.ai/facebook-video-downloader?utm_source=facebook-suprsonic&utm_medium=github) (bulk MP4/MP3), [suprsonic.ai/facebook-live-downloader](https://suprsonic.ai/facebook-live-downloader?utm_source=facebook-suprsonic&utm_medium=github) (Live archive monitor), or compare options at [suprsonic.ai/compare/facebook-video-download-api](https://suprsonic.ai/compare/facebook-video-download-api?utm_source=facebook-suprsonic&utm_medium=github).

```js
import { downloadFacebookVideo } from "facebook-suprsonic";

const res = await downloadFacebookVideo("https://www.facebook.com/watch/?v=1012816858107946", {
  quality: "720",
  format: "mp4",
  outputDir: "./videos",
});
console.log(res.savedPath, res.downloadUrl);
```

## In Python

```python
import os
import requests

video = requests.post(
    "https://suprsonic.ai/v1/video/download",
    headers={"Authorization": f"Bearer {os.environ['SUPRSONIC_API_KEY']}"},
    json={"url": "https://www.facebook.com/watch/?v=1012816858107946", "quality": "720"},
    timeout=180,
).json()["data"]
print(video["filename"], video["download_url"])  # the MP4, behind a link that works for an hour
```

`"format": "mp3"` or `"m4a"` gives the sound alone. [`examples/download.py`](examples/download.py) does the whole job with nothing to
install: it waits for a long video, saves the file and says why when one is refused.

```bash
python examples/download.py "https://www.facebook.com/watch/?v=1012816858107946"
```

## Install

```bash
npm install facebook-suprsonic
export SUPRSONIC_API_KEY=omk_...
```

A key comes with **25 free credits** once your email is confirmed (no card, enough for 8 videos): [get a free API key](https://suprsonic.ai/get-api-key?utm_source=facebook-suprsonic&utm_medium=npm).

## Download Facebook Videos, Reels, and Live Archives

```js
import { downloadFacebookVideo, getFacebookVideoInfo } from "facebook-suprsonic";

// Full MP4 download (3 credits; accepts full URL, fb.watch link, or numeric video ID)
const video = await downloadFacebookVideo("https://www.facebook.com/watch/?v=1012816858107946", {
  quality: "720",
  format: "mp4",
  outputDir: "./videos",
});

// Audio only as MP3 (2 credits)
const audio = await downloadFacebookVideo("1012816858107946", {
  format: "mp3",
  outputDir: "./audio",
});

// Metadata only (1 credit)
const info = await getFacebookVideoInfo("https://www.facebook.com/watch/?v=1012816858107946");
console.log(info.title, info.duration_seconds);
```

## Transcribe or Generate SRT/VTT Subtitles Directly

Pass a public Facebook video or finished Live recording URL straight to `transcribeFacebookVideo` or `generateFacebookSubtitles` without downloading the file locally:

```js
import { transcribeFacebookVideo, generateFacebookSubtitles } from "facebook-suprsonic";

const transcript = await transcribeFacebookVideo("https://www.facebook.com/watch/?v=1012816858107946");
console.log(transcript.text);

const { subtitles } = await generateFacebookSubtitles("https://www.facebook.com/watch/?v=1012816858107946", {
  format: "srt",
});
console.log(subtitles);
```

## CLI

```bash
# Save MP4 (3 credits)
npx facebook-suprsonic https://www.facebook.com/watch/?v=1012816858107946 --out ./videos

# Save MP3 audio (2 credits)
npx facebook-suprsonic https://www.facebook.com/watch/?v=1012816858107946 --audio --out ./audio

# Print metadata JSON (1 credit)
npx facebook-suprsonic https://www.facebook.com/watch/?v=1012816858107946 --info

# Print transcript (3 credits up to 10 min)
npx facebook-suprsonic https://www.facebook.com/watch/?v=1012816858107946 --transcribe

# Print SRT subtitles (2 credits up to 10 min)
npx facebook-suprsonic https://www.facebook.com/watch/?v=1012816858107946 --subtitles srt
```

## Pricing

| Action | Credits | Notes |
|---|---|---|
| Download Facebook video / Reel / Live as MP4 | 3 credits | Any length up to 12 hours (H.264/AAC) |
| Download audio only as MP3 or M4A | 2 credits | Direct extraction |
| Fetch metadata (`getFacebookVideoInfo`) | 1 credit | Title, uploader, duration, thumbnail |
| Transcribe video from URL | 3 credits | First 10 min (+1 cr per extra 2 min), speaker labels & timestamps |
| Generate SRT / WebVTT subtitles | 2 credits | First 10 min (+1 cr per extra 2 min) |
| Private, deleted, or failed request | **0 credits** | Failed calls are never billed |

25 credits are free on email confirmation. One-time credit packs, valid for 12 months, start at **$9 for 500 credits** (~166 videos) and **$25 for 2,000 credits** (~666 videos), with no monthly subscription ([see plans and packs](https://suprsonic.ai/plans?utm_source=facebook-suprsonic&utm_medium=npm)).

## Scope

Works on public Facebook Page videos, public Facebook Reels, `fb.watch` links, and finished public Facebook Live recordings (and also supports YouTube, TikTok, Instagram, X, and 1,000+ other sites). Private groups, friends-only posts, and deleted videos return a clear error and cost 0 credits.

Made by [Suprsonic](https://suprsonic.ai/compare/facebook-video-download-api?utm_source=facebook-suprsonic&utm_medium=npm), MIT licensed, not affiliated with Facebook or Meta.

## Run in Docker (`linux/amd64` & `linux/arm64`)

Run from any server, Mac, Linux host, or CI pipeline with zero Node setup or proxies:

```bash
docker run --rm \
  -v "$PWD/videos:/videos" \
  -e SUPRSONIC_API_KEY="omk_your_key" \
  suprsonicai/facebook-video-downloader "https://www.facebook.com/watch/?v=10153231379946729" --out /videos
```

- **Docker Hub:** `suprsonicai/facebook-video-downloader:latest`
- **GHCR:** `ghcr.io/founden-bot/facebook-suprsonic:latest`
- **Browser tool:** [suprsonic.ai/facebook-video-downloader](https://suprsonic.ai/facebook-video-downloader?utm_source=dockerhub&utm_medium=facebook_video_downloader)
- **Free API key (25 credits, no card):** [suprsonic.ai/get-api-key](https://suprsonic.ai/get-api-key?utm_source=dockerhub&utm_medium=facebook-video-downloader)
- **Pro Annual Pass ($290 for 24,000 credits valid for 12 months):** [suprsonic.ai/get-api-key?buy_pack=annual_pro_290](https://suprsonic.ai/get-api-key?buy_pack=annual_pro_290&utm_source=dockerhub&utm_medium=facebook-video-downloader)

## 1-Click Login, Official MCP OCI Containers & Self-Serve Pricing

- **1-click terminal login (saves `~/.config/suprsonic/key`, 25 free credits, no card):** `uvx suprsonic login`
- **Multi-arch Docker & Official MCP Registry OCI:** `docker run --rm suprsonicai/facebook-video-downloader` (plus `docker run --rm -i suprsonicai/video-mcp-server` with 1-click in-chat device login)
- **Scale on Stripe (failed calls cost $0):** [Start 7-day Pro trial ($0 today, then $29/mo)](https://suprsonic.ai/app/subscription?plan=pro&sent_by=facebook_suprsonic&screen_hint=signup) | [$9 Starter Pack (500 cr)](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=github&utm_medium=facebook_suprsonic) | [$29 Developer Pack (2,500 cr)](https://suprsonic.ai/get-api-key?buy_pack=dev_29&utm_source=github&utm_medium=facebook_suprsonic) | [$290 Pro Annual Pass (24,000 cr)](https://suprsonic.ai/get-api-key?buy_pack=annual_pro_290&utm_source=github&utm_medium=facebook_suprsonic)

## Direct S3 / R2 Delivery, 50 Clips for 3 Credits & Credit Packs

- **Direct S3 / Cloudflare R2 / GCS upload (`upload_url`):** Stream finished MP4, MP3, or M4A files straight into your bucket (`npm install youtube-to-s3 youtube-to-r2` or `pip install youtube-to-s3`).
- **Frame-accurate clipping (`start_seconds` / `end_seconds`):** Cut up to **50 clips from one video within 24 hours for 3 credits total** (`npm install video-clip-suprsonic`).
- **Hosted Video MCP (Claude, Codex, Cursor, ChatGPT):** `https://suprsonic.ai/v1/mcp/video` ([Setup](https://suprsonic.ai/mcp?utm_source=github&utm_medium=readme&utm_campaign=fb-gh)).
- **Prepaid packs (valid 12 months, no subscription) & Pro plan (failed calls cost 0 credits):**
  - [Starter Pack ($9 once, 500 credits)](https://suprsonic.ai/get-api-key?buy_pack=starter_500&utm_source=github&utm_medium=readme&utm_campaign=fb-gh)
  - [Builder Pack ($25 once, 2,000 credits)](https://suprsonic.ai/get-api-key?buy_pack=builder_2000&utm_source=github&utm_medium=readme&utm_campaign=fb-gh)
  - [Pro Plan ($29/mo, 2,000 credits/mo, 7-day free trial)](https://suprsonic.ai/plans?plan=pro&utm_source=github&utm_medium=readme&utm_campaign=fb-gh)
