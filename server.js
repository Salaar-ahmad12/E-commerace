import app  from "./src/app.js";
import dotenv from 'dotenv'
import { ConnectToDB } from "./src/config/db.js";
dotenv.config()


await ConnectToDB()

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})