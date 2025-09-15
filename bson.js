import { MongoClient } from "mongodb";

const uri='mongodb://localhost:27017';
const client=new MongoClient(uri);

const accountDB=async()=>
{

          const db=client.db('bank');

          const collectionName="accounts";

          const collections=await db.listCollections({name:collectionName}).toArray();

          if(collections.length===0)
          {
            await db.createCollection(collectionName,{
                validator:{
                    $jsonSchema:
                    {
                      bsonType:"object",
                      required: ["name", "accountNumber","balance","createdAt"],
                      properties:{
                        name:
                        {
                            bsonType:"string",
                            description:"Name must be required"
                        },
                        accountNumber:
                        {
                            bsonType:"string",
                            pattern:"^[0-9]{9,18}$",
                            description:"Account number should have 18 digits"
                        },
                        balance:
                        {
                            bsonType:"number",
                            description:'Must provide or it should should be 0'
                        },
                        createdAt:
                        {
                            bsonType:"date",
                            description:'we should provide the date'
                        }

                      }
                    }
                }
            })

          }

          const accounts = db.collection(collectionName);

        await accounts.createIndex({ accountNumber: 1 }, { unique: true });
        try
        {
          const result = await accounts.insertOne({ 
                                name: "Senthil Kumar", 
                                accountNumber: "123456789012",
                                balance:0, 
                                createdAt: new Date() 
                            });
            console.log("Result is inserted with ID",result.insertedId);
        }
        catch(error)
        {
             if (error.code === 11000) 
            {
                console.log("Duplicate account number");
            
            }
            else
            {
                throw error;
            }
        }

        const docs = await accounts.find({}).toArray(); 
        console.log("Accounts:", docs);


    }

const connectDB = async () => {
  try
  {
    await client.connect();

    await accountDB();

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