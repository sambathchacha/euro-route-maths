# AGENTS.md — Euro-Route Maths CE1

## Mode de travail (économe)
- Lire uniquement les fichiers utiles ; pas d'audit global non demandé.
- Modifications ciblées ; pas de refactor inutile ; ne pas répéter ce qui est déjà documenté.
- Tests ciblés pendant le travail, batterie complète avant toute publication.
- Rapport final ≤ 10 lignes (sauf problème important). Répondre en français.
- Décisions et résultats : commits + `docs/PLAN_PEDAGOGIQUE.md` (référence pédagogique).

## Invariants (ne jamais casser)
- Progression V4 : 18 étapes 1A–6C, validation 8/10 du premier coup, pistes add/sub/prob indépendantes, multiplications désactivées par défaut, aucune régression automatique, bloc `skills` futur jamais lu ni écrasé.
- Sauvegardes, code de transfert 6 caractères, mode Créatif sans écriture.
- API `ERM.App` : `onRefuel`, `setCreative`, `isCreative`, `state`, `skills`, `world`, `startLeg`, `current`, `chooseGame`, `session`, `questionSpeech`.

## Branches
- Pédagogie : `claude/progression-pedagogique-dev`. Intégration/3D (Codex) : `feature/integration-3d-pedagogie`.
- Interfaces, cartes, véhicules, station-service, `travel-world/` : domaine Codex, sauf demande explicite.
- Pas de merge dans `main`, pas de PR sans demande.

## Commandes
- Unitaires : `npm test` (`node --test tests/*.test.js`).
- E2E : `node tests/e2e/run.js [suites]` (complet ≈ 20 min, en arrière-plan) ; restaurer ensuite `git checkout -- '*.png'`.
- Publication démo : `travel-world/publish.sh --check` puis `--publish`, depuis `feature/integration-3d-pedagogie` uniquement.
