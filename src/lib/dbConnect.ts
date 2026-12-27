import mongoose from "mongoose";
import { log } from "node:console";

type connectionObject = { 
    isConnected?: number
}

const connection: connectionObject = {}

async function dbConnect(): Promise<void>{
    if(connection.isConnected){
        console.log("Already connected to the database !! ");
        return
    }

    try {
        const db = await mongoose.connect(process.env.MONGODB_URI || "", {})

        connection.isConnected = db.connections[0].readyState

        console.log("DB Connected Success");
                
    } catch (error) {
        console.log("DB Connection Failed !!", error);
        
        process.exit(1)
    }
}

export default dbConnect;