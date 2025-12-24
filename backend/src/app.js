import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { corsOrigin } from './config.js'
 
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('./public',express.static("public"))

app.use(cors({
    origin: corsOrigin,
    credentials:true
}))

app.use(cookieParser())

export default app;