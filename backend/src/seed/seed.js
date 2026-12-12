
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDb = require('../config/database');

const User = require('../models/User');
const Sector = require('../models/Sector');
const Site = require('../models/Site');
const GeoLocation = require('../models/GeoLocation');
const Intervention = require('../models/Intervention');

// 1. Utilisateurs
const usersData = [
    {
        name: 'Client One',
        email: 'client1@geoassist.com',
        password: 'Client123!',
        role: 'client'
    },
    {
        name: 'Client Two',
        email: 'client2@geoassist.com',
        password: 'Client123!',
        role: 'client'
    },
    {
        name: 'Technicien One',
        email: 'technicien1@geoassist.com',
        password: 'Tech123!',
        role: 'technicien',
        available: true
    },
    {
        name: 'Technicien Two',
        email: 'technicien2@geoassist.com',
        password: 'Tech123!',
        role: 'technicien',
        available: true
    }
];

// 2. Secteurs
const sectorsData = [
    { code: 'RBT-NORD', libelle: 'Rabat Nord', active: true },
    { code: 'RBT-CENTRE', libelle: 'Rabat Centre', active: true },
    { code: 'RBT-SUD', libelle: 'Rabat Sud', active: true }
];

// 3. Sites et coordonnées GPS
// Format GeoJSON : [longitude, latitude]
const sitesData = [
    {
        nom: 'Agence Nord 1',
        adress: 'Hay Riad, Rabat',
        sectorCode: 'RBT-NORD',
        clientEmail: 'client1@geoassist.com',
        coordinates: [-6.8667, 33.9716]
    },
    {
        nom: 'Agence Nord 2',
        adress: 'Souissi, Rabat',
        sectorCode: 'RBT-NORD',
        clientEmail: 'client2@geoassist.com',
        coordinates: [-6.8396, 33.9632]
    },
    {
        nom: 'Agence Centre 1',
        adress: 'Agdal, Rabat',
        sectorCode: 'RBT-CENTRE',
        clientEmail: 'client1@geoassist.com',
        coordinates: [-6.8498, 33.9911]
    },
    {
        nom: 'Agence Centre 2',
        adress: 'Hassan, Rabat',
        sectorCode: 'RBT-CENTRE',
        clientEmail: 'client2@geoassist.com',
        coordinates: [-6.8270, 34.0209]
    },
    {
        nom: 'Agence Sud 1',
        adress: 'Temara, Rabat',
        sectorCode: 'RBT-SUD',
        clientEmail: 'client1@geoassist.com',
        coordinates: [-6.9063, 33.9287]
    },
    {
        nom: 'Agence Sud 2',
        adress: 'Ain Atiq, Rabat',
        sectorCode: 'RBT-SUD',
        clientEmail: 'client2@geoassist.com',
        coordinates: [-6.9150, 33.8500]
    },
    {
        nom: 'Agence casa 10',
        adress: 'Hay Riad, Rabat',
        sectorCode: 'RBT-NORD',
        clientEmail: 'client1@geoassist.com',
        coordinates: [-6.8667, 45.9716]
    },
];

// 4. Interventions
const interventionsData = [
    {
        titre: 'Panne électrique',
        description: 'Problème au niveau du tableau électrique',
        status: 'a_prendre_en_charge',
        siteIndex: 0,
        technicienIndex: null
    },
    {
        titre: 'Maintenance climatisation',
        description: 'Climatisation ne fonctionne plus',
        status: 'affectee',
        siteIndex: 1,
        technicienIndex: 0
    },
    {
        titre: 'Problème réseau',
        description: 'Connexion internet instable',
        status: 'en_cours',
        siteIndex: 2,
        technicienIndex: 1
    },
    {
        titre: 'Réparation plomberie',
        description: 'Fuite au niveau des canalisations',
        status: 'terminee',
        siteIndex: 3,
        technicienIndex: 0
    },
    {
        titre: 'Maintenance serveur',
        description: 'Vérification du serveur informatique',
        status: 'a_prendre_en_charge',
        siteIndex: 4,
        technicienIndex: null
    },
    {
        titre: 'Remplacement éclairage',
        description: 'Remplacement des lampes défectueuses',
        status: 'affectee',
        siteIndex: 5,
        technicienIndex: 1
    },
    {
        titre: 'Contrôle sécurité',
        description: 'Vérification du système de sécurité',
        status: 'en_cours',
        siteIndex: 0,
        technicienIndex: 0
    },
    {
        titre: 'Réparation porte',
        description: 'Porte principale bloquée',
        status: 'terminee',
        siteIndex: 2,
        technicienIndex: 1
    },
    {
        titre: 'Maintenance ascenseur',
        description: 'Contrôle technique de l’ascenseur',
        status: 'a_prendre_en_charge',
        siteIndex: 3,
        technicienIndex: null
    },
    {
        titre: 'Vérification chauffage',
        description: 'Chauffage ne produit plus de chaleur',
        status: 'terminee',
        siteIndex: 5,
        technicienIndex: 0
    }
];

// Fonction principale
async function seedDatabase() {
    try {
        await connectDb();

        console.log('Initialisation des données...');

        // 1. Création des utilisateurs
        const users = [];

        for (const userData of usersData) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);

            const user = await User.findOneAndUpdate(
                { email: userData.email },
                {
                    $set: {
                        ...userData,
                        password: hashedPassword
                    }
                },
                {
                    returnDocument: 'after',
                    upsert: true,
                    runValidators: true
                }
            );

            users.push(user);
        }

        const clients = users.filter(user => user.role === 'client');
        const techniciens = users.filter(user => user.role === 'technicien');

        // 2. Création des secteurs
        const sectors = [];

        for (const sectorData of sectorsData) {
            const sector = await Sector.findOneAndUpdate(
                { code: sectorData.code },
                { $set: sectorData },
                {
                    new: true,
                    upsert: true,
                    runValidators: true
                }
            );

            sectors.push(sector);
        }

        // 3. Création des sites et géolocalisations
        const sites = [];

        for (const siteData of sitesData) {
            const location = await GeoLocation.findOneAndUpdate(
                { 'geometry.coordinates': siteData.coordinates },
                {
                    $set: {
                        geometry: {
                            type: 'Point',
                            coordinates: siteData.coordinates
                        }
                    }
                },
                {
                    new: true,
                    upsert: true,
                    runValidators: true
                }
            );

            const sector = sectors.find(
                item => item.code === siteData.sectorCode
            );

            const client = clients.find(
                item => item.email === siteData.clientEmail
            );

            const site = await Site.findOneAndUpdate(
                {
                    nom: siteData.nom,
                    client: client._id
                },
                {
                    $set: {
                        nom: siteData.nom,
                        adress: siteData.adress,
                        secteur: sector._id,
                        localisation: location._id,
                        client: client._id
                    }
                },
                {
                    new: true,
                    upsert: true,
                    runValidators: true
                }
            );

            sites.push(site);
        }

        // 4. Création des interventions
        for (const interventionData of interventionsData) {
            const site = sites[interventionData.siteIndex];

            const technicien =
                interventionData.technicienIndex !== null
                    ? techniciens[interventionData.technicienIndex]
                    : null;

            const dateCreation = new Date();

            const dateCloture =
                interventionData.status === 'terminee'
                    ? dateCreation
                    : null;

            await Intervention.findOneAndUpdate(
                {
                    titre: interventionData.titre,
                    site: site._id
                },
                {
                    $set: {
                        titre: interventionData.titre,
                        description: interventionData.description,
                        status: interventionData.status,
                        dateCreation,
                        dateCloture,
                        site: site._id,
                        technicien: technicien?._id || null
                    }
                },
                {
                    new: true,
                    upsert: true,
                    runValidators: true
                }
            );
        }

        console.log('Seed terminé avec succès !');

        console.log({
            clients: clients.length,
            techniciens: techniciens.length,
            secteurs: sectors.length,
            sites: sites.length,
            interventions: interventionsData.length
        });

    } catch (error) {
        console.error('Erreur pendant le seed :', error);

        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
        console.log('Connexion MongoDB fermée.');
    }
}

seedDatabase();
