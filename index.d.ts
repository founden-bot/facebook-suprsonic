export declare const VERSION: string;
export declare const DEFAULT_BASE_URL: string;
export declare const KEY_URL: string;

export interface BaseOptions {
  apiKey?: string;
  baseUrl?: string;
  fetchImpl?: typeof fetch;
}

export interface DownloadFacebookVideoOptions extends BaseOptions {
  quality?: "360" | "480" | "720" | "1080" | "best";
  format?: "mp4" | "mp3" | "m4a";
  startSeconds?: number;
  endSeconds?: number;
  webhookUrl?: string;
  outputDir?: string;
  outputPath?: string;
  maxWaitMs?: number;
  sleepImpl?: (ms: number) => Promise<void>;
}

export interface FacebookVideoDownloadResult {
  status: string;
  downloadUrl: string | null;
  expiresAt: string | null;
  filename: string | null;
  filesizeMb: number | null;
  durationSeconds: number | null;
  quality: string;
  format: string;
  title: string | null;
  jobId: string | null;
  creditsUsed: number;
  savedPath: string | null;
}

export interface TranscribeFacebookVideoOptions extends BaseOptions {
  language?: string;
  speakerLabels?: boolean;
  maxWaitMs?: number;
  sleepImpl?: (ms: number) => Promise<void>;
}

export interface FacebookVideoTranscriptResult {
  text: string;
  language: string | null;
  durationSeconds: number | null;
  utterances: Array<Record<string, unknown>>;
  title: string | null;
  creditsUsed: number;
}

export interface GenerateFacebookSubtitlesOptions extends BaseOptions {
  format?: "srt" | "vtt";
  language?: string;
}

export interface FacebookVideoSubtitlesResult {
  format: "srt" | "vtt";
  subtitles: string;
  language: string | null;
  creditsUsed: number;
}

export declare function normalizeFacebookUrl(urlOrVideoId: string): string;
export declare function downloadFacebookVideo(urlOrVideoId: string, options?: DownloadFacebookVideoOptions): Promise<FacebookVideoDownloadResult>;
export declare function getFacebookVideoInfo(urlOrVideoId: string, options?: BaseOptions): Promise<Record<string, unknown> & { creditsUsed: number }>;
export declare function transcribeFacebookVideo(urlOrVideoId: string, options?: TranscribeFacebookVideoOptions): Promise<FacebookVideoTranscriptResult>;
export declare function generateFacebookSubtitles(urlOrVideoId: string, options?: GenerateFacebookSubtitlesOptions): Promise<FacebookVideoSubtitlesResult>;
