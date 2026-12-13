# Refonte du sound design — cahier des charges (D-52, proposée)

Aujourd'hui, les 24 sons du jeu sont générés par le code (bruit filtré et oscillateurs, `src/audio.js`). Ils n'ont pas d'espace, pas de variantes et aucune ambiance. Objectif : un jeu qu'on reconnaît à l'oreille, où chaque menace s'entend avant de se voir.

## Principes

- **Lisible avant d'être réaliste** : chaque spécial a une signature sonore unique (Coureur, Hurleur, Bondisseur, Gonflé, Blindé, Colosse). On doit savoir ce qui arrive sans le voir.
- **Le son informe le jeu** : direction (stéréo), distance (volume et filtre), menace (musique de tension), état du héros (souffle, battements de cœur quand la santé est basse).
- **Pas de lassitude** : 2 à 6 variantes par son fréquent, tirage sans répétition immédiate, hauteur légèrement variée (± 6 %).
- **Mixage maîtrisé** : bus séparés (tirs et impacts, voix des zombies, ambiance, musique, interface), compresseur général, ambiance et musique baissées un instant sur une explosion, nombre de voix de zombies simultanées limité (les plus proches).
- **Repli** : si un fichier manque, le son procédural actuel joue. Le jeu ne casse jamais faute d'un son.

## Moteur (côté code, sans attendre les sons)

1. Chargeur d'échantillons : manifeste `assets/sfx/sfx.json` (nom → fichiers des variantes, volume, groupe). Décodage en tâche de fond, les ambiances et la musique chargées par niveau.
2. Bus et mixage : master → compresseur ; bus tirs, zombies, ambiance, musique, interface ; ducking sur explosion.
3. Spatialisation simple : pan stéréo selon la position relative à la caméra, atténuation avec la distance (rien au-delà de ~40 m), filtre passe-bas qui ferme avec la distance.
4. Limitation : 6 voix de zombies à la fois au plus, priorité aux plus proches ; pas deux fois le même son en moins de 40 ms.
5. Réverbération par niveau (réponse impulsionnelle générée) : sèche dans la rue, ample dans la halle et la gare (`ambiance.reverb` dans le fichier du niveau).
6. Musique par états : calme, tension (bruit qui monte, zombies alertés), combat (horde), tenir (compte à rebours) ; boucles au même tempo, fondu de l'une à l'autre.
7. Réglages : volumes musique et effets séparés dans la roue crantée.

## Sons à fournir

Licence : CC0 de préférence, ou licence libre sans attribution obligatoire (à vérifier pack par pack). Format : peu importe (wav, ogg, mp3, flac) ; je convertis et j'allège (mono pour les effets, débit réduit). Budget visé : ~4 Mo au premier chargement, ambiances et musiques en plus, chargées par niveau.

Sources possibles (licences à vérifier sur chaque pack) : Kenney (packs audio CC0), OpenGameArt (filtre CC0), Freesound (filtre « Creative Commons 0 »), Sonniss GameAudioGDC (libre de droits, sans attribution).

Variantes : le nombre entre parenthèses est la cible ; moins, c'est déjà bien.

### Armes du héros
| Nom | Contenu | Var. |
|---|---|---|
| pistol_shot | coup de pistolet 9 mm, sec | 3 |
| shotgun_shot | fusil à canon scié, grave et ample | 2 |
| rifle_shot | fusil d'assaut, coup unique (la rafale se fait par répétition) | 3 |
| rpg_launch | départ de roquette (souffle) | 1 |
| rpg_fly | sifflement de roquette en boucle courte | 1 |
| explosion | explosion proche | 3 |
| explosion_far | explosion lointaine, sourde | 1 |
| reload_pistol / reload_shotgun / reload_rifle / reload_rpg | rechargements | 1 chacun |
| dry_fire | clic d'arme vide | 1 |
| weapon_switch | changement d'arme | 1 |

### Impacts et destruction
| Nom | Contenu | Var. |
|---|---|---|
| hit_concrete | balle dans le béton | 3 |
| hit_metal | balle sur métal (voiture, blindé) | 3 |
| hit_flesh | balle dans la chair | 4 |
| glass_break | vitre ou pare-brise | 2 |
| wood_break | caisse, planche | 2 |
| debris | gravats qui retombent | 2 |
| car_fire | feu de voiture en boucle | 1 |

### Mêlée et objets lancés
| Nom | Contenu | Var. |
|---|---|---|
| swing | fouetté d'arme | 3 |
| melee_hit | coup sourd sur un corps | 3 |
| melee_heavy | coup lourd (batte, hache, barre) | 2 |
| melee_break | arme qui casse | 1 |
| throw | lancer | 2 |
| bottle_break | bouteille qui éclate | 2 |
| brick_hit | brique ou parpaing qui tombe | 2 |
| gas_hiss | bonbonne qui fuit, boucle | 1 |
| firecracker | pétards (salve) | 2 |

### Zombies et spéciaux
| Nom | Contenu | Var. |
|---|---|---|
| zombie_idle | grognement d'attente, faible | 6 |
| zombie_alert | grognement d'alerte | 4 |
| zombie_attack | attaque | 4 |
| zombie_death | mort | 4 |
| runner_scream | cri de course, aigu | 3 |
| screamer_scream | hurlement long qui appelle la horde | 2 |
| bloater_burst | éclatement visqueux | 2 |
| leaper_screech | cri avant le bond | 2 |
| leaper_land | atterrissage | 2 |
| brute_roar | rugissement grave (signal de charge) | 2 |
| brute_step | pas lourd | 2 |
| armor_clank | balle qui ricoche sur une armure | 2 |
| horde_far | rumeur de horde lointaine, boucle | 1 |

### Humains
| Nom | Contenu | Var. |
|---|---|---|
| enemy_shot | tir de pillard, plus lointain que les nôtres | 3 |
| raider_death | mort d'un pillard | 2 |
| hero_hurt | le héros touché | 3 |
| hero_death | mort du héros | 1 |
| hero_roll | roulade | 1 |
| hero_down | héros jeté au sol | 1 |
| heartbeat | battements de cœur, boucle (santé basse) | 1 |
| step_asphalt / step_concrete / step_grass | pas du héros | 4 chacun (facultatif) |

### Interface
| Nom | Contenu | Var. |
|---|---|---|
| pickup_ammo / pickup_weapon / pickup_health | ramassage | 1 chacun |
| ui_click | bouton | 1 |
| objective | nouvel objectif (petit signal) | 1 |
| sting_win / sting_lose | fin de niveau gagnée / perdue | 1 chacun |

### Ambiances (boucles stéréo de 60 à 120 s)
| Nom | Contenu |
|---|---|
| amb_street | ville morte : vent, tôles, au loin (niveaux 1 et 3, rue) |
| amb_station | grand volume : courants d'air, réverbération (niveau 2) |
| amb_hall | halle couverte : pigeons, bâches, écho (niveau 3) |
| amb_oneshots | ponctuels : sirène lointaine, chien, corbeaux, tôle (6 à 10 sons courts) |

### Musique (boucles au même tempo, idéalement d'un même pack)
| Nom | Contenu |
|---|---|
| mus_calm | nappe sombre, presque immobile |
| mus_tension | même base, pulsation |
| mus_combat | percussions, la horde est là |
| mus_hold | montée pour le compte à rebours de la grille |

## Étapes proposées

1. **v0.37.0, moteur** (sans attendre les sons) : chargeur et manifeste, bus, spatialisation, limitation des voix, réverbération par niveau, musique par états, réglages de volume ; repli procédural pour tout son absent.
2. **Intégration des packs** au fil de leur arrivée : conversion, allègement, manifeste ; mixage au casque et sur haut-parleur du S23.
3. **Passe d'écoute** avec Alec : ce qui s'entend mal, ce qui fatigue.
