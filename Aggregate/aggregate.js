import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

const aggregateOperation = async () => {
  try 
  {
    await client.connect();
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
  }
    catch (err) 
  {
    console.error("Error",err);
  }
  finally
  {
    await client.close();
  }

}

aggregateOperation();