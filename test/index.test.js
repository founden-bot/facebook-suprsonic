import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  downloadFacebookVideo,
  generateFacebookSubtitles,
  getFacebookVideoInfo,
  normalizeFacebookUrl,
  transcribeFacebookVideo,
} from "../index.js";

test("normalizeFacebookUrl accepts full URLs, bare hosts, and numeric video IDs", () => {
  assert.equal(
    normalizeFacebookUrl("1012816858107946"),
    "https://www.facebook.com/watch/?v=1012816858107946",
  );
  assert.equal(
    normalizeFacebookUrl("fb.watch/abc123/"),
    "https://fb.watch/abc123/",
  );
  assert.equal(
    normalizeFacebookUrl("https://www.facebook.com/reel/123456789/"),
    "https://www.facebook.com/reel/123456789/",
  );
  assert.throws(() => normalizeFacebookUrl(""), /Pass a Facebook video/);
});

test("downloadFacebookVideo polls processing job and writes file to outputDir", async () => {
  const dir = await mkdtemp(join(tmpdir(), "fb-suprsonic-"));
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url, headers: init.headers, body: init.body ? JSON.parse(init.body) : null });
    if (calls.length === 1) {
      return new Response(
        JSON.stringify({ success: true, data: { status: "processing", job_id: "vdl_1", retry_after_seconds: 1 } }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    if (calls.length === 2) {
      return new Response(
        JSON.stringify({
          success: true,
          credits_used: 3,
          data: {
            status: "done",
            job_id: "vdl_1",
            download_url: "https://files.test/video.mp4",
            filename: "live-archive.mp4",
            quality: "720",
            format: "mp4",
            duration_seconds: 3600,
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    return new Response("MP4BYTES", { status: 200 });
  };

  try {
    const res = await downloadFacebookVideo("1012816858107946", {
      apiKey: "omk_test",
      outputDir: dir,
      fetchImpl,
      sleepImpl: async () => {},
    });
    assert.equal(res.status, "done");
    assert.equal(res.creditsUsed, 3);
    assert.equal(calls[0].body.url, "https://www.facebook.com/watch/?v=1012816858107946");
    assert.match(calls[0].headers["User-Agent"], /^facebook-suprsonic\//);
    assert.equal(calls[1].body.job_id, "vdl_1");
    assert.equal(await readFile(res.savedPath, "utf8"), "MP4BYTES");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("info, transcribe, and subtitles endpoints return structured fields", async () => {
  const fetchImpl = async (url) => {
    if (url.endsWith("/v1/video/info")) {
      return new Response(JSON.stringify({ success: true, credits_used: 1, data: { title: "Sunday Live" } }));
    }
    if (url.endsWith("/v1/audio/transcribe")) {
      return new Response(JSON.stringify({ success: true, credits_used: 3, data: { text: "Welcome everyone" } }));
    }
    return new Response(JSON.stringify({ success: true, credits_used: 2, data: { srt: "1\n00:00:00,000 --> 00:00:02,000\nWelcome\n" } }));
  };

  const info = await getFacebookVideoInfo("1012816858107946", { apiKey: "omk_test", fetchImpl });
  assert.equal(info.title, "Sunday Live");
  assert.equal(info.creditsUsed, 1);

  const tr = await transcribeFacebookVideo("1012816858107946", { apiKey: "omk_test", fetchImpl });
  assert.equal(tr.text, "Welcome everyone");

  const sub = await generateFacebookSubtitles("1012816858107946", { apiKey: "omk_test", fetchImpl });
  assert.match(sub.subtitles, /00:00:00,000/);
});
