// If you are not using ES modules, use require instead of import
const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://localhost:27017");

async function run() {
    try {
        await client.connect();
        console.log("Connected to MongoDB database!"); // Connection message
        const db = client.db("mydatabase");
        const collection = db.collection("mycollection");

        const result = await collection.insertOne({ name: "John", age: 30 });
        console.log("Inserted document id:", result.insertedId);
    } catch (err) {
        console.error("Mongo error:", err);
    } finally {
        await client.close();
    }
}

run();
