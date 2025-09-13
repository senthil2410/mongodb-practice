import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);


const deleteAccount=async()=>    
{
    const db=client.db("bank");
    const accounts = db.collection("accounts");
    const result = await accounts.deleteOne({ name:"Baby Sudha"});

    if(result.deletedCount===1)
    {
        console.log("Deleted one account");
    }

    const deletedaccounts=await accounts.deleteMany({balance:{$lt:900}});
    
    console.log("Count of deleted accounts",deletedaccounts.deletedCount);

    const deleteandreturn=await accounts.findOneAndDelete({name:"Abinaya"});
    
      console.log("Deleted document:", deleteandreturn.value);
    
}

const connectDB = async () => {
  try
  {
    await client.connect();
    
    await deleteAccount();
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