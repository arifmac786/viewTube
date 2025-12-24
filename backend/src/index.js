import dotenv from 'dotenv'
import connectDb from './config/db.js'
import app from './app.js'
dotenv.config({
    path:"./.env"
})


export const mongoUri = process.env.MONGO_URI
const port = process.env.PORT

connectDb()\
.then(()=>{
   app.listen(port,()=>{
    console.log('App listening on PORT',port);

   })
})