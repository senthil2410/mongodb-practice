import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

const bulkOperations = async () => {
  try {
    await client.connect();
    console.log("MongoDB connected");
    const db = client.db("bank");
    const accounts = db.collection("accounts");

    const results = await accounts.bulkWrite([
      {
        insertOne: {
          document: {
            name: "Cheran",
            accountNumber: "9500764990999",
            balance: 1330,
            createdAt: new Date(),
          },
        },
      },
      {
        insertOne: {
          document: {
            name: "Priya",
            accountNumber: "9788234740",
            balance: 1443,
            createdAt: new Date(),
          },
        },
      },
      {
        updateOne: {
          filter: { name: "Baby Sudha" },
          update: {
            $set: {
              balance: 2500,
              updatedAt: new Date(),
            },
          },
          upsert: true,
        },
      },

      {
        deleteOne: {
          filter: { name: "Abinaya" },
        },
      },
    ]);
    console.log("Inserted count",results.insertedCount);
    console.log("Inserted ids",results.insertedIds);
    console.log("Update count",results.modifiedCount);
    console.log("Upserted count",results.upsertedCount);
    console.log("Upserted ids",results.upsertedIds);
    console.log("Deleted account",results.deletedCount);
  }
   catch (err) 
  {
    console.error("Error",err);
  }
  finally
  {
    await client.close();
  }
};

bulkOperations();
