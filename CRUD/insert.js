import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

const multipleInsert=async()=>
{
  try 
  {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("bank");
    const accounts = db.collection("accounts");

    const documents = [
      {
        name: "Thanagarj",
        accountNumber: "1234567890123",
        balance: 600,
        createdAt: new Date(),
      },
      {
        name: "Baby Sudha",
        accountNumber: "987654321098542",
        balance: 1000,
        createdAt: new Date(),
      },
      {
        name: "Abinaya",
        accountNumber: "4567891234564325",
        balance: 850,
        createdAt: new Date(),
      },
    ];

    const result = await accounts.insertMany(documents);

    console.log("Inserted ID:", result.insertedIds);

   } 
  catch (error) 
  {
    console.error("Error while  inserting documents:", error);
  } 
  finally 
  {
    await client.close();
    console.log("Connection closed");
  }
}

multipleInsert();
