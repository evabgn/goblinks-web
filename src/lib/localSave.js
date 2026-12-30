// Mode invité : tout reste dans le navigateur du joueur, rien ne part en ligne.
let mem = {};
export const get = (k) => { try { return JSON.parse(localStorage.getItem("gob:" + k)) ?? null; } catch { return mem[k] ?? null; } };
export const set = (k, v) => { mem[k] = v; try { v == null ? localStorage.removeItem("gob:" + k) : localStorage.setItem("gob:" + k, JSON.stringify(v)); } catch {} };
