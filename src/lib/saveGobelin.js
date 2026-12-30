import { useGobelinStore } from "../store/gobelinStore";
import { get, set } from "./localSave";
export async function saveGobelinToDatabase() {
  const g = useGobelinStore.getState().getGobelinData();
  set("gobelin", g);
  return g;
}
export async function loadGobelinFromDatabase() {
  const g = get("gobelin");
  const { setName, setGuild, setConfig } = useGobelinStore.getState();
  if (!g) { setConfig({ hair: "hat_1", cloth: "outfit1", animation: null, pose: "ANIM_talking" }); return null; }
  setName(g.name || ""); setGuild(g.guild || "");
  setConfig({ hair: g.hair, cloth: g.cloth, animation: g.animation, pose: g.pose });
  return g;
}
