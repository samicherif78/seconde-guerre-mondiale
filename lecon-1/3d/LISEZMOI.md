# Reconstitutions 3D de la leçon 1

- `../tactique3d.js` : fichier assemblé avec esbuild à partir de `source/lecteur.js` et de three.js r187 (licence MIT, `LICENSE-three.txt`).
- `*.webp` : aspect du sol ; `*_h.png` : altitude (rouge et vert) et eau (bleu) ; `*_o.json` : arbres et maisons.
- `z_*.webp` : plages de couleur (territoires tenus par chaque camp), tirées des cartes de l'atlas du site.
- `m/*.glb` : avions, navires, véhicules et soldats, allégés pour le web.

Sources des terrains : IGN (photographies aériennes, relief, BD TOPO, licence ouverte), Terrain Tiles (Mapzen, AWS), US Census Bureau TIGER, Natural Earth.

## Crédits des modèles

Tous les modèles ont été modifiés : allégés, recolorés, réunis en un seul fichier par type.

| Fichiers | Origine | Licence |
| --- | --- | --- |
| stuka, bombardier, zero, kate, val, b17, blenheim, p40 | Projet FlightGear, auteurs de FGAddon : dépôts [Ju-87](https://github.com/FGMEMBERS/Ju-87), [He-111](https://github.com/FGMEMBERS/He-111), [A6M2](https://github.com/FGMEMBERS/A6M2), [Nakajima-B5N](https://github.com/FGMEMBERS/Nakajima-B5N), [Aichi-D3A](https://github.com/FGMEMBERS/Aichi-D3A), [B-17](https://github.com/FGMEMBERS/B-17), [Potez-630](https://github.com/FGMEMBERS/Potez-630), [Curtiss-P40](https://github.com/FGMEMBERS/Curtiss-P40) (fichiers sources) | GPL v2, `m/COPYING-GPL2.txt` |
| croiseur, cuirasse, epave, destroyer, destroyerj, porteavions | animagus32, [ww2-fleet-midway](https://github.com/animagus32/ww2-fleet-midway) | MIT, `m/LICENSE-ww2-fleet.txt` |
| panzer | Greg McKechnie (Sketchfab), par [ww2-tank-battle](https://github.com/animagus32/ww2-tank-battle) | CC BY 4.0 |
| sherman | barking_dogo (Sketchfab), par [ww2-tank-battle](https://github.com/animagus32/ww2-tank-battle) | CC BY 4.0 |
| soldats, camions, semi-chenillé, canons, barques, péniches, blockhaus, parachute, C-47, pont | Équipe [Spring: 1944](https://github.com/spring1944/spring1944) | CC BY-NC 3.0, usage non commercial |

## Ce qui est approché

- Le bombardier allié de Sedan est un Potez 630, avion français proche de ceux engagés.
- Les cuirassés de Pearl Harbor sont composés à partir d'un croiseur américain de la même marine.
- Le canon du Panzer IV est raccourci pour correspondre au modèle de 1940.
- Navires de transport, ballons, obstacles, hangars et cuves sont modélisés dans `source/modeles.js`.
- Engins agrandis, relief accentué, trajets et fronts simplifiés.
