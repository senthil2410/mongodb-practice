import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

const aggregateOperation = async () => {

    console.log("MongoDB connected");

    const db = client.db("bank");
    const accounts = db.collection("accounts");

    const totalBalance = await accounts.aggregate([
      { $group: { _id: null, totalBankBalance: { $sum: "$balance" } } }
    ]).toArray();

    console.log("total Balance",totalBalance);


    const highestBalance= await accounts.aggregate([

      { $match: { balance: { $gt: 1500 } } },
      { $project: { _id: 0, name: 1, balance: 1 } }

    ]).toArray();

    console.log(highestBalance);

  const details= await accounts.aggregate([
  {
    $group: {
      _id: null,
      minBalance: { $min: "$balance" },
      maxBalance: { $max: "$balance" },
      avgBalance: { $avg: "$balance" }
    }
  }
  ]).toArray();
  console.log(details);

  const activeAccounts=await accounts.aggregate([
    {$match:{isActive:true}},
    {$project:{_id:0,name:1,balance:1}},
    {$sort:{name:1}}
  ]).toArray();

  console.log("details",activeAccounts);


  const transactDetails = await accounts.aggregate([
  { $unwind: "$transactions" }
  ]).toArray();
   
  console.log(transactDetails);

const firstFiveDeposit = await accounts.aggregate([
  { $match: { "transactions.type": "deposit" } },
  { $limit: 5 }
]).toArray();

console.log("First five transaction ",firstFiveDeposit);

const skipFiveDeposit = await accounts.aggregate([
   { $match: { "transactions.type": "deposit" } },
  { $skip: 5 }
]).toArray();

console.log("Next 5 tranasction",skipFiveDeposit);


const transaction=await accounts.aggregate([
  { $unwind: "$transactions" },
  { $replaceRoot: { newRoot: "$transactions" } }
]).toArray();

console.log(transaction);

const transactionwithdetails=await accounts.aggregate([
  { $unwind: "$transactions" },
  {
    $project: {
      _id: 1,
      name: 1,
      transaction: "$transactions"
    }
  }
]).toArray();

console.log(transactionwithdetails)

  }

const connectDB = async () => {
  try
  {
    await client.connect();

    await aggregateOperation();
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