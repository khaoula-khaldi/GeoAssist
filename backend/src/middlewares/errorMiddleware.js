function errorMiddleware(err,req,res,next){
    if(err.name === 'ZodError'){
        return res.status(400).json({
            status:'fail',
            message:'Validation error',
            errors:err.issues
        });
    }

    const statusCode = err.statusCode || 500
    
    return res.status(statusCode).json({
        message : err.message || 'internal server error',
        status:err.status || 'error'
    })
}

module.exports = errorMiddleware