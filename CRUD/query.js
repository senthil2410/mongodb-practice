import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

const queryAccount=async()=>
{
    const db=client.db("bank");
    const accounts = db.collection("accounts");

    const allAccounts=(await accounts.find({}).sort({name:1}).toArray());
    console.log(allAccounts);
    
    console.log(allAccounts.length);

    const balancegreaterthan500=await accounts.find({balance:{$gt:500}}).toArray();
    console.log("greater than",balancegreaterthan500);

    const averagebalance=await accounts.find({balance:{$gt:500,$lte:1000}}).toArray();
    console.log("average balance",averagebalance);

    const maxBalanceAccount = await accounts.find({})
                                .sort({ balance: -1 })  
                                .limit(1)
                                .toArray();

    console.log("Maximum balance",maxBalanceAccount);

     const minBalanceAccount = await accounts.find({})
                                .sort({ balance: 1})  
                                .limit(1)
                                .toArray();

    console.log("Minimum balance",minBalanceAccount);


}

const connectDB = async () => {
  try
  {
    await client.connect();
    await queryAccount();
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