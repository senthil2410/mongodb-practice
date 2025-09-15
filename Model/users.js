import { MongoClient } from "mongodb";
import { ObjectId } from "mongodb"

const uri='mongodb://localhost:27017';
const client=new MongoClient(uri);


const hotelDB=async()=>
{

        const db=client.db('hotelusers');
        const collectionName='users';
        const collections=await db.listCollections({name:collectionName}).toArray();

        if(collections.length===0)
        {
            await db.createCollection(collectionName,{
                validator:
                {
                    $jsonSchema:
                    {
                        bsonType:"object",
                        required:["email","username","password","roleId"],
                        properties:{
                            email:
                            {
                                bsonType:"string",
                                description:'email should be provided'
                            },
                            username:
                            {
                                bsonType:"string",
                                description:'username should be provided'
                            },
                            password:
                            {
                                bsonType:"string",
                                description:'password should be provided'
                            },
                            roleId:
                            {
                                 bsonType:"objectId"
                            }

                        }
                    }
                }
            })
        }

        const users=db.collection(collectionName);

        await users.createIndex({email: 1 }, { unique: true });

        const adminRole = await db.collection("roles").findOne({ role: "admin" });
        if (!adminRole) throw new Error("Admin role not found");

        try
        {
          const result = await users.insertOne({ 
                                email: "kumarsenthil7@gmail.com", 
                                username: "senthil0021",
                                password:"Senthil1@", 
                                roleId:new ObjectId(adminRole._id)
                            });
            console.log("Result is inserted with ID",result.insertedId);
        }
        catch(error)
        {
             if (error.code === 11000) 
            {
                console.log("Duplicate email");
            
            }
            else
            {
                throw error;
            }
        }

        const data = await users.find({}).toArray(); 
        console.log("The document data", data);


    }

    const connectDB = async () => {
  try
  {
    await client.connect();

    await hotelDB();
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
