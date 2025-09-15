import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

const updateAccount=async()=>
{
  try 
  {

    const db = client.db("bank");
    const accounts = db.collection("accounts");

    const filter = { name: "Thanagarj" };

    const updateDoc = {
      $set: { balance: 1500, accountNumber: "1234567890123", createdAt: new Date() }
    };

    const result = await accounts.updateOne(filter, updateDoc, {upsert:true});

    if (result.upsertedCount > 0) 
    {
      console.log(`Inserted the new document  ${result.upsertedId._id}`);
    }
    else 
    {
      console.log(`Updated ${result.modifiedCount} document`);
    }

  } 
  catch (error)
  {
    console.error("error:", error);
  } 
}


const updateBalance=async()=>
{
try
{
    const db=client.db("bank");
     const accounts = db.collection("accounts");

     const results=await accounts.updateMany(
        {balance:{$gt:50}},
        [{ $set: { balance: { $multiply: ["$balance", 1.3] } } }]
        );

     console.log(`Modified document count ${results.matchedCount}`);

    const allAccounts = await accounts.find({}).toArray();
    console.log("Total accounts:", allAccounts);

    const result1=await accounts.updateMany(
      {balance:{$gt:2000}},
      [{$set:{isActive:true}}]
    );

    console.log(`Modified document count ${result1.matchedCount}`);

    const updatedAccount= await accounts.find({}).toArray();
    console.log("Updated accounts:", updatedAccount);
}
catch(error)
{
  console.error("error:", error);
} 
}


const connectDB = async () => {
  try
  {
    await client.connect();

    await updateAccount();
    await updateBalance();
  } 
  catch (error) 
  {
    console.error("Error in run", error);
  } 
  finally 
  {
    await client.close();
  }
};

connectDB();

