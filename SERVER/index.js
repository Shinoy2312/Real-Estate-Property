import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connection from "./config/db.js"
import userroute  from "./Router/UserRoute.js"
import listingroute  from "./Router/ListingRoute.js"
import contactroute  from "./Router/ContactRoute.js"
import path from "path";


import { fileURLToPath } from 'url';
import { dirname, join } from "path";


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app=express()


app.use(cors());
app.use(express.json({ limit: "50mb" })); // Increase JSON payload limit
app.use(express.urlencoded({ limit: "50mb", extended: true })); // Increase form data limit


dotenv.config()
const port = process.env.PORT
console.log(port);
app.use(express.json())
app.use(cors())



app.use('/user',userroute)
app.use('/listing',listingroute)
app.use("/contact",contactroute);




app.use('',express.static(join(__dirname,'upload')))
app.use("/uploads", express.static(path.join(__dirname, "uploads")));



connection()




app.listen(port,()=>{
    console.log(`Running in ${port}`);
    
})