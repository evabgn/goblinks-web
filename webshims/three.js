// Remplace @react-three/fiber/native et drei/native par leurs versions navigateur.
import { Canvas as WebCanvas } from "@react-three/fiber";
import { use } from "react";
import { TextureLoader } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { useTexture as tex } from "@react-three/drei/core/Texture";
export { useFrame, useThree } from "@react-three/fiber";
export { useAnimations } from "@react-three/drei/core/useAnimations";
export { OrbitControls } from "@react-three/drei/core/OrbitControls";
const url = (a) => (typeof a === "string" ? a : a?.uri ?? a?.default?.uri ?? a?.default ?? a);
// Les modèles sont rangés en texte dans un .json, le seul format servi à tous les visiteurs.
const models = new Map();
const load = (u) => {
  if (!models.has(u)) models.set(u, (async () => {
    const { b64 } = await (await fetch(u.replace(/\.glb$/, ".json"))).json();
    const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const loader = new GLTFLoader();
    loader.register((parser) => { parser.textureLoader = new TextureLoader(parser.options.manager); return { name: "images" }; });
    return loader.parseAsync(bin.buffer, "");
  })());
  return models.get(u);
};
export const useGLTF = (a) => use(load(url(a)));
useGLTF.preload = (a) => { load(url(a)).catch(() => {}); };
export const useTexture = (a) => tex(url(a));
export function Canvas({ onCreated, dpr, gl, style, ...p }) {
  return (
    <WebCanvas
      {...p}
      dpr={[1, 2]}
      gl={{ antialias: true }}
      style={{ touchAction: "none" }}
      resize={{ offsetSize: true }}
      onCreated={(s) => {
        onCreated?.(s);
        delete s.gl.getContext().pixelStorei; // retire le correctif réservé aux téléphones
      }}
    />
  );
}
