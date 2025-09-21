# Maquette Digitale Interactive - Gantour

## Vue d'ensemble

Application web interactive pour visualiser et explorer la maquette digitale du complexe industriel de Gantour, spécialisé dans l'extraction et le traitement de phosphates.

## Fonctionnalités

- 🗺️ **Navigation Interactive** avec OpenSeadragon
- 🏭 **Visualisation des installations industrielles**
- 📱 **Interface responsive** avec navigation intuitive
- 🎯 **Tags géolocalisés** avec icônes Font Awesome
- 📋 **Fiches détaillées** pour chaque installation

## Zones couvertes

- **Gisement Benguerir** : Vue principale du site minier (4,6 MTsm/an)
- **Chargement de Trains** : Infrastructure de transport ferroviaire
- **Criblage** : Installations de tri et filtrage
- **Epiérrage** : Équipements de traitement et concassage
- **Laverie** : Installations de lavage et purification
- **Parc Solaire** : Infrastructure d'énergie renouvelable (64 MW/an)

## Technologies

- **Frontend** : HTML5, CSS3, JavaScript ES6
- **Visualisation** : OpenSeadragon pour le zoom d'images haute résolution
- **Icônes** : Font Awesome 6.4.0
- **Backend** : Node.js avec Express.js
- **Format d'images** : DeepZoom Image (DZI)

## Installation

1. Cloner le repository
```bash
git clone <url-du-repository>
cd "Maquette Digitale"
```

2. Installer les dépendances
```bash
npm install
```

3. Démarrer le serveur
```bash
npm start
```

4. Ouvrir dans le navigateur
```
http://localhost:3000
```

## Structure du projet

```
├── public/                 # Fichiers statiques
│   ├── dzi/               # Images DeepZoom
│   ├── info/              # Pages d'information
│   ├── logo/              # Logos et images
│   ├── style.css          # Styles CSS
│   ├── viewer.js          # Application principale
│   └── ...
├── views/                 # Templates HTML
│   └── index.html
├── server.js              # Serveur Express
└── package.json
```

## Utilisation

1. **Navigation** : Utilisez le menu latéral pour naviguer entre les différentes zones
2. **Zoom** : Cliquez et faites glisser pour naviguer, utilisez la molette pour zoomer
3. **Tags** : Cliquez sur les icônes pour obtenir des informations détaillées
4. **Informations** : Cliquez sur le bouton ℹ️ pour accéder aux fiches techniques

## Développement

Le projet utilise une architecture modulaire :
- `NAV_TREE` : Configuration des zones et points d'intérêt
- `placeTag()` : Placement des tags interactifs
- `changeView()` : Navigation entre les vues
- OpenSeadragon pour la gestion des images haute résolution

## Licence

© 2025 OCP Group - Tous droits réservés
