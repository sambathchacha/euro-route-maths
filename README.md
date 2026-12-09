# Euro-Route Maths (CE1)

Application web éducative pour un élève de CE1 (programme français) : un voyage en voiture
de Paris à Madrid par les vraies autoroutes européennes, ponctué de petits calculs.

**Lancer :** ouvrir `index.html` dans un navigateur (double-clic). Aucun serveur ni build.

## Contenu
- **Voyage** : Paris → Bruxelles → Amsterdam → Berlin → Prague → Vienne → Zurich → Milan → Barcelone → Madrid,
  3 questions par étape, un badge pays à chaque ville.
- **4 mini-jeux** : Route à 3 voies (clic ou flèches ← → puis ↑/Entrée), Station-Service (compléments),
  Péage Euro (pièces et billets), Parking Géométrique (rangées ×, quadrillage « B3 »).
- **Garage** : 8 véhicules débloqués selon les étoiles gagnées (jamais dépensées ni perdues).
- **Mode Mentor** (« ⚙ Adulte », protégé par une multiplication) : cibler une notion, voir le suivi, réinitialiser.
- Sons synthétisés en Web Audio, bouton muet. Sauvegarde automatique (`localStorage`).

## Structure
```
index.html
css/style.css
js/europeData.js     villes, autoroutes, drapeaux, véhicules
js/mathGenerator.js  questions CE1 + aides visuelles
js/soundEngine.js    sons Web Audio
js/app.js            écrans, mini-jeux, garage, mentor
.claude/skills/      règles pédagogiques (CE1/TDAH) et game feel (signalétique, sons)
```
