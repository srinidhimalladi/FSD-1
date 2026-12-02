
import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

let db;

async function connectDB() {
    try {
        await client.connect();
        db = client.db("hospital");
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("Database connection failed:", error);
        throw error;
    }
}

function getDB() {
    return db;
}

export { connectDB, getDB };
