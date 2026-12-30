# Gob'Links, version navigateur

Le jeu mobile Gob'Links, jouable sur ordinateur dans un faux téléphone à oreilles de gobelin. On habille son gobelin en 3D, on découvre sa guilde, puis on secoue le téléphone à la souris pour choisir sa danse.

## Jouer

Le jeu prêt à l'emploi est dans `docs/`. Depuis ce dossier, lance `python3 -m http.server`, puis ouvre http://localhost:8000.

Pour le mettre en ligne avec GitHub Pages : Settings, Pages, branche `main`, dossier `/docs`.

## Différences avec l'application

- Pas de compte : la partie reste dans le navigateur, rien n'est envoyé en ligne.
- Les gobelins croisés à la fin sont des exemples inventés.
- Secouer le téléphone se fait à la souris ou avec les flèches du clavier ; poser deux doigts, en gardant le clic appuyé.

## Modifier

Le code du jeu est dans `app/`, `components/` et `src/`. Le téléphone et le décor sont dans `web-shell/`, les adaptations au navigateur dans `webshims/`. `scripts/build.sh` reconstruit `docs/`.

## Équipe

Projet étudiant réalisé à Gobelins par Théo Cailleton, Daria Iarovaia, Laurie Rolland et Eva Bougnon.

Application d'origine (React Native, Expo) : https://github.com/dainay/Gobelins-CONFIGURATOR
