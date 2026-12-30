import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadGobelinFromDatabase } from "../src/lib/saveGobelin";
import { get, set } from "../src/lib/localSave";
import { useConfigurateurStore } from "../src/store/configurateurStore";
import { useGobelinStore } from "../src/store/gobelinStore";
import { useMenuStore } from "../src/store/menuStore";
export const UserContext = createContext();
export const useUser = () => useContext(UserContext);
const make = (n) => ({ id: "invite", email: "", user_metadata: { display_name: n } });
export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  // Après le premier affichage : la navigation doit être prête avant de renvoyer un joueur qui revient.
  useEffect(() => {
    const t = setTimeout(() => { const n = get("joueur"); if (n) setUser(make(n)); setAuthChecked(true); }, 100);
    return () => clearTimeout(t);
  }, []);
  const value = useMemo(() => ({
    user, authChecked,
    async play(name) { await loadGobelinFromDatabase(); set("joueur", name); setUser(make(name)); },
    async logout() {
      set("joueur", null); set("gobelin", null);
      useGobelinStore.getState().reset(); useMenuStore.getState().reset(); useConfigurateurStore.getState().reset();
      setUser(null);
    },
  }), [user, authChecked]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}
