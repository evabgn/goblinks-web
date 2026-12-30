// Capteurs simulés : c'est la page autour du jeu (le faux téléphone) qui envoie les secousses.
import { useMemo } from "react";
const tell = (m) => { try { window.parent.postMessage({ gob: 1, ...m }, "*"); } catch {} };
export const Accelerometer = {
  setUpdateInterval() {},
  addListener(cb) {
    let last = { x: 0, y: 1, z: 0 };
    const on = (e) => { if (e.data?.gobAccel) last = e.data.gobAccel; };
    window.addEventListener("message", on);
    const t = setInterval(() => cb(last), 50);
    tell({ type: "shake", on: true });
    return { remove() { clearInterval(t); window.removeEventListener("message", on); tell({ type: "shake", on: false }); } };
  },
};
export const getBatteryLevelAsync = async () => window.__battery ?? 0.7;
export const useSafeAreaInsets = () => useMemo(() => ({ top: window.__framed ? 48 : 12, bottom: window.__framed ? 20 : 0, left: 0, right: 0 }), []);
export const isTouch = () => window.matchMedia("(pointer: coarse)").matches;
