import { Project } from './project.model';

// Données statiques pour cette v1. Le jour où ces projets viendront d'un backend,
// seul ce fichier disparaît — ProjectsComponent n'aura pas à changer (cf. plan du projet).
export const PROJECTS: Project[] = [
  {
    title: 'HEX Revival',
    description:
      'Mod open source qui rend de nouveau jouable HEX: Shards of Fate, un jeu de cartes Unity dont ' +
      'les serveurs ont fermé : campagne et modes solo hors ligne, puis multijoueur par lobby sur un ' +
      "serveur privé (C#, Docker) hébergé sur mon VPS. Faute de serveur d'origine, j'ai reconstruit " +
      'sa logique à partir du seul code client, en signalant clairement chaque règle supposée plutôt ' +
      "que de l'inventer en silence. Le projet m'a aussi amené à diagnostiquer des plantages à partir " +
      "de journaux de joueurs, jusqu'à trouver des fuites mémoire dans le code du jeu lui-même. Mené " +
      'avec Claude Code comme assistant, il a permis de traiter une centaine de signalements de ' +
      "joueurs et réunit aujourd'hui une petite communauté sur Discord.",
    techs: ['C#', 'Unity', 'BepInEx / Harmony', 'Docker', 'Python', 'Claude Code'],
    githubUrl: 'https://github.com/Theveninm/Hex-shard-of-fates-revival',
  },
  {
    title: 'DocFileEditor',
    description:
      "Utilitaire de modding pour Might & Magic: Duel of Champions - Revival. Rétro-ingénierie d'un " +
      "format d'archive propriétaire (FAT-like), avec lecture et écriture des entrées compressées " +
      '(SharpZipLib) et un mécanisme de sauvegarde/restauration des fichiers originaux. Le projet est ' +
      "pour l'instant en suspens, d'une part parce que c'était aussi un projet « découverte », et " +
      "d'autre part en raison de la partie rétro-ingénierie, sur laquelle je patauge un peu. Par " +
      'ailleurs, si je le reprenais, il y a de fortes chances que je le refactorise en profondeur. ' +
      'Pour autant, il devrait vous donner un aperçu de mon niveau en C# / WPF.',
    techs: ['C#', 'WPF', 'ILSpy', 'HxD'],
    githubUrl: 'https://github.com/Theveninm/DocFileEditor',
  },
  {
    title: 'Site personnel',
    description:
      'Création de ce site vitrine, hébergé sur un VPS Ubuntu : un frontend Angular, une API ' +
      "ASP.NET Core et une base PostgreSQL, déployés comme une seule stack Docker. L'occasion de " +
      "mettre à l'épreuve mes compétences en Angular et d'expérimenter le déploiement d'une " +
      "application « depuis zéro », à partir d'un serveur Ubuntu vide.",
    techs: ['Angular', 'TypeScript', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker', 'Nginx', 'Ubuntu'],
  },
];
