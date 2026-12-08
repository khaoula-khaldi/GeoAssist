const authService = require('../src/services/auth.service');

const userRepository = require('../src/repositories/user.repository');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const AppError = require('../src/utils/AppError');

jest.mock('bcryptjs');
jest.mock('jsonwebtoken');
jest.mock('../src/repositories/user.repository');

describe('loginUser', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        process.env.JWT_SECRET = 'test secret';
    });
    
    test("doit connecter un utilisateur avec les bonnes informations", async () => {
        userRepository.findByEmail.mockResolvedValue({
            id: '123',
            name: 'Khaoula',
            email: 'khaoula@test.com',
            password: 'hashed-password',
            role: 'client'
        });

        bcrypt.compare.mockResolvedValue(true);
        jwt.sign.mockReturnValue('token-test');

        const result = await authService.login(
            'khaoula@test.com',
            'password123'
        );

        expect(bcrypt.compare).toHaveBeenCalledWith(
            'password123',
            'hashed-password'
        );

        expect(jwt.sign).toHaveBeenCalledWith(
            { id: '123', role: 'client' },
            'test secret',
            { expiresIn: '1d' }
        );

        expect(result).toEqual({
            token: 'token-test',
            user: {
                id: '123',
                name: 'Khaoula',
                email: 'khaoula@test.com',
                role: 'client'
            }
        });
    });

})
