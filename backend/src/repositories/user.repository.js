const User = require('../models/User');

const findById = (id) => User.findById(id);

const findAll = ()=>User.find();

const findByEmail = (email)=> User.findOne({email});

module.exports = {findByEmail,findById,findAll}