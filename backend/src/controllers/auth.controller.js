const userService = require('../services/auth.service');

const login = async(req,res,next)=>{
    try{
        const {email,password} = req.body
        const result = await userService.login(email,password);
        return res.status(200).json( {status: 'success',data: result})
    }catch(err){
        next(err)
    }

}

module.exports = {login     }