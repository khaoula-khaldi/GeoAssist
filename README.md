# GeoAssist – Plateforme de gestion des interventions de maintenance

## 1. Présentation du projet

**GeoAssist** est une application web dédiée à la gestion et au suivi des interventions de maintenance industrielle grâce à la géolocalisation.

La plateforme permet aux clients de signaler des pannes sur leurs sites industriels et aux techniciens de rechercher les interventions disponibles à proximité, de les prendre en charge et d'assurer leur suivi jusqu'à leur clôture.

## 2. Contexte et problématique

La gestion manuelle des demandes d'intervention et la localisation des techniciens rendent l'organisation des opérations de maintenance difficile.

GeoAssist vise à centraliser ces opérations dans une plateforme unique afin de faciliter la communication entre les clients et les techniciens, d'optimiser les déplacements et d'améliorer le suivi des interventions.

## 3. Objectifs du projet

- Digitaliser la gestion des interventions de maintenance.
- Faciliter la déclaration et le suivi des pannes.
- Localiser les sites industriels et les techniciens.
- Identifier les interventions disponibles à proximité.
- Optimiser l'affectation des interventions selon la distance.
- Assurer la traçabilité des opérations de maintenance.
- Fournir des statistiques sur les interventions par secteur.

## 4. Acteurs de l'application

### Client
- Gérer ses sites industriels.
- Localiser ses sites sur une carte.
- Déclarer des pannes.
- Consulter et suivre ses interventions.
- Ajouter des notes et consulter l'historique.
- Consulter les statistiques par secteur et par période.

### Technicien
- Gérer sa disponibilité.
- Mettre à jour sa position géographique.
- Rechercher les interventions à proximité.
- Définir un rayon de recherche.
- Prendre en charge une intervention.
- Démarrer et terminer une intervention.
- Ajouter des notes et consulter l'historique.

## 5. Cycle de vie d'une intervention

Une intervention suit le processus suivant :

1. **À prendre en charge** : intervention déclarée par le client et disponible pour les techniciens.
2. **Affectée** : intervention prise en charge par un technicien.
3. **En cours** : intervention commencée par le technicien.
4. **Terminée** : intervention clôturée après réalisation de la maintenance.

## 6. Technologies utilisées

### Frontend
- React.js
- JavaScript
- React Leaflet
- Leaflet
- HTML5 / CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

### Géolocalisation
- GeoJSON
- MongoDB 2dsphere
- MongoDB `$geoNear`
- OpenStreetMap

## 7. Architecture du projet

Le projet adopte une architecture Full Stack organisée en deux parties principales :

- **Frontend** : interface utilisateur développée avec React.js.
- **Backend** : API REST développée avec Node.js et Express.js.
- **Base de données** : MongoDB pour le stockage des utilisateurs, sites, secteurs et interventions.

## 8. Installation et configuration

### Prérequis

- Node.js
- npm
- MongoDB

### Cloner le repository

```bash
git clone <URL_DU_REPOSITORY>
cd GeoAssist
```

### Installer le Frontend

```bash
cd frontend
npm install
npm run dev
```

### Installer le Backend

```bash
cd backend
npm install
npm run dev
```

### Variables d'environnement

Créer un fichier `.env` dans le dossier Backend en se basant sur `.env.example`.

Les variables nécessaires seront notamment :

```env
PORT=
MONGO_URI=
JWT_SECRET=
```

Ne jamais publier les valeurs confidentielles dans le repository.

## 9. Documentation

La documentation du projet est disponible dans le dossier `docs/` :

- Besoins fonctionnels et règles métier.
- Diagrammes UML.
- Architecture technique.
- Conception de la base de données.
- Documentation de l'API.
- Maquettes de l'application.

## 10. Tests

Les tests permettent de vérifier le bon fonctionnement des fonctionnalités principales, notamment :

- L'authentification et les autorisations.
- La prise en charge des interventions.
- Le respect des règles métier.
- La recherche géographique.
- Le suivi des interventions.

## 11. Statut du projet

**Projet en cours de développement.**

---

Développé dans le cadre d'un projet individuel de formation.