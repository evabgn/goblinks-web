// Lecture son et vidéo avec les lecteurs du navigateur.
import { createElement, forwardRef, useImperativeHandle, useRef } from "react";
const url = (a) => (typeof a === "string" ? a : a?.uri ?? a?.default?.uri ?? a?.default);
const play = (el) => el.play().catch((e) => console.log("lecture refusée", e.name));
class Sound {
  constructor(src, { shouldPlay, isLooping, volume = 1 } = {}) {
    this.el = new window.Audio(src); this.el.loop = !!isLooping; this.el.volume = volume; this.el.preload = "auto";
    if (shouldPlay) play(this.el);
  }
  async playAsync() { play(this.el); }
  async stopAsync() { this.el.pause(); this.el.currentTime = 0; }
  async unloadAsync() { this.el.pause(); this.el.removeAttribute("src"); this.el.load(); }
  async setPositionAsync(ms) { this.el.currentTime = ms / 1000; }
  async setVolumeAsync(v) { this.el.volume = v; }
  async setIsLoopingAsync(l) { this.el.loop = l; }
  async getStatusAsync() { return { isLoaded: true, isPlaying: !this.el.paused }; }
}
export const Audio = { setAudioModeAsync: async () => {}, Sound: { createAsync: async (s, o) => ({ sound: new Sound(url(s), o) }) } };
export const Video = forwardRef(function Video({ resizeMode, onPlaybackStatusUpdate, onError }, ref) {
  const el = useRef(null);
  useImperativeHandle(ref, () => ({
    loadAsync: (s, { shouldPlay } = {}) => new Promise((ok) => {
      const v = el.current; const done = () => { ok(); if (shouldPlay) play(v); };
      v.addEventListener("loadeddata", done, { once: true }); setTimeout(ok, 8000);
      v.src = url(s); v.load();
    }),
    playAsync: async () => play(el.current),
    showLastFrame: () => { const v = el.current; if (v?.duration) v.currentTime = Math.max(0, v.duration - 0.05); },
    pauseAsync: async () => el.current?.pause(),
    unloadAsync: async () => { el.current?.pause(); el.current?.removeAttribute("src"); el.current?.load(); },
    getStatusAsync: async () => ({ isLoaded: el.current.readyState >= 2 }),
  }));
  return createElement("video", {
    ref: el, playsInline: true, preload: "auto",
    style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: resizeMode },
    onEnded: () => onPlaybackStatusUpdate?.({ isLoaded: true, didJustFinish: true }),
    onError: (e) => { if (el.current?.getAttribute("src")) onError?.(e); },
  });
});
