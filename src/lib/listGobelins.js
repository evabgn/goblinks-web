// Gobelins d'exemple, inventés pour la démo (aucune donnée de vrais joueurs).
const D = [
  ["Grompf", "hat_4", "outfit_6", "ANIM_danse4", "POSE_1"], ["Mousseline", "hat_7", "outfit_3", "ANIM_danse2", "POSE_6"],
  ["Croûton", "hat_2", "outfit_9", "ANIM_danse6", "POSE_3"], ["Pistache", "hat_9", "outfit_5", "ANIM_danse8", "POSE_5"],
  ["Tignasse", "hat_5", "outfit_10", "ANIM_catwalk", "POSE_4"], ["Bigoudi", "hat_10", "outfit_4", "ANIM_danse7", "POSE_2"],
].map(([name, hair, cloth, animation, pose], i) => ({ user_id: "demo" + i, user_name: "la démo", name, hair, cloth, animation, pose }));
export const fetchGobelinsPage = async (page = 0, n = 6) => D.slice(page * n, page * n + n);
