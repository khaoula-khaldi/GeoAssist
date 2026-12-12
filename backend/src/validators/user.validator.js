const {z} = require('zod');

const loginSchema = z.object({
    email: z.string().trim().email('Adresse email invalide').transform(value => value.toLowerCase()),
    password: z.string().min(1, 'Le mot de passe est obligatoire')
});

module.exports = loginSchema

