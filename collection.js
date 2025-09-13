import {MongoClient} from "mongodb";

const uri = 'mongodb://localhost:27017';
const client=new MongoClient(uri);

const connectDB=async()=>
{
    try
    {
         await client.connect();
         const db=client.db('bank');
         const account=db.collection('accounts');
         console.log("Account created sucessfully",account);
    }
    catch(err)
    {
        console.error(err);
    }
}

connectDB();