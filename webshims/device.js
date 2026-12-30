// Capteurs simulés : c'est la page autour du jeu (le faux téléphone) qui envoie les secousses.
import { useMemo } from "react";
const tell = (m) => { try { window.parent.postMessage({ gob: 1, ...m }, "*"); } catch {} };
export const Accelerometer = {
  setUpdateInterval() {},
  addListener(cb) {
    const rest = { x: 0, y: 1, z: 0 };
    let fake = rest, real = rest;
    const force = (a) => Math.abs(Math.hypot(a.x, a.y, a.z) - 1);
    const on = (e) => { if (e.data?.gobAccel) fake = e.data.gobAccel; };
    // Sur un vrai téléphone, le vrai capteur. L'iPhone demande d'abord l'accord du joueur.
    const motion = (e) => { const a = e.accelerationIncludingGravity; if (a?.x != null) real = { x: a.x / 9.81, y: a.y / 9.81, z: a.z / 9.81 }; };
    let done = false;
    const listen = () => { if (!done) window.addEventListener("devicemotion", motion); };
    if (isTouch() && window.DeviceMotionEvent) {
      if (DeviceMotionEvent.requestPermission) DeviceMotionEvent.requestPermission().then((r) => r === "granted" && listen()).catch(() => {});
      else listen();
    }
    window.addEventListener("message", on);
    const t = setInterval(() => cb(force(real) > force(fake) ? real : fake), 50);
    tell({ type: "shake", on: true });
    return { remove() { done = true; clearInterval(t); window.removeEventListener("devicemotion", motion); window.removeEventListener("message", on); tell({ type: "shake", on: false }); } };
  },
};
export const getBatteryLevelAsync = async () => window.__battery ?? 0.7;
export const useSafeAreaInsets = () => useMemo(() => ({ top: window.__framed ? 48 : 12, bottom: window.__framed ? 20 : 0, left: 0, right: 0 }), []);
export const isTouch = () => window.matchMedia("(pointer: coarse)").matches;
