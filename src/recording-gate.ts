export type Mode = 'quick' | 'deep';
export type Recording = {
  version: 1; lessonId: string; mode: Mode; file: string; scriptSha256: string;
  audioSha256: string; bytes: number; duration: number;
  reviewId: string;
};
export type Review = { id: string; lessonId: string; mode: Mode; decision: 'approved'; independent: true;
  checkedScriptSha256: string; checkedAudioSha256: string };
const HASH = /^[a-f0-9]{64}$/;
export const MAX_RECORDING_BYTES = 8 * 1024 * 1024;

export function scriptPayload(lessonId: string, mode: Mode, lines: readonly string[]) {
  return JSON.stringify([1, lessonId, mode, lines]);
}
export async function sha256Bytes(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes)),
    n => n.toString(16).padStart(2, '0')).join('');
}
export function candidate(lessonId: string, mode: Mode, x: unknown, receipt: unknown): Recording | undefined {
  const r = x as Recording | null;
  const q = receipt as Review | null;
  if (!r || r.version !== 1 || !/^[a-z0-9-]+$/.test(lessonId) ||
      r.lessonId !== lessonId || r.mode !== mode ||
      !HASH.test(r.scriptSha256) || !HASH.test(r.audioSha256) ||
      r.file !== `narration/${lessonId}-${mode}-${r.audioSha256}.mp3` ||
      !Number.isInteger(r.bytes) || r.bytes < 1 || r.bytes > MAX_RECORDING_BYTES ||
      !Number.isFinite(r.duration) || r.duration <= 0 || r.duration > 600 ||
      !q || q.decision !== 'approved' || q.independent !== true ||
      !/^[a-z0-9-]{8,100}$/i.test(r.reviewId) || q.id !== r.reviewId || q.lessonId !== lessonId || q.mode !== mode ||
      q.checkedScriptSha256 !== r.scriptSha256 || q.checkedAudioSha256 !== r.audioSha256) return;
  return r;
}
export async function verifyRecording(
  r: Recording, lines: readonly string[], base: URL, signal: AbortSignal, request: typeof fetch = fetch,
) {
  const script = new TextEncoder().encode(scriptPayload(r.lessonId, r.mode, lines));
  if (await sha256Bytes(script.buffer as ArrayBuffer) !== r.scriptSha256) throw Error('Script changed');
  const path = new URL(r.file, base);
  if (path.origin !== base.origin) throw Error('Unexpected origin');
  const response = await request(path, {signal, redirect: 'error', credentials: 'same-origin'});
  if (!response.ok || !response.body ||
      (response.headers.get('content-length') !== null && Number(response.headers.get('content-length')) !== r.bytes)) throw Error('Missing audio');
  const reader = response.body.getReader();
  const bytes = new Uint8Array(r.bytes);
  let at = 0, complete = false;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) { complete = true; break; }
      if (at + value.length > r.bytes) throw Error('Audio exceeds approved length');
      bytes.set(value, at);
      at += value.length;
    }
  } finally {
    if (!complete) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  if (signal.aborted || at !== r.bytes || await sha256Bytes(bytes.buffer) !== r.audioSha256) {
    throw Error('Audio digest mismatch');
  }
  return new Blob([bytes.buffer], {type: 'audio/mpeg'});
}
