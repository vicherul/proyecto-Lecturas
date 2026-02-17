import dotenv from 'dotenv';
import { MongoClient, ServerApiVersion } from 'mongodb';
dotenv.config();

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1, 
    strict: true,
    deprecationErrors: true,
  }
})

async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    const dbName = "admin";
    const adminDb = client.db(dbName).admin();
    const dbList = await adminDb.listDatabases();

    const exist = dbList.databases.some(db => db.name === dbName);
    if (exist) {
      console.log(`Database "${dbName}" exists.`);
    } else {
      console.log(`Database "${dbName}" does not exist.`);
    }


  } catch (error) {
    console.error("An error occurred while connecting to MongoDB:", error);
    
  }finally{
    await client.close();
  }
}

run().catch(console.dir);