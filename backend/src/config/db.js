import mongoose from "mongoose"
import { mongoUri } from "../config.js";


 
const connectDb = async function (){
    try {
        const connectionInstanse = await mongoose.connect(mongoUri)
        console.log(`Mongo db connection successful !! DB HOST :${connectionInstanse.connection.host}`);
        
        
    } catch (error) {
        console.log("connection Error" , error?.message);
        process.exit(1)
        
    }
}

export default connectDb