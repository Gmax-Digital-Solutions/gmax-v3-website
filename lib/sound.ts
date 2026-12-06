"use client";

import { prefersReducedMotion } from "./motion";

/**
 * Footer link tick + sound on/off switch (design/Main.dc.html: tick(), isMuted()).
 * Stored in localStorage as "gx-sound" = "on" | "off". Default is on.
 * Audio never plays before the visitor's first click or key press.
 */
const KEY = "gx-sound";
const listeners = new Set<() => void>();
let ctx: AudioContext | null = null;
let unlocked = false;

export function isMuted(): boolean {
  try {
    return localStorage.getItem(KEY) === "off";
  } catch {
    return false;
  }
}

export function setMuted(muted: boolean) {
  try {
    localStorage.setItem(KEY, muted ? "off" : "on");
  } catch {}
  listeners.forEach((l) => l());
}

export function subscribeSound(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Call once on the client. Marks audio as allowed after the first user gesture. */
export function armAudioUnlock() {
  if (unlocked || typeof window === "undefined") return () => {};
  const unlock = () => {
    unlocked = true;
    remove();
  };
  const remove = () => {
    window.removeEventListener("pointerdown", unlock, true);
    window.removeEventListener("keydown", unlock, true);
  };
  window.addEventListener("pointerdown", unlock, true);
  window.addEventListener("keydown", unlock, true);
  return remove;
}

export function tick() {
  if (!unlocked || isMuted() || prefersReducedMotion()) return;
  try {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    ctx = ctx || new C();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(2400, t);
    o.frequency.exponentialRampToValueAtTime(1200, t + 0.03);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.06);
  } catch {}
}
