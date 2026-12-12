// Registre des types d'ennemis : données pures, sans dépendance, lues par le jeu (game.spawn via ENEMIES dans actors.js),
// la bibliothèque des assets et la validation des niveaux. Un nouveau type = une entrée ici + sa classe dans ENEMIES.
// model : personnage utilisé ; horde : apparaît sans être écrit dans le script (appel de la horde).
export const ENEMY_TYPES = {
  walker: { label: 'Marcheur', model: 'zombie' },
  runner: { label: 'Coureur', model: 'zombie', horde: true },
  screamer: { label: 'Hurleur', model: 'zombie' },
  armored: { label: 'Blindé', model: 'zombie' },
  bloater: { label: 'Gonflé', model: 'zombie' },
  leaper: { label: 'Bondisseur', model: 'zombie' },
  brute: { label: 'Colosse', model: 'zombie' },
  raider: { label: 'Pillard', model: 'raider' },
};
