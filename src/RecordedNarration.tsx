/// <reference types="vite/client" />
import React, {useEffect, useRef, useState} from 'react';
import {candidate, verifyRecording} from './recording-gate';
import type {Mode} from './recording-gate';
import {recordedNarrationManifest} from './recorded-narration-manifest';
import {narrationReviews} from './recorded-narration-reviews';

export default function RecordedNarration({lessonId, scripts, onPlay, showRecordingPending = false}: {
  lessonId: string; scripts: {quickScript: string[]; deepScript: string[]}; onPlay: () => void; showRecordingPending?: boolean;
}) {
  const entries = (['quick','deep'] as const).flatMap(mode => {
    const spec = recordedNarrationManifest[`${lessonId}/${mode}`];
    const r = candidate(lessonId, mode, spec, spec ? narrationReviews[spec.reviewId] : undefined);
    return r ? [r] : [];
  });
  const [mode,setMode] = useState<Mode>(entries[0]?.mode ?? 'quick');
  const [url,setUrl] = useState('');
  const [pending,setPending] = useState(false);
  const [message,setMessage] = useState('');
  const current = entries.find(x=>x.mode===mode);
  const element = useRef<HTMLAudioElement>(null);
  const task = useRef<AbortController | null>(null);
  const objectUrl = useRef('');
  const clear = () => {
    task.current?.abort();
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = '';
  };
  useEffect(() => {
    const stop = () => element.current?.pause();
    window.addEventListener('jlm-browser-narration', stop);
    return () => { window.removeEventListener('jlm-browser-narration', stop); clear(); };
  }, []);
  if (!current) return showRecordingPending ? <p className="text-sm">Recorded audio pending. Read the transcript or use a Tamil browser voice if available.</p> : null;
  async function load() {
    if (!current || pending) return;
    clear(); setUrl(''); setPending(true); setMessage('');
    const abort = new AbortController();
    task.current = abort;
    try {
      const base = new URL(import.meta.env.BASE_URL, window.location.origin + '/');
      const script = mode==='quick' ? scripts.quickScript : scripts.deepScript;
      const blob = await verifyRecording(current, script, base, abort.signal);
      if (abort.signal.aborted) return;
      objectUrl.current = URL.createObjectURL(blob);
      setUrl(objectUrl.current);
    } catch {
      if (!abort.signal.aborted) setMessage('Recording could not be verified. Use the browser voice if available, or read the transcript.');
    } finally {
      if (!abort.signal.aborted) setPending(false);
    }
  }
  return <section className="my-3 min-w-0 space-y-2" aria-label="Reviewed Tamil recordings">
    <p className="text-sm font-semibold">Reviewed Tamil recording</p>
    {entries.length>1 && <label className="text-sm">Recording edition{' '}
      <select value={mode} onChange={e=>{
        clear();setUrl('');setMessage('');setPending(false);setMode(e.target.value as Mode);
      }}>
        {entries.map(r=><option key={r.mode} value={r.mode}>{r.mode==='quick'?'Quick':'Deep'}</option>)}
      </select>
    </label>}
    {!url && <button type="button" className="block rounded border px-3 py-2 text-sm" onClick={load} disabled={pending}>
      {pending?'Verifying recording…':'Load verified recording'}
    </button>}
    {url && <audio ref={element} aria-label="Tamil lesson recording" className="block max-w-full w-full" controls preload="metadata"
      src={url} onPlay={onPlay} onLoadedMetadata={e=>{
        if (!Number.isFinite(e.currentTarget.duration) || Math.abs(e.currentTarget.duration-current.duration)>0.15) {
          clear();setUrl('');setMessage('Recording duration did not match its review. Use the browser voice or transcript.');
        }
      }} onError={()=>{clear();setUrl('');setMessage('Recording could not be played. Use the browser voice or transcript.');}}/>}
    {!!message && <p role="status" className="text-sm">{message}</p>}
  </section>;
}
