const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function seedUsers() {
    try {
        const users = [
            {
                name: 'Ahmed Client',
                email: 'ahmed@gmail.com',
                password: 'Client123',
                role: 'client'
            },
            {
                name: 'Sara Client',
                email: 'sara@gmail.com',
                password: 'Client123',
                role: 'client'
            },
            {
                name: 'Youssef Technicien',
                email: 'youssef@gmail.com',
                password: 'Tech123',
                role: 'technicien',
                available: true,
                location: {
                    type: 'Point',
                    coordinates: [-9.2372, 32.2994]
                },
                locationUpdatedAt: new Date()
            },
            {
                name: 'Salma Technicien',
                email: 'salma@gmail.com',
                password: 'Tech123',
                role: 'technicien',
                available: true,
                location: {
                    type: 'Point',
                    coordinates: [-9.2300, 32.3050]
                },
                locationUpdatedAt: new Date()
            }
        ];

        for (const user of users) {
            const hashedPassword = await bcrypt.hash(user.password, 10);

            await User.updateOne(
                { email: user.email },
                {
                    $set: {
                        ...user,
                        password: hashedPassword
                    }
                },
                { upsert: true }
            );
        }

        console.log('Users seeded successfully');

    } catch (error) {
        console.error('Error seeding users:', error.message);
        throw error;
    }
}

module.exports = seedUsers;
