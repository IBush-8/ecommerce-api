const mongoose = require("mongoose")
const {MONGO_URL} = require("./env")
exports.connectDB = ()=>{
    mongoose.connect(MONGO_URL).then(()=>{
        console.log('DB connected');
        
    }).catch(err=>{
        console.error("ERR: "+err)
    })
}
