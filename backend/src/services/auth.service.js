const userRepository = require('../repositories/user.repository');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const AppError = require('../utils/AppError');

const login = async (email,password)=>{
    const user = await userRepository.findByEmail(email);
    if (!user) {
        throw new AppError('Email ou mot de passe incorrect', 401);
    }
    const isPasswordValide = await bcrypt.compare( password, user.password);

    if (!isPasswordValide) {
        throw new AppError('Email ou mot de passe incorrect', 401);
    }
    const token = jwt.sign(
        {id:user.id , role:user.role},
        process.env.JWT_SECRET,
        {expiresIn:process.env.JWT_EXPIRES_IN ||'1d'}
    );
    return  {
        token,
        user:{
            id:user.id,
            name:user.name,
            email:user.email,
            role:user.role
        }
    }
}


module.exports = {login}     