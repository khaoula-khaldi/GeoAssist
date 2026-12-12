const mongoose = require('mongoose');

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDb connected successfully');
    }catch(err){
        console.log('MongoDB connection failed' , err.message);
        throw err
    }
}

module.exports = connectDb